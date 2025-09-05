'use server';

/**
 * @fileOverview A deepfake detection AI agent.
 *
 * - analyzeUploadedImage - A function that handles the deepfake analysis process.
 * - AnalyzeUploadedImageInput - The input type for the analyzeUploadedImage function.
 * - AnalyzeUploadedImageOutput - The return type for the analyzeUploadedImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to be analyzed for deepfake characteristics, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeUploadedImageInput = z.infer<typeof AnalyzeUploadedImageInputSchema>;

const AnalyzeUploadedImageOutputSchema = z.object({
  analysisResult: z.string().describe('The analysis result indicating if the image is real or a likely deepfake.'),
});
export type AnalyzeUploadedImageOutput = z.infer<typeof AnalyzeUploadedImageOutputSchema>;

export async function analyzeUploadedImage(input: AnalyzeUploadedImageInput): Promise<AnalyzeUploadedImageOutput> {
  return analyzeUploadedImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUploadedImagePrompt',
  input: {schema: AnalyzeUploadedImageInputSchema},
  output: {schema: AnalyzeUploadedImageOutputSchema},
  prompt: `You are a forensic analyst specializing in deepfake detection. 
Examine the provided image and run a clear, detailed analysis of whether it is real or a deepfake but do not give out the analysis done as a reply, just provide deepfaked or real that's it.
Your analysis should focus on the following points:
- Give a single worded final answer only(The most important one).
- Subtle inconsistencies in the skin texture (e.g., blurriness, \"plastic\" appearance).
- Unnatural lighting and shadows that don't match the scene.
- Artifacts or distortions around the eyes, hands, or other fine details.
- General image quality and any signs of digital manipulation.
- Based on your findings, provide a straight final verdict as : \"Real\" or \"Likely Deepfake\".

Image: {{media url=photoDataUri}}`,
});

const analyzeUploadedImageFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedImageFlow',
    inputSchema: AnalyzeUploadedImageInputSchema,
    outputSchema: AnalyzeUploadedImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
