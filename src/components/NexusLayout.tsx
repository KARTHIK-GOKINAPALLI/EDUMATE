"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useNexus } from '@/context/NexusContext';
import { Background3D } from '@/components/Background3D';
import { 
  LayoutDashboard, 
  Users, 
  Video, 
  BrainCircuit, 
  Network, 
  BarChart3, 
  UserCircle,
  Eye,
  EyeOff,
  Minimize2,
  Maximize2,
  Trophy,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/', label: 'Nexus', icon: LayoutDashboard },
  { href: '/match', label: 'Collaborate', icon: Users },
  { href: '/transform', label: 'Transmute', icon: Sparkles },
  { href: '/call', label: 'Connect', icon: Video },
  { href: '/tutoring', label: 'Socratic Tutor', icon: BrainCircuit },
  { href: '/graph', label: 'Knowledge Graph', icon: Network },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/profile', label: 'Profile', icon: UserCircle },
];

export function NexusLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { 
    isBionicMode, 
    toggleBionicMode, 
    isDistractionScrubbing, 
    toggleDistractionScrubbing,
    credits
  } = useNexus();

  return (
    <div className="relative min-h-screen flex text-foreground overflow-hidden" style={{ perspective: '2000px' }}>
      <Background3D />
      
      {/* Sidebar - Floating 3D Sidebar */}
      <AnimatePresence>
        {!isDistractionScrubbing && (
          <motion.aside
            initial={{ x: -260, rotateY: -20 }}
            animate={{ x: 0, rotateY: 0 }}
            exit={{ x: -260, rotateY: -20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-64 glass-morphism border-r border-white/5 flex flex-col z-20 m-4 rounded-3xl shadow-2xl"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="p-6" style={{ transform: 'translateZ(30px)' }}>
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(82,203,237,0.4)]">
                  <BrainCircuit className="text-background w-6 h-6" />
                </div>
                <h1 className="font-headline text-xl font-bold tracking-tight text-white glow-cyan">Nexus</h1>
              </Link>
            </div>

            <nav className="flex-1 px-4 space-y-1 py-4" style={{ transform: 'translateZ(20px)' }}>
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative",
                      isActive 
                        ? "bg-primary/20 text-primary border border-primary/20 shadow-[0_5px_15px_rgba(82,203,237,0.2)] translate-z-[10px]" 
                        : "text-muted-foreground hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-white")} />
                    <span className="font-medium">{item.label}</span>
                    {isActive && (
                      <motion.div 
                        layoutId="active-pill" 
                        className="absolute inset-0 bg-primary/5 rounded-lg -z-10" 
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 mt-auto" style={{ transform: 'translateZ(40px)' }}>
              <div className="glass-morphism rounded-xl p-4 border-primary/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="text-secondary w-5 h-5" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Credits</span>
                </div>
                <span className="text-secondary font-mono text-lg font-bold">{credits.toLocaleString()}</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        <header className="h-16 flex items-center justify-end px-8 gap-4 z-10">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleBionicMode}
            className={cn("gap-2", isBionicMode ? "text-primary bg-primary/10" : "text-muted-foreground")}
          >
            {isBionicMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            Bionic
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleDistractionScrubbing}
            className={cn("gap-2", isDistractionScrubbing ? "text-primary bg-primary/10" : "text-muted-foreground")}
          >
            {isDistractionScrubbing ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            Focus Mode
          </Button>
        </header>

        <div className="flex-1 p-8 pt-0" style={{ transformStyle: 'preserve-3d' }}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, translateZ: -100 }}
            animate={{ opacity: 1, translateZ: 0 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      <Toaster />
    </div>
  );
}
