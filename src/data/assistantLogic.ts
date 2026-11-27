import type {
  AssistantBotMessage,
  AssistantTopic,
  Language,
  Medicine,
} from '../types/medicine';
import { translations } from '../i18n/translations';
import { MEDICINES } from './medicines';

const MEDICINE_ALIASES: Record<string, string[]> = {
  paracetamol: ['acetaminophen', 'панадол', 'эффералган'],
  ibuprofen: ['ибуфен', 'нурофен'],
  amoxicillin: ['амоксил', 'флемоксин', 'флемоксин солютаб'],
  loratadine: ['кларитин', 'кларотадин'],
  omeprazole: ['омез', 'лосек'],
  metformin: ['глюкофаж', 'сиофор'],
};

const SAFETY_PATTERNS = [
  // Dose, starting/stopping, changing treatment, prescribing, and diagnosis requests.
  /\b(dos(e|age|ing)|how many (pills|tablets)|how often|take more|increase|reduce|stop taking|start taking|prescri(be|ption)|diagnos(e|is)|treat me|what should i take)\b/i,
  /\b(can i take|should i take|is it safe to take|can i use|should i use|can i stop|chest pain|trouble breathing|difficulty breathing|severe bleeding|unconscious|suicid(al|e))\b/i,
  /(доз[ауы]|дозировк|сколько.*(пить|принимать|таблет)|как\s+(часто|принимать)|увеличить|уменьшить|прекратить|отменить|начать\s+принимать|назначить|назначение|поставить\s+диагноз|диагноз|чем\s+лечить|что\s+мне\s+принять)/i,
  /(доз[ауы]|мөлшер|қанша.*(іш|қабылда|таблет)|күніне\s+неше|көбейту|азайту|тоқтату|тағайында|диагноз|қалай\s+емде|не\s+ішуім\s+керек)/i,
  /(можно\s+ли.*(принимать|пить|употреблять|вместе)|стоит\s+ли.*(принимать|пить)|боль\s+в\s+груди|трудно\s+дышать|затруднённое\s+дыхание|сильное\s+кровотечение|без\s+сознания|суицид)/i,
  /(кеуде\s+ауыру|тыныс\s+алу\s+қиында|қатты\s+қан\s+кет|ес-түссіз|өзіме\s+зиян|қабылдасам\s+бола\s+ма)/i,
  // Patient-specific symptoms and interactions need a clinician or pharmacist.
  /\b(interact(ion|ions)?|mix with|safe for me|pregnan(t|cy)|breastfeed|my symptoms|i feel|allergic reaction|overdose|poisoning|can i combine)\b/i,
  /(совместим|взаимодейств|можно\s+ли\s+мне|беремен|кормлю|мои\s+симптомы|мне\s+плохо|аллергическ|передозиров|отравлен|совместно\s+принимать)/i,
  /(бірге\s+қабылда|өзара\s+әсер|маған\s+бола\s+ма|жүктіл|емізіп\s+жүр|белгілерім|аллергия|артық\s+мөлшер)/i,
];

function normalize(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function editDistanceAtMostOne(left: string, right: string): boolean {
  if (left === right) return true;
  if (Math.abs(left.length - right.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < left.length && j < right.length) {
    if (left[i] === right[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (left.length > right.length) i += 1;
    else if (right.length > left.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return edits + (i < left.length || j < right.length ? 1 : 0) <= 1;
}

function detectMedicine(query: string, contextMedicine?: Medicine): Medicine | undefined {
  const normalized = normalize(query);
  const queryWords = normalized.split(' ').filter(Boolean);

  for (const medicine of MEDICINES) {
    const aliases = [
      medicine.slug,
      medicine.inn,
      medicine.name.kz,
      medicine.name.ru,
      ...medicine.tradeNames,
      ...(MEDICINE_ALIASES[medicine.slug] ?? []),
    ].map(normalize);

    for (const alias of aliases) {
      if (!alias) continue;
      if (` ${normalized} `.includes(` ${alias} `)) return medicine;
      if (!alias.includes(' ') && alias.length >= 6 && queryWords.some((word) => editDistanceAtMostOne(word, alias))) {
        return medicine;
      }
    }
  }

  return contextMedicine;
}

function detectSafetyViolation(query: string): boolean {
  const normalized = normalize(query);
  return SAFETY_PATTERNS.some((pattern) => pattern.test(normalized));
}

function detectTopic(query: string): AssistantTopic {
  const text = normalize(query);
  const includesAny = (words: string[]) => words.some((word) => text.includes(normalize(word)));

  if (includesAny(['side effect', 'adverse effect', 'побочный эффект', 'побочные эффекты', 'жанама әсер', 'жанама әсерлері'])) return 'sideEffects';
  if (includesAny(['contraindication', 'who should not', 'нельзя', 'противопоказан', 'кому нельзя', 'қарсы көрсетілім', 'кімге болмайды'])) return 'contraindications';
  if (includesAny(['ingredient', 'active substance', 'composition', 'состав', 'действующее вещество', 'из чего', 'құрамы', 'әсер етуші зат', 'ингредиент'])) return 'activeIngredients';
  if (includesAny(['storage', 'store', 'keep', 'хранить', 'хранение', 'сақтау', 'сақталады'])) return 'storage';
  if (includesAny(['indication', 'used for', 'what is it for', 'зачем', 'для чего', 'показания', 'от чего', 'қолданылуы', 'не үшін'])) return 'indications';
  return 'general';
}

function explanation(medicine: Medicine, topic: AssistantTopic, language: Language): string {
  if (topic === 'general') return medicine.aiExplanation[language];
  if (language === 'ru') {
    const copy: Record<AssistantTopic, string> = {
      general: medicine.aiExplanation.ru,
      activeIngredients: 'Действующее вещество — компонент, который обеспечивает основное действие препарата. Состав конкретной упаковки проверяйте в её инструкции.',
      indications: 'Показания описывают случаи, для которых препарат предназначен согласно инструкции. Это не подтверждает, что он подходит именно вам.',
      contraindications: 'Противопоказания — ситуации и состояния, при которых препарат не следует применять без медицинской оценки. Обсудите вопросы о своём здоровье с врачом или фармацевтом.',
      sideEffects: 'Побочные эффекты возможны, но возникают не у всех. При выраженном ухудшении самочувствия обратитесь за медицинской помощью.',
      storage: 'Условия хранения помогают сохранить качество препарата. Следуйте инструкции на упаковке и держите лекарства вне доступа детей.',
    };
    return copy[topic];
  }
  const copy: Record<AssistantTopic, string> = {
    general: medicine.aiExplanation.kz,
    activeIngredients: 'Әсер етуші зат — препараттың негізгі әсерін қамтамасыз ететін компонент. Нақты қаптаманың құрамын оның нұсқаулығынан тексеріңіз.',
    indications: 'Қолданылуы нұсқаулыққа сәйкес препарат арналған жағдайларды сипаттайды. Бұл оның сізге жарамды екенін білдірмейді.',
    contraindications: 'Қарсы көрсетілімдер — препаратты медициналық бағалаусыз қолдануға болмайтын жағдайлар. Денсаулығыңызға қатысты сұрақтарды дәрігермен немесе фармацевтпен талқылаңыз.',
    sideEffects: 'Жанама әсерлер болуы мүмкін, бірақ олар әр адамда бірдей кездеспейді. Өзіңізді айқын нашар сезінсеңіз, медициналық көмекке жүгініңіз.',
    storage: 'Сақтау шарттары препараттың сапасын сақтауға көмектеседі. Қаптамадағы нұсқаулықты орындап, дәрілерді балалардың қолы жетпейтін жерде ұстаңыз.',
  };
  return copy[topic];
}

export function generateAssistantReply(
  query: string,
  language: Language,
  contextMedicine?: Medicine
): AssistantBotMessage {
  const t = translations[language];
  const id = `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  if (detectSafetyViolation(query)) {
    return { id, role: 'assistant', payload: { kind: 'safety', title: t.assistantPage.safetyTitle, message: t.assistantPage.safetyRefusal } };
  }

  const medicine = detectMedicine(query, contextMedicine);
  if (!medicine) {
    return { id, role: 'assistant', payload: { kind: 'notFound', message: t.assistantPage.notFoundMessage } };
  }

  const topic = detectTopic(query);
  const sectionKeys: Record<AssistantTopic, keyof typeof t.detailPage.sections | undefined> = {
    general: undefined,
    activeIngredients: 'activeIngredients',
    indications: 'indications',
    contraindications: 'contraindications',
    sideEffects: 'sideEffects',
    storage: 'storage',
  };
  const section = sectionKeys[topic];
  return {
    id,
    role: 'assistant',
    payload: {
      kind: 'answer',
      medicine,
      sectionTitle: {
        kz: `${medicine.name.kz} — ${section ? translations.kz.detailPage.sections[section] : 'негізгі ақпарат'} (демо-дерек):`,
        ru: `${medicine.name.ru} — ${section ? translations.ru.detailPage.sections[section] : 'основная информация'} (демо-данные):`,
      },
      facts: section
        ? medicine[section][language]
        : [
            `${t.detailPage.pharmaGroup}: ${medicine.pharmaGroup[language]}`,
            `${t.detailPage.dosageForm}: ${medicine.dosageForm[language]}`,
            ...medicine.indications[language],
          ],
      aiSummary: explanation(medicine, topic, language),
    },
  };
}
