'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeHero() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const container = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1.2);
    light.position.set(3, 2, 4);
    scene.add(light, new THREE.AmbientLight(0x8d7dff, 0.45));

    const geometry = new THREE.IcosahedronGeometry(0.9, 2);
    const materials = ['#53b8ff', '#9a7bff', '#ff76cf'].map((color) => new THREE.MeshStandardMaterial({ color, metalness: 0.7, roughness: 0.18 }));
    const meshes = materials.map((material, i) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(i * 2 - 2, i - 1.3, -i);
      scene.add(mesh);
      return mesh;
    });

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1100;
    const particlePos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 35;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      particlePos[i * 3 + 2] = -Math.random() * 20;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const points = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({ color: '#89a2ff', size: 0.06, transparent: true, opacity: 0.7 }),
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

    window.addEventListener('pointermove', onPointer);
    window.addEventListener('resize', onResize);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = performance.now() * 0.0005;
      meshes.forEach((mesh, i) => {
        mesh.rotation.x += 0.004 + i * 0.001;
        mesh.rotation.y += 0.006 + i * 0.001;
        mesh.position.y = Math.sin(t + i) * 0.35;
      });
      scene.rotation.y += (pointer.x * 0.15 - scene.rotation.y) * 0.03;
      scene.rotation.x += (pointer.y * 0.08 - scene.rotation.x) * 0.03;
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
      particlesGeometry.dispose();
      materials.forEach((m) => m.dispose());
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 -z-10 opacity-80" />;
}
