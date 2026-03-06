"use client"

import React from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { BionicText } from '@/components/BionicText';
import { GlassCard } from '@/components/GlassCard';
import { BrainCircuit, Users, Zap, Award, ArrowUpRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <NexusLayout>
      <div className="max-w-7xl mx-auto space-y-12 pb-20">
        <header className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, z: -100 }}
            animate={{ opacity: 1, scale: 1, z: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="inline-block"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <h1 className="font-headline text-6xl md:text-8xl font-extrabold text-white glow-cyan tracking-tighter" style={{ transform: 'translateZ(150px)' }}>
              THE <span className="text-primary italic">NEXUS</span>
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto mt-4 rounded-full shadow-[0_0_20px_rgba(82,203,237,1)]" style={{ transform: 'translateZ(100px)' }} />
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <BionicText className="text-xl text-muted-foreground max-w-3xl mx-auto" as="p">
              Immerse yourself in a cyber-organic learning environment. Where logic meets intuition in a fully 3D interactive knowledge core.
            </BionicText>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <GlassCard depth={100} className="p-8 space-y-6 group">
            <div 
              style={{ transform: 'translateZ(50px)' }}
              className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-125 transition-transform duration-500 shadow-[0_0_30px_rgba(82,203,237,0.2)]"
            >
              <Users className="w-8 h-8" />
            </div>
            <h3 className="font-headline text-2xl font-bold text-white" style={{ transform: 'translateZ(70px)' }}>Neural Matching</h3>
            <BionicText className="text-base text-muted-foreground leading-relaxed" as="p">
              Connect with optimized learning nodes. Our AI syncs your cognitive signatures with complementary partners.
            </BionicText>
            <div style={{ transform: 'translateZ(90px)' }}>
              <Button className="w-full" asChild>
                <Link href="/match" className="flex items-center justify-center gap-2">
                  Analyze Connections <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </GlassCard>

          <GlassCard depth={100} className="p-8 space-y-6 group border-accent/20">
            <div 
              style={{ transform: 'translateZ(50px)' }}
              className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-125 transition-transform duration-500 shadow-[0_0_30px_rgba(61,235,192,0.2)]"
            >
              <BrainCircuit className="w-8 h-8" />
            </div>
            <h3 className="font-headline text-2xl font-bold text-white" style={{ transform: 'translateZ(70px)' }}>Socratic Tutor</h3>
            <BionicText className="text-base text-muted-foreground leading-relaxed" as="p">
              Dialogue with a 4th-generation pedagogical AI. Discover universal truths through recursive inquiry.
            </BionicText>
            <div style={{ transform: 'translateZ(90px)' }}>
              <Button variant="secondary" className="w-full" asChild>
                <Link href="/tutoring" className="flex items-center justify-center gap-2">
                  Initialize Session <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </GlassCard>

          <GlassCard depth={100} className="p-8 space-y-6 group border-secondary/20">
            <div 
              style={{ transform: 'translateZ(50px)' }}
              className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-125 transition-transform duration-500"
            >
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="font-headline text-2xl font-bold text-white" style={{ transform: 'translateZ(70px)' }}>Transmuter</h3>
            <BionicText className="text-base text-muted-foreground leading-relaxed" as="p">
              Deconstruct complex technical hierarchies into human-readable analogies and intuitive models.
            </BionicText>
            <div style={{ transform: 'translateZ(90px)' }}>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/transform" className="flex items-center justify-center gap-2">
                  Process Data <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <GlassCard depth={120} className="relative overflow-hidden p-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
            <div className="p-10 space-y-8">
              <div className="flex items-center justify-between" style={{ transform: 'translateZ(40px)' }}>
                <h3 className="font-headline text-3xl font-bold text-white">Neural Mastery</h3>
                <Award className="text-secondary w-8 h-8" />
              </div>
              <div className="space-y-6" style={{ transform: 'translateZ(60px)' }}>
                {[
                  { label: "Quantum Computation", val: "88%", color: "bg-primary" },
                  { label: "Neural Topology", val: "62%", color: "bg-accent" },
                  { label: "Cognitive Ethics", val: "45%", color: "bg-secondary" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/80 font-bold uppercase tracking-widest text-[10px]">{item.label}</span>
                      <span className="text-primary font-bold">{item.val}</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: item.val }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 + (i * 0.2) }}
                        className={`h-full ${item.color} shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard depth={120} className="p-10 flex flex-col justify-center items-center space-y-8 text-center bg-primary/5">
            <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
              <motion.div 
                animate={{ rotateY: 360 }} 
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" 
              />
              <div 
                className="w-32 h-32 rounded-3xl border-2 border-primary/50 flex items-center justify-center relative z-10 bg-black/40 shadow-2xl" 
                style={{ transform: 'translateZ(80px) rotateX(10deg)' }}
              >
                <Globe className="w-14 h-14 text-primary animate-pulse" />
              </div>
            </div>
            <div style={{ transform: 'translateZ(40px)' }}>
              <h3 className="font-headline text-3xl font-bold text-white">Global Sync Active</h3>
              <BionicText className="text-base text-muted-foreground mt-4" as="p">
                You are currently anchored to Nexus Node #842. Your cognitive graph has expanded by 12% this session.
              </BionicText>
            </div>
            <div style={{ transform: 'translateZ(100px)' }}>
              <Button className="px-10 py-6 text-lg shadow-[0_20px_40px_rgba(82,203,237,0.3)]">
                Explore Neural Graph
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </NexusLayout>
  );
}
