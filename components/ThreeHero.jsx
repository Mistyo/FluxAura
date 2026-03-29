'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0.2, 6);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.1 : 1.6));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(3, 2, 4);
    const fill = new THREE.PointLight(0x8e7bff, 1.4, 25);
    fill.position.set(-3, -1.2, 3);
    scene.add(keyLight, fill, new THREE.AmbientLight(0x8d7dff, 0.4));

    const geometry = new THREE.IcosahedronGeometry(0.9, 2);
    const materials = ['#53b8ff', '#9a7bff', '#ff76cf'].map(
      (color) => new THREE.MeshStandardMaterial({ color, metalness: 0.72, roughness: 0.15 }),
    );

    const meshes = materials.map((material, i) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(i * 2 - 2, i - 1.2, -i - 0.4);
      scene.add(mesh);
      return mesh;
    });

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.3, 0.03, 32, 200),
      new THREE.MeshBasicMaterial({ color: '#7f8dff', transparent: true, opacity: 0.25 }),
    );
    ring.rotation.x = 1.3;
    ring.position.y = -1.4;
    scene.add(ring);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = isMobile ? 520 : 1100;
    const particlePos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 35;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      particlePos[i * 3 + 2] = -Math.random() * 22;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const points = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({ color: '#89a2ff', size: isMobile ? 0.045 : 0.06, transparent: true, opacity: 0.7 }),
    );
    scene.add(points);

    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = performance.now() * 0.00045;

      meshes.forEach((mesh, i) => {
        mesh.rotation.x += 0.0035 + i * 0.0009;
        mesh.rotation.y += 0.005 + i * 0.001;
        mesh.position.y = Math.sin(t + i) * 0.3;
      });

      ring.rotation.z += 0.0017;
      points.rotation.y += 0.00025;

      scene.rotation.y += (pointer.x * 0.16 - scene.rotation.y) * 0.03;
      scene.rotation.x += (pointer.y * 0.09 - scene.rotation.x) * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      ring.geometry.dispose();
      ring.material.dispose();
      particlesGeometry.dispose();
      materials.forEach((m) => m.dispose());
    };
  }, []);

  return (
    <>
      <div ref={mountRef} className="absolute inset-0 -z-10 opacity-85" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(76,172,255,0.22),transparent_52%)]" />
    </>
  );
}
