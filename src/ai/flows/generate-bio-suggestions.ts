'use server';

/**
 * @fileOverview AI-powered bio suggestion generator for the 'About Me' section.
 *
 * - generateBioSuggestions - A function that generates personalized greeting or tagline suggestions.
 * - GenerateBioSuggestionsInput - The input type for the generateBioSuggestions function.
 * - GenerateBioSuggestionsOutput - The return type for the generateBioSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBioSuggestionsInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  title: z.string().describe('The job title of the user.'),
  keywords: z.string().describe('Keywords describing the user skills and experience.'),
});
export type GenerateBioSuggestionsInput = z.infer<
  typeof GenerateBioSuggestionsInputSchema
>;

const GenerateBioSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of suggested greetings or taglines.'),
});
export type GenerateBioSuggestionsOutput = z.infer<
  typeof GenerateBioSuggestionsOutputSchema
>;

export async function generateBioSuggestions(
  input: GenerateBioSuggestionsInput
): Promise<GenerateBioSuggestionsOutput> {
  return generateBioSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBioSuggestionsPrompt',
  input: {schema: GenerateBioSuggestionsInputSchema},
  output: {schema: GenerateBioSuggestionsOutputSchema},
  prompt: `You are a professional branding expert. Generate 3 personalized greeting or tagline suggestions for the 'About Me' section of a personal portfolio website, based on the user's information.

User Name: {{{name}}}
Job Title: {{{title}}}
Keywords: {{{keywords}}}

Suggestions:`,
});

const generateBioSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateBioSuggestionsFlow',
    inputSchema: GenerateBioSuggestionsInputSchema,
    outputSchema: GenerateBioSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
