'use server';
/**
 * @fileOverview An AI agent that transforms complex technical or academic content into simple analogies.
 *
 * - transformKnowledge - A function that handles the content transformation process.
 * - KnowledgeTransformerInput - The input type for the transformKnowledge function.
 * - KnowledgeTransformerOutput - The return type for the transformKnowledge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KnowledgeTransformerInputSchema = z.object({
  content: z.string().describe('The complex content extracted from a PDF or document.'),
  persona: z.enum(['child', 'novice', 'professional_seeking_intuition']).describe('The target audience persona.'),
  focusArea: z.string().optional().describe('Specific part of the text to focus on.'),
});
export type KnowledgeTransformerInput = z.infer<typeof KnowledgeTransformerInputSchema>;

const KnowledgeTransformerOutputSchema = z.object({
  title: z.string().describe('A catchy, simplified title for the transformed content.'),
  analogy: z.string().describe('A core analogy that explains the complex concept.'),
  keyTakeaways: z.array(z.string()).describe('Simplified bullet points of the most important facts.'),
  simplifiedExplanation: z.string().describe('A plain-language breakdown of the text.'),
});
export type KnowledgeTransformerOutput = z.infer<typeof KnowledgeTransformerOutputSchema>;

export async function transformKnowledge(input: KnowledgeTransformerInput): Promise<KnowledgeTransformerOutput> {
  return knowledgeTransformerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'knowledgeTransformerPrompt',
  input: {schema: KnowledgeTransformerInputSchema},
  output: {schema: KnowledgeTransformerOutputSchema},
  prompt: `You are a "Knowledge Transmuter". Your job is to take complex, jargon-heavy text and turn it into something a {{persona}} can intuitively understand.

Focus on the following content:
{{{content}}}

{{#if focusArea}}
Special focus requested on: {{{focusArea}}}
{{/if}}

Guidelines:
1. Create a "North Star" analogy: Find a real-world scenario (like baking a cake, driving a car, or an ecosystem) that perfectly mirrors the logic of the complex system described.
2. Use "Bionic" style clarity: Be concise but deep.
3. Remove all gatekeeping jargon. If you must use a technical term, explain it immediately with a simple metaphor.

Output the result in the specified JSON format.`,
});

const knowledgeTransformerFlow = ai.defineFlow(
  {
    name: 'knowledgeTransformerFlow',
    inputSchema: KnowledgeTransformerInputSchema,
    outputSchema: KnowledgeTransformerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) throw new Error('Transformation failed to generate output.');
    return output;
  }
);
