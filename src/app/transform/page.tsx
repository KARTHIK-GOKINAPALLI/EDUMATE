"use client"

import React, { useState } from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { BionicText } from '@/components/BionicText';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { transformKnowledge, KnowledgeTransformerOutput } from '@/ai/flows/knowledge-transformer-flow';
import { Sparkles, FileText, Zap, Loader2, BookOpen, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransformPage() {
  const [content, setContent] = useState('');
  const [persona, setPersona] = useState<'child' | 'novice' | 'professional_seeking_intuition'>('novice');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<KnowledgeTransformerOutput | null>(null);

  const handleTransform = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
      const output = await transformKnowledge({
        content,
        persona,
      });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NexusLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <header>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="font-headline text-4xl font-bold text-white glow-cyan">Knowledge Transmuter</h1>
          </div>
          <BionicText className="text-muted-foreground" as="p">
            Paste complex PDF text or technical documentation to extract intuitive analogies and core logic.
          </BionicText>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="p-6 space-y-6">
              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center">
                  <FileText className="w-3 h-3 mr-2" /> Source Content (PDF/Text)
                </label>
                <Textarea 
                  placeholder="Paste complex text here..."
                  className="min-h-[300px] bg-white/5 border-white/10 focus:border-primary/50"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase font-bold text-accent tracking-widest">Target Persona</label>
                <Select value={persona} onValueChange={(v: any) => setPersona(v)}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select target audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="child">5-Year Old (Simple Concepts)</SelectItem>
                    <SelectItem value="novice">Curious Novice (Foundational)</SelectItem>
                    <SelectItem value="professional_seeking_intuition">Pro Seeking Intuition (Deep/Fast)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleTransform} 
                disabled={loading || !content.trim()}
                className="w-full bg-primary hover:bg-primary/90 text-background font-bold h-12 shadow-[0_0_20px_rgba(82,203,237,0.2)]"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    <Zap className="w-4 h-4 mr-2" /> Transmute Content
                  </>
                )}
              </Button>
            </GlassCard>
          </div>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <GlassCard className="p-8 border-primary/20 bg-primary/5">
                    <h2 className="font-headline text-2xl font-bold text-white mb-4">{result.title}</h2>
                    <div className="relative p-6 bg-black/40 rounded-2xl border border-white/5 mb-6">
                      <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/20 -z-0" />
                      <div className="relative z-10">
                        <span className="text-[10px] uppercase font-bold text-primary tracking-tighter block mb-2">Core Analogy</span>
                        <BionicText className="text-lg text-white leading-relaxed italic" as="p">
                          {result.analogy}
                        </BionicText>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold text-accent uppercase tracking-widest flex items-center">
                          <Zap className="w-3 h-3 mr-2" /> Key Takeaways
                        </h4>
                        <ul className="space-y-2">
                          {result.keyTakeaways.map((point, i) => (
                            <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                              <span className="text-accent">•</span>
                              <BionicText>{point}</BionicText>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center">
                          <BookOpen className="w-3 h-3 mr-2" /> Simplified Breakdown
                        </h4>
                        <BionicText className="text-sm text-white/80 leading-relaxed" as="p">
                          {result.simplifiedExplanation}
                        </BionicText>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ) : !loading ? (
                <div className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-white/5 rounded-3xl opacity-30 grayscale">
                  <BookOpen className="w-16 h-16 mb-4" />
                  <p className="font-headline text-xl">Awaiting Knowledge Input</p>
                  <p className="text-sm mt-2 max-w-xs text-center">Process technical manuals, research papers, or heavy documentation into human-readable intuition.</p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-12 space-y-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/30 blur-3xl animate-pulse rounded-full" />
                    <Sparkles className="w-16 h-16 text-primary relative z-10 animate-bounce" />
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="font-headline text-2xl text-white">Transmuting Knowledge...</h3>
                    <p className="text-sm text-muted-foreground animate-pulse">Scanning semantic patterns & finding analogies.</p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </NexusLayout>
  );
}
