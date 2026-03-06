
"use client"

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Neural Knowledge Core (Center Orb)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreGeometry = new THREE.IcosahedronGeometry(2, 2);
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0x52CBED,
      emissive: 0x52CBED,
      emissiveIntensity: 0.2,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    coreGroup.add(core);

    const innerCoreGeometry = new THREE.SphereGeometry(1.5, 32, 32);
    const innerCoreMaterial = new THREE.MeshPhongMaterial({
      color: 0x3DEBC0,
      emissive: 0x3DEBC0,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.1
    });
    const innerCore = new THREE.Mesh(innerCoreGeometry, innerCoreMaterial);
    coreGroup.add(innerCore);

    // Dynamic Neural Grid
    const gridHelper = new THREE.GridHelper(100, 50, 0x52CBED, 0x1e293b);
    gridHelper.position.y = -10;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.2;
    scene.add(gridHelper);

    // Floating Data Nodes
    const nodes: THREE.Mesh[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    for (let i = 0; i < 150; i++) {
      const material = new THREE.MeshPhongMaterial({
        color: Math.random() > 0.5 ? 0x52CBED : 0x3DEBC0,
        emissive: Math.random() > 0.5 ? 0x52CBED : 0x3DEBC0,
        emissiveIntensity: 0.8,
      });
      const node = new THREE.Mesh(nodeGeometry, material);
      node.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40
      );
      scene.add(node);
      nodes.push(node);
    }

    // Particle Field
    const particlesCount = 3000;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 60;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.015,
      color: 0x52CBED,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x52CBED, 10, 50);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x3DEBC0, 5, 50);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    camera.position.z = 15;

    const onMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const animate = () => {
      requestAnimationFrame(animate);
      
      const time = Date.now() * 0.0005;

      coreGroup.rotation.y += 0.002;
      coreGroup.rotation.x += 0.001;
      
      // Reactive movement based on mouse
      camera.position.x += (mouse.current.x * 5 - camera.position.x) * 0.02;
      camera.position.y += (-mouse.current.y * 5 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      particlesMesh.rotation.y += 0.0005;
      
      nodes.forEach((node, i) => {
        node.position.y += Math.sin(time + i) * 0.01;
        node.position.x += Math.cos(time + i) * 0.005;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 -z-10 bg-[#020611]" />;
}
