
"use client"

import React from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { BionicText } from '@/components/BionicText';
import { GlassCard } from '@/components/GlassCard';
import { BrainCircuit, Users, Zap, Award, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <NexusLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="space-y-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="font-headline text-5xl font-extrabold text-white glow-cyan">
              Welcome to the <span className="text-primary italic">Nexus</span>
            </h1>
            <BionicText className="text-xl text-muted-foreground max-w-2xl mt-4" as="p">
              The neural hub for cyber-organic collaborative learning. Connect, teach, and master complex concepts through AI-enhanced peer-to-peer exploration.
            </BionicText>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="p-6 space-y-4 hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-xl font-bold text-white">Neural Matching</h3>
            <BionicText className="text-sm text-muted-foreground leading-relaxed" as="p">
              Find the perfect learning partner using our granular AI matching engine. Swap skills and grow together.
            </BionicText>
            <Button variant="link" className="p-0 text-primary group-hover:gap-2 transition-all" asChild>
              <Link href="/match">Get Matched <ArrowUpRight className="w-4 h-4" /></Link>
            </Button>
          </GlassCard>

          <GlassCard className="p-6 space-y-4 hover:border-accent/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-xl font-bold text-white">Socratic Dialogue</h3>
            <BionicText className="text-sm text-muted-foreground leading-relaxed" as="p">
              Engage with our AI tutor that doesn't just give answers, but guides you through inquiry and logic puzzles.
            </BionicText>
            <Button variant="link" className="p-0 text-accent group-hover:gap-2 transition-all" asChild>
              <Link href="/tutoring">Start Session <ArrowUpRight className="w-4 h-4" /></Link>
            </Button>
          </GlassCard>

          <GlassCard className="p-6 space-y-4 hover:border-secondary/50 transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-xl font-bold text-white">Syntax Simplifier</h3>
            <BionicText className="text-sm text-muted-foreground leading-relaxed" as="p">
              Break down high-level jargon into accessible analogies tailored to your specific cognitive load.
            </BionicText>
            <Button variant="link" className="p-0 text-secondary group-hover:gap-2 transition-all" asChild>
              <Link href="/call">Join a Call <ArrowUpRight className="w-4 h-4" /></Link>
            </Button>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlassCard className="relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <div className="p-8 space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-2xl font-bold text-white">Growth Core Status</h3>
                <Award className="text-secondary w-6 h-6" />
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Quantum Physics Mastery</span>
                    <span className="text-primary font-bold">82%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '82%' }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-primary" 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Neural Ethics</span>
                    <span className="text-accent font-bold">45%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '45%' }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                      className="h-full bg-accent" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-8 flex flex-col justify-center items-center space-y-6 text-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="w-24 h-24 rounded-full border-2 border-primary/50 flex items-center justify-center relative z-10">
                <BrainCircuit className="w-10 h-10 text-primary animate-pulse" />
              </div>
            </div>
            <div>
              <h3 className="font-headline text-2xl font-bold text-white">Knowledge Core Synced</h3>
              <BionicText className="text-sm text-muted-foreground mt-2" as="p">
                Your cognitive graph is expanding. You have 12 active peer connection paths.
              </BionicText>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-background font-bold px-8 shadow-[0_0_20px_rgba(82,203,237,0.3)]">
              View Knowledge Graph
            </Button>
          </GlassCard>
        </div>
      </div>
    </NexusLayout>
  );
}
