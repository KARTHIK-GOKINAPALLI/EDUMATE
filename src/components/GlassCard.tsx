"use client"

import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  depth?: number;
}

export function GlassCard({ children, className, depth = 80, ...props }: GlassCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // High perspective tilt
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        boxShadow: `0 40px 80px -20px rgba(0,0,0,0.6)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className={cn(
        "glass-morphism rounded-3xl overflow-visible transition-all duration-300 relative group",
        className
      )}
      {...props}
    >
      {/* Dynamic Glow that follows mouse */}
      <motion.div 
        style={{
          transform: 'translateZ(-1px)',
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            ([mx, my]) => `radial-gradient(circle at ${mx * 100 + 50}% ${my * 100 + 50}%, rgba(82, 203, 237, 0.15), transparent)`
          )
        }}
        className="absolute inset-0 rounded-3xl pointer-events-none"
      />

      {/* Content Layer with high translateZ */}
      <motion.div 
        style={{ transform: `translateZ(${depth}px)`, transformStyle: 'preserve-3d' }} 
        className="relative z-10"
      >
        {children}
      </motion.div>

      {/* Background depth layer */}
      <div className="absolute inset-0 -z-10 bg-white/[0.02] rounded-3xl" style={{ transform: 'translateZ(-20px)' }} />
    </motion.div>
  );
}
