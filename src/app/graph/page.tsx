
"use client"

import React, { useEffect, useRef } from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import * as THREE from 'three';
import { motion } from 'framer-motion';

export default function GraphPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(width, height);
    containerRef.current.appendChild(renderer.domElement);

    // Nodes and Edges
    const nodes: THREE.Mesh[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    
    for (let i = 0; i < 40; i++) {
      const material = new THREE.MeshPhongMaterial({
        color: Math.random() > 0.5 ? 0x52CBED : 0x3DEBC0,
        emissive: Math.random() > 0.5 ? 0x52CBED : 0x3DEBC0,
        emissiveIntensity: 0.5,
      });
      const node = new THREE.Mesh(nodeGeometry, material);
      node.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );
      scene.add(node);
      nodes.push(node);
    }

    // Connect some nodes with lines
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x52CBED, transparent: true, opacity: 0.2 });
    for (let i = 0; i < nodes.length; i++) {
      if (Math.random() > 0.7) {
        const targetIdx = Math.floor(Math.random() * nodes.length);
        const geometry = new THREE.BufferGeometry().setFromPoints([
          nodes[i].position,
          nodes[targetIdx].position
        ]);
        const line = new THREE.Line(geometry, lineMaterial);
        scene.add(line);
      }
    }

    const light = new THREE.PointLight(0xffffff, 1);
    light.position.set(10, 10, 10);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    camera.position.z = 12;

    const animate = () => {
      requestAnimationFrame(animate);
      scene.rotation.y += 0.001;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <NexusLayout>
      <div className="h-[calc(100vh-12rem)] flex flex-col gap-6">
        <header>
          <h1 className="font-headline text-4xl font-bold text-white glow-cyan">3D Knowledge Core</h1>
          <p className="text-muted-foreground mt-2">Visualizing the sub-concepts and neural pathways mastered through Socratic dialogue.</p>
        </header>
        
        <GlassCard className="flex-1 relative overflow-hidden bg-black/40 border-primary/20">
          <div ref={containerRef} className="absolute inset-0" />
          
          <div className="absolute top-6 left-6 z-10 pointer-events-none">
            <GlassCard className="p-4 bg-black/60 border-primary/30">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">Mastered Nodes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">Active Inquiries</span>
              </div>
            </GlassCard>
          </div>

          <div className="absolute bottom-6 right-6 z-10 pointer-events-none text-right">
            <p className="text-4xl font-headline font-bold text-primary glow-cyan">156</p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Total Conceptual Nodes</p>
          </div>
        </GlassCard>
      </div>
    </NexusLayout>
  );
}
