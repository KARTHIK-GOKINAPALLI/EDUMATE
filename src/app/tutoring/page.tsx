
"use client"

import React, { useState } from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { BionicText } from '@/components/BionicText';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { socraticAiTutoring } from '@/ai/flows/socratic-ai-tutoring';
import { BrainCircuit, Send, Loader2, Info, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TutoringPage() {
  const [topic, setTopic] = useState('Quantum Mechanics');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', content: string }[]>([]);

  const handleAsk = async () => {
    if (!question.trim()) return;
    
    const currentQuestion = question;
    setChatHistory(prev => [...prev, { role: 'user', content: currentQuestion }]);
    setQuestion('');
    setLoading(true);

    try {
      const result = await socraticAiTutoring({
        studentQuestion: currentQuestion,
        topic: topic,
        difficultyLevel: 'beginner'
      });
      setChatHistory(prev => [...prev, { role: 'ai', content: result.socraticResponse }]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NexusLayout>
      <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-12rem)]">
        <header className="mb-6 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-4xl font-bold text-white glow-cyan">Socratic AI Tutor</h1>
            <BionicText className="text-muted-foreground mt-2" as="p">
              The Nexus Tutor guides your discovery. Expect hints and analogies, never direct answers.
            </BionicText>
          </div>
          <Badge variant="outline" className="border-primary text-primary px-4 py-1">Topic: {topic}</Badge>
        </header>

        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          <GlassCard className="flex-1 p-6 flex flex-col gap-6 overflow-hidden bg-black/20">
            <div className="flex-1 overflow-y-auto space-y-6 pr-4">
              {chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <BrainCircuit className="w-16 h-16 mb-4 text-primary" />
                  <p className="text-sm italic">"The only true wisdom is in knowing you know nothing."</p>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "flex gap-4 max-w-[85%]",
                    msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl shrink-0 flex items-center justify-center",
                    msg.role === 'user' ? "bg-white/10" : "bg-primary/20 shadow-[0_0_15px_rgba(82,203,237,0.2)]"
                  )}>
                    {msg.role === 'user' ? <Info className="w-5 h-5 text-white" /> : <Lightbulb className="w-5 h-5 text-primary" />}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl border",
                    msg.role === 'user' ? "bg-white/5 border-white/10" : "bg-primary/5 border-primary/20"
                  )}>
                    <BionicText className="text-sm leading-relaxed" as="p">{msg.content}</BionicText>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-4 max-w-[80%]">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                  </div>
                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
                    <p className="text-sm animate-pulse">Consulting the pedagogical core...</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Textarea 
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question about your current topic..." 
                className="bg-white/5 border-white/10 min-h-[60px] resize-none focus:border-primary/50 transition-colors"
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleAsk())}
              />
              <Button 
                onClick={handleAsk}
                disabled={loading || !question.trim()}
                className="h-auto px-6 bg-primary hover:bg-primary/90 text-background"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </NexusLayout>
  );
}
