'use server';
/**
 * @fileOverview An AI agent that suggests potential learning partners based on user skills and learning goals.
 *
 * - aiSkillMatchSuggestion - A function that handles the partner suggestion process.
 * - AiSkillMatchSuggestionInput - The input type for the aiSkillMatchSuggestion function.
 * - AiSkillMatchSuggestionOutput - The return type for the aiSkillMatchSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSkillMatchSuggestionInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('A list of skills the user currently possesses.'),
  learningGoals: z
    .array(z.string())
    .describe('A list of skills or topics the user wants to learn.'),
});
export type AiSkillMatchSuggestionInput = z.infer<
  typeof AiSkillMatchSuggestionInputSchema
>;

const AiSkillMatchSuggestionOutputSchema = z.object({
  suggestions: z
    .array(
      z.object({
        name: z.string().describe('The name of the suggested learning partner.'),
        skillsOffered: z
          .array(z.string())
          .describe('Skills the suggested partner can offer/teach.'),
        skillsSought: z
          .array(z.string())
          .describe('Skills the suggested partner is looking to learn.'),
        matchReason: z
          .string()
          .describe(
            'A brief explanation of why this partner is a good match for the user.'
          ),
      })
    )
    .describe('A list of suggested learning partners.'),
});
export type AiSkillMatchSuggestionOutput = z.infer<
  typeof AiSkillMatchSuggestionOutputSchema
>;

export async function aiSkillMatchSuggestion(
  input: AiSkillMatchSuggestionInput
): Promise<AiSkillMatchSuggestionOutput> {
  return aiSkillMatchSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSkillMatchSuggestionPrompt',
  input: {schema: AiSkillMatchSuggestionInputSchema},
  output: {schema: AiSkillMatchSuggestionOutputSchema},
  prompt: `You are an AI assistant designed to suggest potential learning partners.

Given the user's current skills and learning goals, invent 3-5 hypothetical learning partners who would be a good complementary match. Each partner should have skills to offer that align with the user's learning goals, and skills they are looking to learn that align with the user's offered skills.

For each suggested partner, provide their name, a list of skills they can offer, a list of skills they are looking to learn, and a brief reason explaining the match.

User's current skills: {{#each userSkills}} - {{{this}}}{{/each}}
User's learning goals: {{#each learningGoals}} - {{{this}}}{{/each}}

Generate the suggestions in JSON format according to the output schema.`,
});

const aiSkillMatchSuggestionFlow = ai.defineFlow(
  {
    name: 'aiSkillMatchSuggestionFlow',
    inputSchema: AiSkillMatchSuggestionInputSchema,
    outputSchema: AiSkillMatchSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
