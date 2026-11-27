import type { AssistantBotMessage, Language, Medicine } from '../types/medicine';
import { generateAssistantReply } from './assistantLogic';

export const isGeminiAssistantEnabled = import.meta.env.VITE_ASSISTANT_PROVIDER === 'gemini';

/**
 * Frontend adapter for the current local demo assistant.
 * A future backend can replace this implementation without adding credentials
 * or provider-specific code to the browser bundle.
 */
export async function requestAssistantReply(
  query: string,
  language: Language,
  contextMedicine?: Medicine
): Promise<AssistantBotMessage> {
  if (isGeminiAssistantEnabled) {
    const response = await fetch('/api/assistant', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        query,
        language,
        contextMedicineSlug: contextMedicine?.slug,
      }),
    });
    if (!response.ok) throw new Error('Assistant service unavailable');
    const result = (await response.json()) as AssistantBotMessage;
    if (result.role !== 'assistant' || !result.payload?.kind) {
      throw new Error('Invalid assistant response');
    }
    return result;
  }

  await new Promise<void>((resolve) => window.setTimeout(resolve, 220));
  return generateAssistantReply(query, language, contextMedicine);
}
