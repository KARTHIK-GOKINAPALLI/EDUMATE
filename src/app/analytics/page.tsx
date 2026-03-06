
"use client"

import React from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { BionicText } from '@/components/BionicText';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { AlertCircle, Brain, Users, TrendingUp } from 'lucide-react';

const MISCONCEPTION_DATA = [
  { name: 'Quantum Spin', value: 85, fill: 'hsl(var(--primary))' },
  { name: 'Wave Collapse', value: 65, fill: 'hsl(var(--accent))' },
  { name: 'Entanglement', value: 45, fill: 'hsl(var(--secondary))' },
  { name: 'Hilbert Spaces', value: 30, fill: 'hsl(var(--muted-foreground))' },
];

const FALLACY_DATA = [
  { name: 'False Dichotomy', value: 40 },
  { name: 'Slippery Slope', value: 25 },
  { name: 'Ad Hominem', value: 15 },
  { name: 'Confirmation Bias', value: 20 },
];

export default function AnalyticsPage() {
  return (
    <NexusLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="font-headline text-4xl font-bold text-white glow-teal">Teacher Nexus Analytics</h1>
            <BionicText className="text-muted-foreground mt-2" as="p">
              Aggregate insights from Socratic interactions. Identifying root cognitive bottlenecks.
            </BionicText>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-1">Live Class Node</span>
            <span className="text-xl font-headline font-bold text-white">Advanced Physics #302</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <GlassCard className="p-6 border-primary/20">
            <div className="flex justify-between mb-4">
              <Users className="text-primary w-5 h-5" />
              <TrendingUp className="text-green-400 w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white font-headline">42</p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Active Students</p>
          </GlassCard>
          <GlassCard className="p-6 border-accent/20">
            <div className="flex justify-between mb-4">
              <Brain className="text-accent w-5 h-5" />
              <TrendingUp className="text-green-400 w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-white font-headline">842</p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Inquiries Resolved</p>
          </GlassCard>
          <GlassCard className="p-6 border-destructive/20">
            <div className="flex justify-between mb-4">
              <AlertCircle className="text-destructive w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-white font-headline">12%</p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Stagnation Rate</p>
          </GlassCard>
          <GlassCard className="p-6 border-secondary/20">
            <div className="flex justify-between mb-4">
              <TrendingUp className="text-secondary w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-white font-headline">4.8/5</p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Socratic Accuracy</p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlassCard className="p-8 space-y-6">
            <h3 className="font-headline text-xl font-bold text-white">Collective Misconceptions</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MISCONCEPTION_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.3)" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(5, 11, 24, 0.9)', border: '1px solid rgba(82, 203, 237, 0.2)', borderRadius: '12px' }}
                    itemStyle={{ color: '#52CBED' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {MISCONCEPTION_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="p-8 space-y-6">
            <h3 className="font-headline text-xl font-bold text-white">Logical Fallacy distribution</h3>
            <div className="h-80 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={FALLACY_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {FALLACY_DATA.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === 0 ? '#52CBED' : index === 1 ? '#3DEBC0' : index === 2 ? '#3b82f6' : '#1e293b'} 
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {FALLACY_DATA.map((f, i) => (
                <div key={f.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: i === 0 ? '#52CBED' : i === 1 ? '#3DEBC0' : i === 2 ? '#3b82f6' : '#1e293b' }} />
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">{f.name}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </NexusLayout>
  );
}
