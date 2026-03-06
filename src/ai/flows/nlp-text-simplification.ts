'use server';
/**
 * @fileOverview An AI-powered tool for simplifying complex text and jargon into plain-language analogies based on a specified reading level.
 *
 * - simplifyText - A function that simplifies complex text using an AI model.
 * - NlpTextSimplificationInput - The input type for the simplifyText function.
 * - NlpTextSimplificationOutput - The return type for the simplifyText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NlpTextSimplificationInputSchema = z.object({
  text: z.string().describe('The complex text to be simplified.'),
  readingLevel: z
    .string()
    .describe(
      'The target reading level for simplification (e.g., "elementary school", "high school", "beginner", "intermediate").'
    ),
});
export type NlpTextSimplificationInput = z.infer<
  typeof NlpTextSimplificationInputSchema
>;

const NlpTextSimplificationOutputSchema = z.object({
  simplifiedText: z.string().describe('The simplified version of the input text.'),
});
export type NlpTextSimplificationOutput = z.infer<
  typeof NlpTextSimplificationOutputSchema
>;

export async function simplifyText(
  input: NlpTextSimplificationInput
): Promise<NlpTextSimplificationOutput> {
  return nlpTextSimplificationFlow(input);
}

const simplifyTextPrompt = ai.definePrompt({
  name: 'simplifyTextPrompt',
  input: {schema: NlpTextSimplificationInputSchema},
  output: {schema: NlpTextSimplificationOutputSchema},
  prompt: `You are an expert educator and simplifier. Your task is to take complex educational text and simplify it for a student.
  
  Identify complex jargon and sentences and replace them with plain-language analogies that are easy to understand.
  
  Tailor the simplification to a target reading level. Ensure the simplified text maintains the core meaning and accuracy of the original content while being significantly more accessible.
  
  Target Reading Level: {{{readingLevel}}}
  
  Complex Text:
  {{{text}}}
  
  Simplified Text:`,
});

const nlpTextSimplificationFlow = ai.defineFlow(
  {
    name: 'nlpTextSimplificationFlow',
    inputSchema: NlpTextSimplificationInputSchema,
    outputSchema: NlpTextSimplificationOutputSchema,
  },
  async input => {
    const {output} = await simplifyTextPrompt(input);
    if (!output) {
      throw new Error('Failed to simplify text: No output from AI model.');
    }
    return output;
  }
);
