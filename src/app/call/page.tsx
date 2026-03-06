
"use client"

import React, { useState, useEffect, useRef } from 'react';
import { NexusLayout } from '@/components/NexusLayout';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mic, MicOff, Video, VideoOff, PhoneOff, 
  Languages, MessageSquare, Shield, Globe 
} from 'lucide-react';
import { realtimeCallTranslation } from '@/ai/flows/realtime-call-translation';
import { motion, AnimatePresence } from 'framer-motion';

export default function CallPage() {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [translation, setTranslation] = useState<string>('');
  const [originalText, setOriginalText] = useState<string>('');
  const [targetLang, setTargetLang] = useState('English');
  const [isTranslating, setIsTranslating] = useState(false);

  // Mock Peer Stream
  useEffect(() => {
    const interval = setInterval(() => {
      const peerMessages = [
        { text: "Hola, me gustaría aprender más sobre la física cuántica hoy.", lang: "Spanish" },
        { text: "El concepto de entrelazamiento es realmente fascinante.", lang: "Spanish" },
        { text: "¿Podemos simplificar el principio de incertidumbre?", lang: "Spanish" }
      ];
      const msg = peerMessages[Math.floor(Math.random() * peerMessages.length)];
      handleSimulatedSpeech(msg.text, "es");
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSimulatedSpeech = async (text: string, source: string) => {
    setIsTranslating(true);
    setOriginalText(text);
    try {
      const result = await realtimeCallTranslation({
        spokenText: text,
        targetLanguage: 'en',
        sourceLanguage: source
      });
      setTranslation(result.translatedText);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <NexusLayout>
      <div className="h-[calc(100vh-12rem)] flex flex-col gap-6">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="font-headline text-3xl font-bold text-white">Live Learning Node</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Secure P2P Encryption Active</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="border-primary/20 text-primary px-3 py-1">
              <Languages className="w-3 h-3 mr-2" /> Auto-Translate: {targetLang}
            </Badge>
          </div>
        </header>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 relative group">
            <GlassCard className="h-full relative overflow-hidden bg-black/40 border-white/5">
              {/* Peer Video Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse rounded-full" />
                  <img 
                    src="https://picsum.photos/seed/peer/1200/800" 
                    alt="Peer Stream" 
                    className="object-cover h-full w-full opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700" 
                    data-ai-hint="person profile"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
              </div>

              {/* Translation Ticker */}
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-3xl px-8 z-10">
                <AnimatePresence mode="wait">
                  {originalText && (
                    <motion.div
                      key={originalText}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="glass-morphism rounded-2xl p-4 border-primary/30"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Globe className="w-4 h-4 text-primary" />
                        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Incoming Feed</span>
                      </div>
                      <p className="text-sm text-white/50 italic mb-2">"{originalText}"</p>
                      <div className="h-px w-full bg-white/10 mb-2" />
                      <p className="text-lg font-headline font-bold text-primary glow-cyan">
                        {isTranslating ? "Translating neural impulses..." : translation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Call Controls Overlay */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
                <Button 
                  size="icon" 
                  variant={isMicOn ? "secondary" : "destructive"} 
                  className="w-12 h-12 rounded-full shadow-lg"
                  onClick={() => setIsMicOn(!isMicOn)}
                >
                  {isMicOn ? <Mic /> : <MicOff />}
                </Button>
                <Button 
                  size="icon" 
                  variant={isVideoOn ? "secondary" : "destructive"} 
                  className="w-12 h-12 rounded-full shadow-lg"
                  onClick={() => setIsVideoOn(!isVideoOn)}
                >
                  {isVideoOn ? <Video /> : <VideoOff />}
                </Button>
                <Button size="icon" variant="destructive" className="w-16 h-12 rounded-2xl shadow-lg">
                  <PhoneOff />
                </Button>
                <Button size="icon" variant="secondary" className="w-12 h-12 rounded-full shadow-lg">
                  <Shield />
                </Button>
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-1 flex flex-col gap-6">
            <GlassCard className="flex-1 p-4 flex flex-col">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center">
                <MessageSquare className="w-3 h-3 mr-2" /> Chat Log
              </h3>
              <div className="flex-1 space-y-4 overflow-y-auto">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-primary">System</span>
                  <p className="text-xs text-white/70 bg-white/5 p-2 rounded-lg">Peer connected to Nexus Node #842. Latency: 12ms.</p>
                </div>
                {translation && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-accent">Peer (Translated)</span>
                    <p className="text-xs text-white bg-accent/10 border border-accent/20 p-2 rounded-lg">{translation}</p>
                  </div>
                )}
              </div>
            </GlassCard>

            <GlassCard className="h-48 relative overflow-hidden bg-black/60 border-primary/20">
              {/* Own Video Preview */}
              <div className="absolute inset-0">
                <img 
                  src="https://picsum.photos/seed/me/400/300" 
                  alt="Self" 
                  className="object-cover h-full w-full opacity-50 grayscale" 
                  data-ai-hint="webcam placeholder"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] uppercase font-bold text-primary/70 tracking-tighter">Local Stream</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </NexusLayout>
  );
}
