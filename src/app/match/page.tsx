
"use client"

import React, { useState } from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { BionicText } from '@/components/BionicText';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { aiSkillMatchSuggestion, AiSkillMatchSuggestionOutput } from '@/ai/flows/ai-skill-match-suggestion';
import { Search, Loader2, UserPlus, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MatchPage() {
  const [userSkills, setUserSkills] = useState(['React', 'Three.js', 'Pedagogy']);
  const [learningGoals, setLearningGoals] = useState(['Quantum Computing', 'Neuroscience']);
  const [newSkill, setNewSkill] = useState('');
  const [newGoal, setNewGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<AiSkillMatchSuggestionOutput['suggestions']>([]);

  const handleMatch = async () => {
    setLoading(true);
    try {
      const result = await aiSkillMatchSuggestion({ userSkills, learningGoals });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string, setItem: React.Dispatch<React.SetStateAction<string>>) => {
    if (item.trim() && !list.includes(item.trim())) {
      setList([...list, item.trim()]);
      setItem('');
    }
  };

  return (
    <NexusLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <header>
          <h1 className="font-headline text-4xl font-bold text-white glow-cyan">Skill Nexus Matcher</h1>
          <BionicText className="text-muted-foreground mt-2" as="p">
            Our AI analyzes granular skill data to find collaborators who perfectly complement your knowledge journey.
          </BionicText>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <GlassCard className="p-6 space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-primary">Your Expertise</label>
                <div className="flex gap-2">
                  <Input 
                    value={newSkill} 
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill..." 
                    className="bg-white/5 border-white/10"
                    onKeyDown={(e) => e.key === 'Enter' && addItem(userSkills, setUserSkills, newSkill, setNewSkill)}
                  />
                  <Button size="sm" onClick={() => addItem(userSkills, setUserSkills, newSkill, setNewSkill)}>Add</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {userSkills.map(s => (
                    <Badge key={s} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-widest text-accent">Learning Goals</label>
                <div className="flex gap-2">
                  <Input 
                    value={newGoal} 
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="I want to learn..." 
                    className="bg-white/5 border-white/10"
                    onKeyDown={(e) => e.key === 'Enter' && addItem(learningGoals, setLearningGoals, newGoal, setNewGoal)}
                  />
                  <Button size="sm" onClick={() => addItem(learningGoals, setLearningGoals, newGoal, setNewGoal)}>Add</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {learningGoals.map(g => (
                    <Badge key={g} variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                      {g}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleMatch} 
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-background font-bold h-12"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Connections"}
              </Button>
            </GlassCard>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="wait">
              {suggestions.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-4"
                >
                  {suggestions.map((p, idx) => (
                    <GlassCard key={idx} className="p-6 border-white/5 hover:border-primary/30 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-headline text-xl font-bold text-white">{p.name}</h4>
                          <BionicText className="text-sm text-primary/80 mt-1" as="p">{p.matchReason}</BionicText>
                        </div>
                        <Button size="sm" className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20">
                          <UserPlus className="w-4 h-4 mr-2" /> Connect
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="space-y-2">
                          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Offers</span>
                          <div className="flex flex-wrap gap-1">
                            {p.skillsOffered.map(s => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Sought</span>
                          <div className="flex flex-wrap gap-1">
                            {p.skillsSought.map(s => <Badge key={s} variant="outline" className="text-[10px] border-accent/30 text-accent/80">{s}</Badge>)}
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </motion.div>
              ) : !loading ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 glass-morphism rounded-2xl border-white/5 opacity-50">
                  <Search className="w-12 h-12 mb-4 text-muted-foreground" />
                  <h3 className="font-headline text-xl text-white">No active matches found</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mt-2 italic">Initiate a neural scan to find potential learning partners in your area of interest.</p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse rounded-full" />
                    <BrainCircuit className="w-16 h-16 text-primary relative z-10 animate-spin" />
                  </div>
                  <h3 className="font-headline text-2xl text-white animate-pulse">Scanning Nexus Nodes...</h3>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </NexusLayout>
  );
}
