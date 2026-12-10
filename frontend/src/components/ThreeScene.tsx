import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeSceneProps {
  isScanning: boolean;
  prediction: string | null;
}

export function ThreeScene({ isScanning, prediction }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ isScanning, prediction });

  useEffect(() => {
    stateRef.current = { isScanning, prediction };
  }, [isScanning, prediction]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Graceful fallback if WebGL is disabled
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf4f5f7, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 11.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0xf4f5f7, 0);
    container.appendChild(renderer.domElement);

    // Lighting — soft architectural studio lighting in cool white & slate
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(6, 8, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9ca3af, 1.1);
    rimLight.position.set(-7, -4, -5);
    scene.add(rimLight);

    // Main sculptural 3D assembly
    const assembly = new THREE.Group();
    assembly.position.set(0, 0, -1.2);
    scene.add(assembly);

    // 1. Inner translucent pearl-white core
    const coreGeo = new THREE.IcosahedronGeometry(1.75, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.08,
      transparent: true,
      opacity: 0.72,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(coreMesh);

    // 2. Outer architectural wireframe lattice
    const cageGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x6b7280,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    assembly.add(cageMesh);

    // 3. Sculptural TorusKnot ribbon (subtle neural/thoracic wave)
    const knotGeo = new THREE.TorusKnotGeometry(2.8, 0.045, 180, 16, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      roughness: 0.3,
      metalness: 0.45,
      transparent: true,
      opacity: 0.65,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    assembly.add(knotMesh);

    // 4. Three tilted precision orbital rings
    const rings: THREE.Mesh[] = [];
    const ringConfigs = [
      { radius: 3.55, tube: 0.014, rx: Math.PI / 3, ry: 0.3, color: 0x9ca3af, opacity: 0.45 },
      { radius: 4.15, tube: 0.012, rx: -Math.PI / 4, ry: -0.5, color: 0x6b7280, opacity: 0.32 },
      { radius: 4.8, tube: 0.01, rx: Math.PI / 2.2, ry: 0.8, color: 0xd1d5db, opacity: 0.5 },
    ];

    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 120);
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      assembly.add(ring);
      rings.push(ring);
    });

    // 5. Floating volumetric grey/white particle field
    const particleCount = 320;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x6b7280,
      size: 0.065,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();
    let speedMultiplier = 1;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const { isScanning: scanning, prediction: pred } = stateRef.current;

      // Smoothly ramp rotation speed when scanning
      const desiredSpeed = scanning ? 3.4 : pred ? 1.35 : 1.0;
      speedMultiplier += (desiredSpeed - speedMultiplier) * 0.05;

      // Damped mouse parallax
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      camera.position.x = currentMouse.x * 0.85;
      camera.position.y = 0.2 + currentMouse.y * 0.55;
      camera.lookAt(0, 0, -1.2);

      // Gentle breathing scale on core & cage
      const pulse = scanning
        ? 1 + Math.sin(elapsed * 5.5) * 0.06
        : 1 + Math.sin(elapsed * 1.4) * 0.025;
      coreMesh.scale.setScalar(pulse);
      cageMesh.scale.setScalar(1 + Math.cos(elapsed * 1.2) * 0.02);

      // Multi-axis 3D rotations
      coreMesh.rotation.y += 0.0025 * speedMultiplier;
      coreMesh.rotation.x += 0.0012 * speedMultiplier;

      cageMesh.rotation.y -= 0.003 * speedMultiplier;
      cageMesh.rotation.z += 0.0018 * speedMultiplier;

      knotMesh.rotation.x += 0.002 * speedMultiplier;
      knotMesh.rotation.y += 0.0035 * speedMultiplier;

      rings[0].rotation.z += 0.004 * speedMultiplier;
      rings[1].rotation.z -= 0.0032 * speedMultiplier;
      rings[2].rotation.x += 0.0022 * speedMultiplier;

      particles.rotation.y = elapsed * 0.02;
      particles.rotation.x = Math.sin(elapsed * 0.05) * 0.04;

      // Subtle wireframe contrast shift during scan
      cageMat.opacity = scanning ? 0.55 + Math.sin(elapsed * 6) * 0.15 : 0.34;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="three-backdrop"
      aria-hidden="true"
    />
  );
}
