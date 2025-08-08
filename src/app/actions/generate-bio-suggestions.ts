'use server';

import { generateBioSuggestions, type GenerateBioSuggestionsInput } from "@/ai/flows/generate-bio-suggestions";

export async function getBioSuggestions(input: GenerateBioSuggestionsInput): Promise<{ success: boolean; suggestions?: string[]; message?: string }> {
    try {
        const result = await generateBioSuggestions(input);
        return { success: true, suggestions: result.suggestions };
    } catch (error) {
        console.error('Error generating bio suggestions:', error);
        return { success: false, message: "Failed to generate suggestions. Please try again." };
    }
}
