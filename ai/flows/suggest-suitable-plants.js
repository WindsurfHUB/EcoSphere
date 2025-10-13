'use server';

/**
 * @fileOverview A plant recommendation AI agent.
 *
 * - suggestSuitablePlants - A function that handles the plant recommendation process.
 * - SuggestSuitablePlantsInput - The input type for the suggestSuitablePlants function.
 * - SuggestSuitablePlantsOutput - The return type for the suggestSuitablePlants function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSuitablePlantsInputSchema = z.object({
  season: z.string().describe('The current season in Thailand (hot, rainy, or cool).'),
  soilMoisture: z
    .number()
    .describe('The current soil moisture level (percentage).'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity level (percentage).'),
  plantDatabase: z.string().describe('A database of plants and their environmental needs.'),
});


const PlantRecommendationSchema = z.object({
  plantName: z.string().describe('The name of the recommended plant.'),
  suitabilityScore: z.number().describe('A score indicating how well the plant suits the environment (0-100).'),
  reasoning: z.string().describe('Explanation of why this plant is recommended.'),
});

const SuggestSuitablePlantsOutputSchema = z.array(PlantRecommendationSchema).describe('An array of plant recommendations.');


export async function suggestSuitablePlants(input) {
  return suggestSuitablePlantsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSuitablePlantsPrompt',
  input: {schema: SuggestSuitablePlantsInputSchema},
  output: {schema: SuggestSuitablePlantsOutputSchema},
  prompt: `You are a gardening expert for children in Thailand. Based on the selected season, current environmental conditions, and the plant database, recommend plants that are likely to thrive.

Current Season: {{{season}}}
Current Conditions:
Soil Moisture: {{{soilMoisture}}}%
Temperature: {{{temperature}}}°C
Humidity: {{{humidity}}}%

Plant Database:
{{{plantDatabase}}}

Consider the season first, then the current conditions. For example, even if it's currently cool, if the season is 'hot', recommend plants that thrive in the heat. Provide a list of plant recommendations, including a suitability score (0-100) and a brief, easy-to-understand explanation for each recommendation.

Format the output as a JSON array of plant recommendations.
`,
});

const suggestSuitablePlantsFlow = ai.defineFlow(
  {
    name: 'suggestSuitablePlantsFlow',
    inputSchema: SuggestSuitablePlantsInputSchema,
    outputSchema: SuggestSuitablePlantsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);
