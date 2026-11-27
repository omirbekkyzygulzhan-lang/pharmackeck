export type Language = 'kz' | 'ru';

export interface LocalizedText {
  kz: string;
  ru: string;
}

export interface LocalizedList {
  kz: string[];
  ru: string[];
}

export interface MedicineSource {
  id: number;
  title: LocalizedText;
  organization: string;
  url: string;
}

export type PrescriptionStatus = 'otc' | 'rx';

export interface Medicine {
  slug: string;
  inn: string;
  name: LocalizedText;
  prescriptionStatus: PrescriptionStatus;
  pharmaGroup: LocalizedText;
  dosageForm: LocalizedText;
  tradeNames: string[];
  activeIngredients: LocalizedList;
  indications: LocalizedList;
  contraindications: LocalizedList;
  sideEffects: LocalizedList;
  storage: LocalizedList;
  aiExplanation: LocalizedText;
  sources: MedicineSource[];
  lastChecked: string;
}

export type AssistantTopic =
  | 'activeIngredients'
  | 'indications'
  | 'contraindications'
  | 'sideEffects'
  | 'storage'
  | 'general';

export interface AssistantUserMessage {
  id: string;
  role: 'user';
  text: string;
}

export interface AssistantReplyPayload {
  kind: 'answer';
  medicine: Medicine;
  sectionTitle: LocalizedText;
  facts: string[];
  aiSummary: string;
}

export interface AssistantSafetyPayload {
  kind: 'safety';
  title: string;
  message: string;
}

export interface AssistantNotFoundPayload {
  kind: 'notFound';
  message: string;
}

export interface AssistantGreetingPayload {
  kind: 'greeting';
  message: string;
  showSuggestions: boolean;
}

export interface AssistantBotMessage {
  id: string;
  role: 'assistant';
  payload:
    | AssistantReplyPayload
    | AssistantSafetyPayload
    | AssistantNotFoundPayload
    | AssistantGreetingPayload;
}

export type ChatMessage = AssistantUserMessage | AssistantBotMessage;
