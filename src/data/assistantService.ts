import type { AssistantBotMessage, Language, Medicine } from '../types/medicine';
import { generateAssistantReply } from './assistantLogic';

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
  await new Promise<void>((resolve) => window.setTimeout(resolve, 220));
  return generateAssistantReply(query, language, contextMedicine);
}
