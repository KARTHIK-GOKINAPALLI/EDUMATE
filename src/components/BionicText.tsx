
"use client"

import React from 'react';
import { useNexus } from '@/context/NexusContext';
import { cn } from '@/lib/utils';

interface BionicTextProps {
  children: string;
  className?: string;
  as?: React.ElementType;
}

export function BionicText({ children, className, as: Component = 'span' }: BionicTextProps) {
  const { isBionicMode } = useNexus();

  if (!isBionicMode) {
    return <Component className={className}>{children}</Component>;
  }

  const bionicFormat = (text: string) => {
    return text.split(/\s+/).map((word, idx) => {
      if (word.length <= 1) return <span key={idx}>{word} </span>;
      const half = Math.ceil(word.length / 2);
      const start = word.slice(0, half);
      const end = word.slice(half);
      return (
        <span key={idx} className="inline-block mr-1">
          <strong className="font-bold opacity-100">{start}</strong>
          <span className="opacity-70">{end}</span>
        </span>
      );
    });
  };

  return (
    <Component className={cn(className, "leading-relaxed")}>
      {bionicFormat(children)}
    </Component>
  );
}
