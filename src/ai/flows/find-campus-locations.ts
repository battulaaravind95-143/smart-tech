// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI agent to search campus locations.
 *
 * - findCampusLocations - A function that handles the campus location search process.
 * - FindCampusLocationsInput - The input type for the findCampusLocations function.
 * - FindCampusLocationsOutput - The return type for the findCampusLocations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindCampusLocationsInputSchema = z.object({
  query: z.string().describe('The search query for campus locations.'),
});

export type FindCampusLocationsInput = z.infer<
  typeof FindCampusLocationsInputSchema
>;

const FindCampusLocationsOutputSchema = z.object({
  locations: z
    .array(z.string())
    .describe('A list of relevant campus locations found.'),
  reasoning: z
    .string()
    .describe('Reasoning for including the locations in the list.'),
});

export type FindCampusLocationsOutput = z.infer<
  typeof FindCampusLocationsOutputSchema
>;

export async function findCampusLocations(
  input: FindCampusLocationsInput
): Promise<FindCampusLocationsOutput> {
  return findCampusLocationsFlow(input);
}

const findCampusLocationsPrompt = ai.definePrompt({
  name: 'findCampusLocationsPrompt',
  input: {schema: FindCampusLocationsInputSchema},
  output: {schema: FindCampusLocationsOutputSchema},
  prompt: `You are a helpful campus assistant. A student is looking for
locations on campus, given the following query:

{{query}}

Find a list of relevant campus locations and points of interest that would be
relevant to the student. Also, explain your reasoning for listing these
locations.

Output the campus locations, as a list of strings, and your reasoning for
including them in the list. The output should be structured, readable and not
be conversational. Be concise.`,
});

const findCampusLocationsFlow = ai.defineFlow(
  {
    name: 'findCampusLocationsFlow',
    inputSchema: FindCampusLocationsInputSchema,
    outputSchema: FindCampusLocationsOutputSchema,
  },
  async input => {
    const {output} = await findCampusLocationsPrompt(input);
    return output!;
  }
);
