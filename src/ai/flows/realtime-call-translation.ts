'use server';
/**
 * @fileOverview A Genkit flow for real-time translation of spoken text during a video call.
 *
 * - realtimeCallTranslation - A function that translates spoken text into a target language and optionally provides audio output.
 * - RealtimeCallTranslationInput - The input type for the realtimeCallTranslation function.
 * - RealtimeCallTranslationOutput - The return type for the realtimeCallTranslation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import * as wav from 'wav';

// Input Schema for real-time call translation
const RealtimeCallTranslationInputSchema = z.object({
  spokenText: z.string().describe('The text spoken by the peer in the original language.'),
  targetLanguage: z.string().describe('The language code (e.g., "es", "fr", "de") to translate the spoken text into.'),
  sourceLanguage: z.string().optional().describe('Optional: The language code of the spoken text. Providing this can improve translation quality.'),
});
export type RealtimeCallTranslationInput = z.infer<typeof RealtimeCallTranslationInputSchema>;

// Output Schema for real-time call translation
const RealtimeCallTranslationOutputSchema = z.object({
  translatedText: z.string().describe('The translated text in the target language.'),
  translatedAudioDataUri: z.string().optional().describe('Optional: The translated text converted to audio, encoded as a base64 data URI (audio/wav format).'),
});
export type RealtimeCallTranslationOutput = z.infer<typeof RealtimeCallTranslationOutputSchema>;

// Define the translation prompt
const translationPrompt = ai.definePrompt({
  name: 'realtimeCallTranslationPrompt',
  input: { schema: RealtimeCallTranslationInputSchema },
  output: { schema: z.object({ translatedText: z.string() }) }, // Output is just the translated text for this prompt
  prompt: `You are a professional real-time translator. Translate the following text into {{targetLanguage}}.
  {{#if sourceLanguage}}The original language is {{sourceLanguage}}.{{/if}}

  Text to translate:
  {{{spokenText}}}

  Translated text:`,
});

const realtimeCallTranslationFlow = ai.defineFlow(
  {
    name: 'realtimeCallTranslationFlow',
    inputSchema: RealtimeCallTranslationInputSchema,
    outputSchema: RealtimeCallTranslationOutputSchema,
  },
  async (input) => {
    // Step 1: Translate the spoken text
    const { output: translationOutput } = await translationPrompt({
      spokenText: input.spokenText,
      targetLanguage: input.targetLanguage,
      sourceLanguage: input.sourceLanguage,
    });

    const translatedText = translationOutput?.translatedText || '';

    let translatedAudioDataUri: string | undefined;

    if (translatedText) {
      // Step 2: Convert the translated text to speech (TTS)
      const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' }, // Using 'Algenib' as an example voice
            },
          },
        },
        prompt: translatedText,
      });

      if (media) {
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        translatedAudioDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      }
    }

    return {
      translatedText,
      translatedAudioDataUri,
    };
  }
);

/**
 * Converts PCM audio data to WAV format.
 * This helper function is specific to Node.js environments due to the use of 'Buffer' and 'wav' module.
 * @param pcmData The PCM audio data as a Buffer.
 * @param channels Number of audio channels (default: 1).
 * @param rate Sample rate in Hz (default: 24000).
 * @param sampleWidth Sample width in bytes (default: 2).
 * @returns A Promise that resolves with the base64 encoded WAV audio string.
 */
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

// Exported wrapper function to call the Genkit flow
export async function realtimeCallTranslation(
  input: RealtimeCallTranslationInput
):
  Promise<RealtimeCallTranslationOutput> {
  return realtimeCallTranslationFlow(input);
}
