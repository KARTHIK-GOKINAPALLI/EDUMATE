
"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

type NexusContextType = {
  isBionicMode: boolean;
  toggleBionicMode: () => void;
  isDistractionScrubbing: boolean;
  toggleDistractionScrubbing: () => void;
  credits: number;
  addCredits: (amount: number) => void;
};

const NexusContext = createContext<NexusContextType | undefined>(undefined);

export function NexusProvider({ children }: { children: React.ReactNode }) {
  const [isBionicMode, setIsBionicMode] = useState(false);
  const [isDistractionScrubbing, setIsDistractionScrubbing] = useState(false);
  const [credits, setCredits] = useState(1250);

  const toggleBionicMode = () => setIsBionicMode(prev => !prev);
  const toggleDistractionScrubbing = () => setIsDistractionScrubbing(prev => !prev);
  const addCredits = (amount: number) => setCredits(prev => prev + amount);

  return (
    <NexusContext.Provider value={{ 
      isBionicMode, 
      toggleBionicMode, 
      isDistractionScrubbing, 
      toggleDistractionScrubbing,
      credits,
      addCredits
    }}>
      {children}
    </NexusContext.Provider>
  );
}

export function useNexus() {
  const context = useContext(NexusContext);
  if (context === undefined) {
    throw new Error('useNexus must be used within a NexusProvider');
  }
  return context;
}
