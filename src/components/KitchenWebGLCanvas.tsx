import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface KitchenWebGLCanvasProps {
  /** Normalized scroll progress from 0 (overview) to 1 (holding & serving) */
  progressRef: React.MutableRefObject<number>;
  /** Active beat index (0..4) used for lighting color & steam intensity */
  activeBeatIndex: number;
}

/**
 * Three.js WebGL architectural overlay:
 * - Sweeps a 3D perspective camera along a CatmullRomCurve3 kitchen spline
 *   synchronized with GSAP ScrollTrigger progress.
 * - Renders subtle brushed-steel depth perspective rails, architectural framing lines,
 *   warm ambient spotlights, and rising steam/vapor particles over Cooking & Frying beats.
 */
export function KitchenWebGLCanvas({
  progressRef,
  activeBeatIndex,
}: KitchenWebGLCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const beatIndexRef = useRef<number>(activeBeatIndex);

  useEffect(() => {
    beatIndexRef.current = activeBeatIndex;
  }, [activeBeatIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === 'undefined') return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Fallback gracefully if WebGL is unavailable on a constrained device
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);

    // Camera spline across 5 architectural waypoints (Overview -> Prep -> Cooking -> Frying -> Serving)
    const cameraSpline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.6, 12.5),
      new THREE.Vector3(-2.6, 1.1, 8.2),
      new THREE.Vector3(0.4, 0.95, 4.4),
      new THREE.Vector3(2.3, 0.9, 1.2),
      new THREE.Vector3(0, 1.1, -3.2),
    ]);

    const lookAtSpline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, 0),
      new THREE.Vector3(-1.4, 0.1, 2.0),
      new THREE.Vector3(0.2, 0.1, -1.5),
      new THREE.Vector3(1.2, 0.0, -4.0),
      new THREE.Vector3(0, 0.15, -8.5),
    ]);

    // Subtle architectural stainless steel floor lines & ceiling gantry grid
    const gridGroup = new THREE.Group();
    const floorMat = new THREE.LineBasicMaterial({
      color: 0xd8bfa8,
      transparent: true,
      opacity: 0.14,
    });
    const steelGrid = new THREE.GridHelper(32, 24, 0xd8bfa8, 0x94a3b8);
    (steelGrid.material as THREE.Material).transparent = true;
    (steelGrid.material as THREE.Material).opacity = 0.09;
    steelGrid.position.y = -2.2;
    gridGroup.add(steelGrid);

    // Vertical stainless kitchen bays framing perspective depth
    const bayPoints: THREE.Vector3[] = [];
    for (let z = 8; z >= -10; z -= 4.5) {
      bayPoints.push(new THREE.Vector3(-5.5, -2.2, z), new THREE.Vector3(-5.5, 3.2, z));
      bayPoints.push(new THREE.Vector3(5.5, -2.2, z), new THREE.Vector3(5.5, 3.2, z));
    }
    const bayGeom = new THREE.BufferGeometry().setFromPoints(bayPoints);
    const bayLines = new THREE.LineSegments(bayGeom, floorMat);
    gridGroup.add(bayLines);
    scene.add(gridGroup);

    // Procedural radial soft alpha texture for steam wisps & metallic ambient motes
    const canvasTex = document.createElement('canvas');
    canvasTex.width = 64;
    canvasTex.height = 64;
    const ctx = canvasTex.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      grad.addColorStop(0.45, 'rgba(240, 240, 240, 0.35)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const softSprite = new THREE.CanvasTexture(canvasTex);

    // Rising steam particles (active & brightened during Cooking / Frying beats)
    const steamCount = 65;
    const steamPositions = new Float32Array(steamCount * 3);
    const steamSpeeds = new Float32Array(steamCount);
    for (let i = 0; i < steamCount; i++) {
      steamPositions[i * 3] = (Math.random() - 0.5) * 6.5;
      steamPositions[i * 3 + 1] = -1.6 + Math.random() * 4.0;
      steamPositions[i * 3 + 2] = -5 + Math.random() * 11;
      steamSpeeds[i] = 0.004 + Math.random() * 0.009;
    }
    const steamGeom = new THREE.BufferGeometry();
    steamGeom.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
    const steamMat = new THREE.PointsMaterial({
      size: 0.72,
      map: softSprite,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xfff5e6,
    });
    const steamPoints = new THREE.Points(steamGeom, steamMat);
    scene.add(steamPoints);

    // Ambient architectural dust / steel highlight motes
    const moteCount = 48;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 14;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      motePositions[i * 3 + 2] = -10 + Math.random() * 20;
    }
    const moteGeom = new THREE.BufferGeometry();
    moteGeom.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.16,
      map: softSprite,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      color: 0xd8bfa8,
    });
    const motes = new THREE.Points(moteGeom, moteMat);
    scene.add(motes);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothProgress = progressRef.current || 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX = nx * 0.35;
      pointerY = ny * 0.2;
    };

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const camPos = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!renderer) return;

      const targetProgress = Math.max(0, Math.min(1, progressRef.current || 0));
      smoothProgress += (targetProgress - smoothProgress) * 0.085;
      smoothPointerX += (pointerX - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY - smoothPointerY) * 0.06;

      cameraSpline.getPointAt(smoothProgress, camPos);
      lookAtSpline.getPointAt(smoothProgress, lookTarget);

      camera.position.set(
        camPos.x + smoothPointerX,
        camPos.y - smoothPointerY,
        camPos.z
      );
      camera.lookAt(lookTarget);

      // Update steam vapor drift — more pronounced during Cooking (beat 2) & Frying (beat 3)
      const beat = beatIndexRef.current;
      const targetSteamOpacity = beat === 2 || beat === 3 ? 0.28 : 0.08;
      steamMat.opacity += (targetSteamOpacity - steamMat.opacity) * 0.05;

      const posAttr = steamGeom.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < steamCount; i++) {
        let y = posAttr.getY(i) + steamSpeeds[i];
        const x = posAttr.getX(i) + Math.sin(y * 1.4 + i) * 0.0025;
        if (y > 2.8) {
          y = -1.7;
        }
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      steamGeom.dispose();
      steamMat.dispose();
      moteGeom.dispose();
      moteMat.dispose();
      bayGeom.dispose();
      floorMat.dispose();
      softSprite.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-10 opacity-85"
    />
  );
}
