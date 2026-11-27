import { generateAssistantReply } from '../../src/data/assistantLogic';
import { getMedicineBySlug } from '../../src/data/medicines';
import type { Language } from '../../src/types/medicine';

interface RuntimeProcess {
  env?: Record<string, string | undefined>;
}

interface AssistantRequest {
  query?: unknown;
  language?: unknown;
  contextMedicineSlug?: unknown;
}

function runtimeEnvironment(): Record<string, string | undefined> {
  return (globalThis as typeof globalThis & { process?: RuntimeProcess }).process?.env ?? {};
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });
}

function getAnswerText(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const candidates = (value as { candidates?: unknown }).candidates;
  if (!Array.isArray(candidates)) return undefined;
  const parts = (candidates[0] as { content?: { parts?: unknown } } | undefined)?.content?.parts;
  if (!Array.isArray(parts)) return undefined;
  const text = parts
    .map((part) => (part && typeof part === 'object' ? (part as { text?: unknown }).text : undefined))
    .filter((part): part is string => typeof part === 'string')
    .join('\n')
    .trim();
  return text.length > 0 && text.length <= 1400 ? text : undefined;
}

export default async function assistantFunction(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed' }, 405);
  }

  const environment = runtimeEnvironment();
  if (environment.ASSISTANT_GEMINI_ENABLED !== 'true') {
    return json({ error: 'assistant_not_enabled' }, 503);
  }

  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > 8000) {
    return json({ error: 'request_too_large' }, 413);
  }

  let body: AssistantRequest;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 8000) return json({ error: 'request_too_large' }, 413);
    body = JSON.parse(rawBody) as AssistantRequest;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  if (typeof body.query !== 'string' || body.query.trim().length === 0 || body.query.length > 1200) {
    return json({ error: 'invalid_query' }, 400);
  }
  if (body.language !== 'kz' && body.language !== 'ru') {
    return json({ error: 'invalid_language' }, 400);
  }

  const language = body.language as Language;
  const contextMedicine = typeof body.contextMedicineSlug === 'string'
    ? getMedicineBySlug(body.contextMedicineSlug)
    : undefined;
  const demoReply = generateAssistantReply(body.query, language, contextMedicine);

  // Server-side safety checks run before any third-party request.
  if (demoReply.payload.kind !== 'answer') {
    return json(demoReply);
  }

  const apiKey = environment.GEMINI_API_KEY;
  const model = environment.GEMINI_MODEL;
  if (!apiKey || !model || !/^[a-zA-Z0-9._-]{1,100}$/.test(model)) {
    return json({ error: 'assistant_not_configured' }, 503);
  }

  const payload = demoReply.payload;
  const systemInstruction = language === 'kz'
    ? 'Сіз дәрілер туралы демонстрациялық деректерді қарапайым тілмен түсіндіресіз. Тек берілген деректерді қайта тұжырымдаңыз; жаңа медициналық факт қоспаңыз. Доза ұсынбаңыз, диагноз қоймаңыз, дәрі таңдамаңыз, емді бастау/өзгерту/тоқтату туралы нұсқау бермеңіз. 1–3 қысқа сөйлем жазыңыз.'
    : 'Вы простыми словами поясняете демонстрационные данные о лекарствах. Только переформулируйте предоставленные факты; не добавляйте новых медицинских утверждений. Не указывайте дозы, не ставьте диагноз, не выбирайте препарат и не советуйте начинать, менять или прекращать лечение. Ответ — 1–3 коротких предложения.';

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{
            role: 'user',
            parts: [{ text: JSON.stringify({
              question: body.query.trim(),
              medicine: payload.medicine.name[language],
              section: payload.sectionTitle[language],
              demonstrationFacts: payload.facts,
            }) }],
          }],
          generationConfig: { maxOutputTokens: 220, temperature: 0.2 },
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) return json({ error: 'assistant_provider_error' }, 502);
    const answer = getAnswerText(await response.json());
    if (!answer) return json({ error: 'assistant_empty_response' }, 502);

    return json({
      ...demoReply,
      payload: { ...payload, aiSummary: answer },
    });
  } catch {
    return json({ error: 'assistant_provider_unavailable' }, 502);
  }
}

