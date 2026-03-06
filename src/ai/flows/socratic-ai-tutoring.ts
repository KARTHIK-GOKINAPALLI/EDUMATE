'use server';
/**
 * @fileOverview A Genkit flow for a Socratic AI tutor that guides students with hints, analogies, or logic puzzles.
 *
 * - socraticAiTutoring - A function that handles the Socratic AI tutoring process.
 * - SocraticTutoringInput - The input type for the socraticAiTutoring function.
 * - SocraticTutoringOutput - The return type for the socraticAiTutoring function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SocraticTutoringInputSchema = z.object({
  studentQuestion: z.string().describe('The question the student is asking.'),
  topic: z.string().describe('The current topic or subject the student is learning about. This helps the AI context.'),
  difficultyLevel: z.enum(['beginner', 'intermediate', 'advanced']).describe('The student\u0027s perceived difficulty level, influencing the complexity of the response.'),
});
export type SocraticTutoringInput = z.infer<typeof SocraticTutoringInputSchema>;

const SocraticTutoringOutputSchema = z.object({
  socraticResponse: z.string().describe('The Socratic-style hint, analogy, or logic puzzle.'),
});
export type SocraticTutoringOutput = z.infer<typeof SocraticTutoringOutputSchema>;

export async function socraticAiTutoring(input: SocraticTutoringInput): Promise<SocraticTutoringOutput> {
  return socraticAiTutoringFlow(input);
}

const socraticTutoringPrompt = ai.definePrompt({
  name: 'socraticTutoringPrompt',
  input: { schema: SocraticTutoringInputSchema },
  output: { schema: SocraticTutoringOutputSchema },
  prompt: `You are a Socratic AI tutor. Your goal is to guide the student towards understanding by asking leading questions, providing relevant analogies, or posing logic puzzles, rather than giving direct answers.

The student is currently learning about the topic: '{{{topic}}}'.
Their question is: '{{{studentQuestion}}}'
Their perceived difficulty level is: '{{{difficultyLevel}}}'

Based on their question, provide a concise guiding hint, analogy, or a simple logic puzzle. Do NOT give them the direct answer. Focus on helping them discover the solution themselves.`,
});

const socraticAiTutoringFlow = ai.defineFlow(
  {
    name: 'socraticAiTutoringFlow',
    inputSchema: SocraticTutoringInputSchema,
    outputSchema: SocraticTutoringOutputSchema,
  },
  async (input) => {
    const { output } = await socraticTutoringPrompt(input);
    return output!;
  }
);
