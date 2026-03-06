
"use client"

import React from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { BionicText } from '@/components/BionicText';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Award, Target, BookOpen, Star, Settings } from 'lucide-react';

export default function ProfilePage() {
  const skills = [
    { name: "Three.js", level: 85, color: "bg-primary" },
    { name: "React Architecture", level: 92, color: "bg-accent" },
    { name: "Quantum Fundamentals", level: 30, color: "bg-secondary" },
    { name: "Teaching Pedagogy", level: 75, color: "bg-primary" }
  ];

  return (
    <NexusLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row items-center gap-8 bg-white/5 p-8 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground"><Settings className="w-5 h-5" /></Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <Avatar className="w-32 h-32 border-4 border-primary/20 relative z-10">
              <AvatarImage src="https://picsum.photos/seed/user/300/300" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div>
              <h1 className="font-headline text-4xl font-bold text-white">Alex Volkov</h1>
              <p className="text-primary font-mono text-sm tracking-widest uppercase mt-1">Senior Architect Node #72</p>
            </div>
            <BionicText className="text-muted-foreground max-w-xl" as="p">
              Passionate about the intersection of 3D graphics and educational neuro-diversity. Currently exploring the logical limits of quantum entaglement as it relates to peer-to-peer data distribution.
            </BionicText>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">Top Mentor 2024</Badge>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">1.2k Teaching Credits</Badge>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">Quantum Pioneer</Badge>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-headline text-2xl font-bold text-white flex items-center gap-2">
                  <Award className="text-primary" /> Mastery Index
                </h3>
                <Button variant="outline" size="sm" className="border-white/10">Manage Skills</Button>
              </div>
              <div className="space-y-6">
                {skills.map(skill => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-white">{skill.name}</span>
                      <span className="text-xs text-muted-foreground">{skill.level}% Optimized</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-6 space-y-4">
                <h4 className="font-headline text-lg font-bold text-white flex items-center gap-2">
                  <Target className="text-accent" /> Active Goals
                </h4>
                <div className="space-y-3">
                  {['Neural Networks', 'Relational Logic', 'Bio-Informatics'].map(g => (
                    <div key={g} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-sm text-white/80">{g}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-6 space-y-4">
                <h4 className="font-headline text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="text-secondary" /> Recent Sessions
                </h4>
                <div className="space-y-3">
                  {['Intro to R3F', 'Shader Logic', 'Linear Algebra'].map(s => (
                    <div key={s} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                      <span className="text-sm text-white/80">{s}</span>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold">+50 Credits</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          <div className="lg:col-span-1">
            <GlassCard className="p-6 h-full flex flex-col justify-center items-center text-center space-y-6">
              <div className="w-32 h-32 rounded-full border-4 border-dashed border-primary/30 flex items-center justify-center animate-spin-slow">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                  <Star className="w-10 h-10 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-2xl font-bold text-white">Trust Quotient: 0.98</h3>
                <p className="text-sm text-muted-foreground mt-2">You are in the top 5% of verified contributors in the Cyber-Organic sphere.</p>
              </div>
              <div className="w-full pt-4 border-t border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground">Next Rank: Nexus Elder</span>
                  <span className="text-xs text-primary font-bold">450 XP needed</span>
                </div>
                <Progress value={65} className="h-1" />
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </NexusLayout>
  );
}
