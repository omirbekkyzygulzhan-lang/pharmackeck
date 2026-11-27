import type { Language } from '../types/medicine';

export interface TranslationSchema {
  meta: {
    homeTitle: string;
    searchTitle: string;
    compareTitle: string;
    assistantTitle: string;
    aboutTitle: string;
  };
  nav: {
    home: string;
    search: string;
    compare: string;
    assistant: string;
    about: string;
    login: string;
    menu: string;
    closeMenu: string;
  };
  badges: {
    verifiedSourcesAi: string;
    verifiedInfo: string;
    aiExplanation: string;
    demoData: string;
    otc: string;
    rx: string;
    bilingualPill: string;
  };
  hero: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    popularLabel: string;
    metrics: {
      sourcesCount: string;
      sourcesLabel: string;
      languagesCount: string;
      languagesLabel: string;
      diagnosesCount: string;
      diagnosesLabel: string;
    };
    previewSectionLabel: string;
  };
  spotlight: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    rules: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    openLink: string;
    items: {
      title: string;
      description: string;
      href: string;
      tone: 'primary' | 'verified' | 'warning';
    }[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  disclaimer: {
    title: string;
    fullBody: string;
    compactBody: string;
    emergency: string;
  };
  demoNotice: {
    title: string;
    body: string;
  };
  searchPage: {
    title: string;
    subtitle: string;
    allMedicinesHeading: string;
    resultsHeadingPrefix: string;
    foundCount: (count: number) => string;
    detailsButton: string;
    compareTooltip: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilter: string;
    suggestionsHeading: string;
  };
  detailPage: {
    backToSearch: string;
    compareButton: string;
    askAiButton: string;
    pharmaGroup: string;
    dosageForm: string;
    inn: string;
    tradeNames: string;
    perDoseNote: string;
    aiFooter: string;
    sourcesTitle: string;
    lastChecked: string;
    sections: {
      activeIngredients: string;
      indications: string;
      contraindications: string;
      sideEffects: string;
      storage: string;
    };
  };
  comparePage: {
    title: string;
    subtitle: string;
    firstMedicine: string;
    secondMedicine: string;
    selectPlaceholder: string;
    swapAriaLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    sameMedicineNotice: string;
    infoBanner: string;
    detailsLink: string;
  };
  assistantPage: {
    title: string;
    subtitle: string;
    clearButton: string;
    greeting: string;
    examplesLabel: string;
    suggestedPrompts: string[];
    inputPlaceholder: string;
    sendButton: string;
    loadingMessage: string;
    errorMessage: string;
    verifiedUpper: string;
    aiUpper: string;
    aiFooter: string;
    sourcesTitle: string;
    openMedicineCard: string;
    rulesTitle: string;
    rules: string[];
    verifiedLegendDesc: string;
    aiLegendDesc: string;
    geminiSubtitle: string;
    geminiAiUpper: string;
    geminiAiFooter: string;
    geminiLegendDesc: string;
    geminiPrivacyNote: string;
    safetyTitle: string;
    safetyRefusal: string;
    notFoundMessage: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sourcesHeading: string;
    sourcesIntro: string;
    sourcesList: {
      id: number;
      name: string;
      org: string;
      description: string;
      url: string;
    }[];
    principlesHeading: string;
    principlesList: {
      title: string;
      description: string;
    }[];
    contactHeading: string;
    contactDescription: string;
    demoNote: string;
  };
  loginModal: {
    title: string;
    description: string;
    demoTag: string;
    close: string;
  };
  footer: {
    tagline: string;
    serviceTitle: string;
    infoTitle: string;
    contactsTitle: string;
    infoLinks: {
      about: string;
      sources: string;
      terms: string;
      privacy: string;
    };
    address: string;
    copyright: string;
  };
  notFound: {
    title: string;
    subtitle: string;
    backHome: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  kz: {
    meta: {
      homeTitle: 'PharmaCheck — Дәрілер туралы сенімді ақпарат бір жерде',
      searchTitle: 'Дәрі іздеу — PharmaCheck',
      compareTitle: 'Нұсқаулықтарды салыстыру — PharmaCheck',
      assistantTitle: 'AI-көмекші — PharmaCheck',
      aboutTitle: 'Біз туралы және дереккөздер — PharmaCheck',
    },
    nav: {
      home: 'Басты бет',
      search: 'Дәрі іздеу',
      compare: 'Салыстыру',
      assistant: 'AI-көмекші',
      about: 'Біз туралы',
      login: 'Кіру',
      menu: 'Мәзір',
      closeMenu: 'Мәзірді жабу',
    },
    badges: {
      verifiedSourcesAi: 'Демо-деректер + AI түсіндірмесі',
      verifiedInfo: 'Демо-деректер',
      aiExplanation: 'Демо түсіндірме',
      demoData: 'Демо-деректер',
      otc: 'Рецептсіз',
      rx: 'Рецептпен',
      bilingualPill: 'Қазақша · Русский',
    },
    hero: {
      title: 'Дәрілер туралы сенімді ақпарат бір жерде',
      subtitle:
        'Дәрінің құрамын, қолданылуын, қарсы көрсетілімдерін және жанама әсерлерін ресми дереккөздер негізінде түсінікті тілде біліңіз.',
      searchPlaceholder: 'Дәрі атауын енгізіңіз, мысалы: Парацетамол',
      searchButton: 'Іздеу',
      popularLabel: 'Жиі іздейтіндер:',
      metrics: {
        sourcesCount: '3',
        sourcesLabel: 'ресми дереккөз',
        languagesCount: '2',
        languagesLabel: 'тіл: қазақша және орысша',
        diagnosesCount: '0',
        diagnosesLabel: 'диагноз бен тағайындау жоқ',
      },
      previewSectionLabel: 'Демо-деректер · Қолданылуы',
    },
    spotlight: {
      eyebrow: 'AI-көмекші',
      title: 'Күрделі нұсқаулықты қарапайым тілге аударады',
      description:
        'PharmaCheck AI-көмекшісі ресми нұсқаулықтағы медициналық терминдерді түсінікті етіп түсіндіреді. Ол тек тексерілген дереккөздерге сүйенеді, әр жауапта дереккөзді көрсетеді және тексерілген ақпаратты AI түсіндірмесінен анық ажыратады.',
      cta: 'Көмекшіге сұрақ қою',
      rules: [
        'Диагноз қоймайды',
        'Дәрі тағайындамайды',
        'Дозаны өзгертуге кеңес бермейді',
        'Дереккөздерді көрсетеді',
      ],
    },
    features: {
      eyebrow: 'Мүмкіндіктер',
      title: 'Дәрі туралы білуге қажеттінің бәрі',
      openLink: 'Ашу',
      items: [
        {
          title: 'Дәрі туралы ақпарат',
          description: 'Фармакологиялық топ, шығарылу түрі және рецептпен берілуі.',
          href: '/medicines/paracetamol',
          tone: 'primary',
        },
        {
          title: 'Құрамы мен әсер етуші заттар',
          description: 'Әсер етуші заттар және олардың құрамдағы мөлшері.',
          href: '/medicines/ibuprofen#activeIngredients',
          tone: 'verified',
        },
        {
          title: 'Жанама әсерлер мен қарсы көрсетілімдер',
          description: 'Кімге болмайды және қандай реакциялар болуы мүмкін.',
          href: '/medicines/amoxicillin#contraindications',
          tone: 'warning',
        },
        {
          title: 'Нұсқаулықтарды салыстыру',
          description: 'Екі дәрінің ресми ақпаратын қатар қойып салыстырыңыз.',
          href: '/compare?a=paracetamol&b=ibuprofen',
          tone: 'verified',
        },
        {
          title: 'AI-көмекші',
          description: 'Сұрағыңызға тексерілген деректер негізінде түсінікті жауап.',
          href: '/assistant',
          tone: 'primary',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Қалай жұмыс істейді',
      title: 'Үш қарапайым қадам',
      steps: [
        {
          number: '01',
          title: 'Дәріні табыңыз',
          description: 'Атауын немесе әсер етуші затын іздеу жолына жазыңыз.',
        },
        {
          number: '02',
          title: 'Тексерілген ақпаратты оқыңыз',
          description: 'Ресми нұсқаулықтардан алынған мәліметтер реттелген карточкаларда.',
        },
        {
          number: '03',
          title: 'AI-дан түсініктеме сұраңыз',
          description: 'Көмекші күрделі терминдерді қарапайым тілмен түсіндіреді.',
        },
      ],
    },
    disclaimer: {
      title: 'Медициналық қауіпсіздік туралы ескерту',
      fullBody:
        'PharmaCheck ақпараттық мақсатта ғана жасалған. Ол дәрігердің немесе фармацевтің кеңесін алмастырмайды, диагноз қоймайды және ем тағайындамайды. Дәріні қабылдау, дозасын өзгерту немесе емді тоқтату туралы шешімді тек білікті медицина маманымен кеңесіп қабылдаңыз.',
      compactBody:
        'Ақпараттық мақсатта ғана. Кез келген шешім алдында дәрігермен немесе фармацевтпен кеңесіңіз.',
      emergency: 'Жедел жағдайда 103 нөміріне қоңырау шалыңыз.',
    },
    demoNotice: {
      title: 'Демо-деректер.',
      body: 'Бұл прототиптегі дәрі мәліметтері — үлгі ретінде берілген демо-деректер. Оларды нақты емдеу шешімдері үшін пайдаланбаңыз.',
    },
    searchPage: {
      title: 'Дәрі іздеу',
      subtitle: 'Атауы, әсер етуші заты немесе сауда атауы бойынша іздеңіз.',
      allMedicinesHeading: 'Демо-базадағы барлық дәрілер',
      resultsHeadingPrefix: 'Сұрау бойынша нәтижелер',
      foundCount: (count: number) => `${count} дәрі табылды`,
      detailsButton: 'Толығырақ',
      compareTooltip: 'Салыстыруға қосу',
      emptyTitle: 'Дәрі табылмады',
      emptyDescription: 'Сұрауды өзгертіп көріңіз немесе демо-базадағы танымал дәрілерді таңдаңыз.',
      resetFilter: 'Барлық дәрілерді көрсету',
      suggestionsHeading: 'Танымал дәрілер:',
    },
    detailPage: {
      backToSearch: 'Іздеуге оралу',
      compareButton: 'Салыстыру',
      askAiButton: 'AI-дан сұрау',
      pharmaGroup: 'Фармакологиялық топ',
      dosageForm: 'Шығарылу түрі',
      inn: 'Халықаралық атауы',
      tradeNames: 'Сауда атаулары (мысал)',
      perDoseNote: '* бір дозалау бірлігінде',
      aiFooter: 'Бұл — демо мәтін, AI API қосылмаған. Ресми нұсқаулықты алмастырмайды.',
      sourcesTitle: 'Дереккөздер',
      lastChecked: 'Соңғы тексеру:',
      sections: {
        activeIngredients: 'Әсер етуші заттар',
        indications: 'Қолданылуы',
        contraindications: 'Қарсы көрсетілімдер',
        sideEffects: 'Жанама әсерлер',
        storage: 'Сақтау шарттары',
      },
    },
    comparePage: {
      title: 'Нұсқаулықтарды салыстыру',
      subtitle: 'Екі дәріні таңдап, олардың ресми ақпаратын қатар салыстырыңыз.',
      firstMedicine: 'Бірінші дәрі',
      secondMedicine: 'Екінші дәрі',
      selectPlaceholder: 'Дәріні таңдаңыз',
      swapAriaLabel: 'Дәрілердің орнын ауыстыру',
      emptyTitle: 'Салыстыру үшін екі дәріні таңдаңыз',
      emptyDescription: 'Жоғарыдағы тізімдерден екі түрлі дәріні таңдаңыз — ақпарат бөлімдер бойынша қатар шығады.',
      sameMedicineNotice: 'Толық салыстыру үшін екі түрлі дәріні таңдаңыз.',
      infoBanner:
        'Салыстыру тек ақпараттық мақсатта. Бір дәріні екіншісіне ауыстыру туралы тек дәрігермен кеңесіп шешіңіз.',
      detailsLink: 'Толығырақ',
    },
    assistantPage: {
      title: 'AI-көмекші',
      subtitle: 'Демо-режим: жауаптар демо-базадан құрастырылады',
      clearButton: 'Тазалау',
      greeting:
        'Сәлеметсіз бе! Мен PharmaCheck көмекшісімін. Дәрінің құрамы, қолданылуы, қарсы көрсетілімдері, жанама әсерлері немесе сақталуы туралы сұраңыз. Мен диагноз қоймаймын және дәрі тағайындамаймын.',
      examplesLabel: 'Мысалы:',
      suggestedPrompts: [
        'Парацетамолдың жанама әсерлері қандай?',
        'Ибупрофенді кімге болмайды?',
        'Омепразолды қалай сақтау керек?',
        'Метформиннің құрамында не бар?',
      ],
      inputPlaceholder: 'Дәрі туралы сұрақ қойыңыз...',
      sendButton: 'Жіберу',
      loadingMessage: 'Демо-жауап дайындалып жатыр…',
      errorMessage: 'Жауапты дайындау мүмкін болмады. Қайталап көріңіз.',
      verifiedUpper: 'ДЕМО АҚПАРАТ · РЕСМИ ДЕРЕК ЕМЕС',
      aiUpper: 'ДЕМО ТҮСІНДІРМЕСІ',
      aiFooter: 'Бұл — демо мәтін, AI API қосылмаған. Ресми нұсқаулықты алмастырмайды.',
      sourcesTitle: 'Дереккөздер',
      openMedicineCard: 'Дәрі карточкасын ашу',
      rulesTitle: 'Көмекші ережелері',
      rules: [
        'Диагноз қоймайды',
        'Дәрі тағайындамайды',
        'Дозаны өзгертуге кеңес бермейді',
        'Дереккөздерді көрсетеді',
      ],
      verifiedLegendDesc: 'Бұл прототиптегі дәрі туралы ақпарат демонстрациялық сипатта және ресми нұсқаулықты алмастырмайды.',
      aiLegendDesc: 'Бұл прототипте AI API қосылмаған; түсіндірме демонстрациялық мәтінмен беріледі.',
      geminiSubtitle: 'Gemini серверлік режимі · тек демонстрациялық дәрі деректері',
      geminiAiUpper: 'GEMINI ТҮСІНДІРМЕСІ · ДЕМО ДЕРЕКТЕР',
      geminiAiFooter: 'Gemini тек көрсетілген демо деректерді түсіндіреді. Бұл медициналық кеңес емес.',
      geminiLegendDesc: 'Сұрақ Gemini API-ге сервер арқылы жіберіледі. Жеке немесе денсаулыққа қатысты мәліметтерді енгізбеңіз.',
      geminiPrivacyNote: 'Gemini режимінде сұрағыңыз Gemini API-ге жіберіледі. Жеке немесе денсаулық мәліметтерін енгізбеңіз.',
      safetyTitle: 'Қауіпсіздік ережесі',
      safetyRefusal:
        'Кешіріңіз, мен диагноз қоя алмаймын, дәрі таңдамаймын немесе дәріні қолдану мен мөлшері туралы жеке кеңес бере алмаймын. Дәрігермен немесе фармацевтпен кеңесіңіз. Егер жағдай шұғыл болса, жергілікті жедел жәрдем қызметіне хабарласыңыз.',
      notFoundMessage:
        'Бұл демо-прототипте мен тек демо-базадағы дәрілер бойынша жауап бере аламын: Парацетамол, Ибупрофен, Амоксициллин, Лоратадин, Омепразол және Метформин. Дәрі атауын және қызықтыратын бөлімді (құрамы, қолданылуы, қарсы көрсетілімдері, жанама әсерлері немесе сақталуы) көрсетіңіз.',
    },
    aboutPage: {
      eyebrow: 'Платформа туралы',
      title: 'PharmaCheck — дәрілер туралы ашық әрі түсінікті анықтамалық',
      subtitle:
        'Біз ресми медициналық нұсқаулықтардағы ақпаратты жинап, оны тексерілген деректер мен қарапайым AI түсіндірмесіне бөліп көрсетеміз.',
      sourcesHeading: 'Ресми дереккөздер',
      sourcesIntro:
        'Әрбір дәрі карточкасында және AI-көмекші жауаптарында ақпараттың бастапқы дереккөздері көрсетіледі:',
      sourcesList: [
        {
          id: 1,
          name: 'Дәрілік заттардың мемлекеттік тізілімі',
          org: 'ҚР ДСМ ДЗМБСҰО / НЦЭЛС МЗ РК',
          description: 'Қазақстан Республикасында тіркелген дәрілік заттар мен ресми нұсқаулықтардың ұлттық тізілімі.',
          url: 'https://www.ndda.kz',
        },
        {
          id: 2,
          name: 'MedlinePlus Drug Information',
          org: 'U.S. National Library of Medicine',
          description: 'Пациенттерге арналған халықаралық медициналық анықтамалық және дәрілер жөніндегі нұсқаулықтар.',
          url: 'https://medlineplus.gov/druginformation.html',
        },
        {
          id: 3,
          name: 'ДДҰ өмірлік маңызды дәрілер тізімі',
          org: 'World Health Organization (WHO)',
          description: 'Дүниежүзілік денсаулық сақтау ұйымының негізгі дәрілік заттар тізімі және халықаралық стандарттары.',
          url: 'https://list.essentialmeds.org',
        },
      ],
      principlesHeading: 'Қағидаттар мен пайдалану шарттары',
      principlesList: [
        {
          title: 'Деректердің ашықтығы',
          description: 'Ресми нұсқаулықтан алынған фактілер мен AI түсіндірмесі әрдайым бөлек белгіленеді.',
        },
        {
          title: 'Диагноз және ем жоқ',
          description: 'Сервис медициналық кеңес бермейді, ауруды анықтамайды және дәрі тағайындамайды.',
        },
        {
          title: 'Құпиялылық',
          description: 'Прототип клиенттік режимде жұмыс істейді және жеке медициналық деректерді жинамайды.',
        },
      ],
      contactHeading: 'Байланыс және кері байланыс',
      contactDescription: 'Демо-прототип немесе дереккөздер бойынша сұрақтарыңыз болса, бізге хабарласыңыз.',
      demoNote: 'Бұл сайт оқу және демонстрациялық мақсатта жасалған интерактивті фронтенд-прототип болып табылады.',
    },
    loginModal: {
      title: 'Демо-аккаунтқа кіру',
      description:
        'Бұл — PharmaCheck фронтенд-прототипі. Дәрілерді іздеу, салыстыру және AI-көмекшіні пайдалану үшін тіркелу қажет емес.',
      demoTag: 'Демо-режим',
      close: 'Түсінікті',
    },
    footer: {
      tagline: 'Дәрілер туралы сенімді ақпаратты AI көмегімен түсінікті ететін платформа.',
      serviceTitle: 'Сервис',
      infoTitle: 'Ақпарат',
      contactsTitle: 'Байланыс',
      infoLinks: {
        about: 'Біз туралы',
        sources: 'Дереккөздер',
        terms: 'Пайдалану шарттары',
        privacy: 'Құпиялылық',
      },
      address: 'Алматы, Қазақстан',
      copyright: '© 2026 PharmaCheck. Барлық құқықтар қорғалған.',
    },
    notFound: {
      title: 'Бет табылмады · Страница не найдена',
      subtitle: 'Сіз іздеген бет жоқ. · Страница, которую вы ищете, не существует.',
      backHome: 'Басты бет · Главная',
    },
  },
  ru: {
    meta: {
      homeTitle: 'PharmaCheck — Достоверная информация о лекарствах в одном месте',
      searchTitle: 'Поиск лекарств — PharmaCheck',
      compareTitle: 'Сравнение инструкций — PharmaCheck',
      assistantTitle: 'AI-ассистент — PharmaCheck',
      aboutTitle: 'О нас и источники — PharmaCheck',
    },
    nav: {
      home: 'Главная',
      search: 'Поиск лекарств',
      compare: 'Сравнение',
      assistant: 'AI-ассистент',
      about: 'О нас',
      login: 'Войти',
      menu: 'Меню',
      closeMenu: 'Закрыть меню',
    },
    badges: {
      verifiedSourcesAi: 'Демо-данные + объяснение AI',
      verifiedInfo: 'Демо-данные',
      aiExplanation: 'Демо-пояснение',
      demoData: 'Демо-данные',
      otc: 'Без рецепта',
      rx: 'По рецепту',
      bilingualPill: 'Қазақша · Русский',
    },
    hero: {
      title: 'Достоверная информация о лекарствах в одном месте',
      subtitle:
        'Узнайте состав, показания, противопоказания и побочные эффекты лекарства простым языком — на основе официальных источников.',
      searchPlaceholder: 'Введите название лекарства, например: Парацетамол',
      searchButton: 'Найти',
      popularLabel: 'Часто ищут:',
      metrics: {
        sourcesCount: '3',
        sourcesLabel: 'официальных источника',
        languagesCount: '2',
        languagesLabel: 'языка: казахский и русский',
        diagnosesCount: '0',
        diagnosesLabel: 'диагнозов и назначений',
      },
      previewSectionLabel: 'Демо-данные · Показания к применению',
    },
    spotlight: {
      eyebrow: 'AI-АССИСТЕНТ',
      title: 'Переводит сложную инструкцию на простой язык',
      description:
        'AI-ассистент PharmaCheck понятно объясняет медицинские термины из официальных инструкций. Он опирается только на проверенные источники, указывает источник в каждом ответе и чётко отделяет проверенную информацию от объяснений AI.',
      cta: 'Задать вопрос ассистенту',
      rules: [
        'Не ставит диагнозы',
        'Не назначает лекарства',
        'Не советует менять дозировку',
        'Указывает источники',
      ],
    },
    features: {
      eyebrow: 'Возможности',
      title: 'Всё, что нужно знать о лекарстве',
      openLink: 'Открыть',
      items: [
        {
          title: 'Информация о лекарстве',
          description: 'Фармакологическая группа, форма выпуска и условия отпуска.',
          href: '/medicines/paracetamol',
          tone: 'primary',
        },
        {
          title: 'Состав и действующие вещества',
          description: 'Действующие вещества и их содержание в составе.',
          href: '/medicines/ibuprofen#activeIngredients',
          tone: 'verified',
        },
        {
          title: 'Побочные эффекты и противопоказания',
          description: 'Кому нельзя и какие реакции возможны.',
          href: '/medicines/amoxicillin#contraindications',
          tone: 'warning',
        },
        {
          title: 'Сравнение инструкций',
          description: 'Сравните официальную информацию о двух лекарствах рядом.',
          href: '/compare?a=paracetamol&b=ibuprofen',
          tone: 'verified',
        },
        {
          title: 'AI-ассистент',
          description: 'Понятные ответы на основе проверенных данных.',
          href: '/assistant',
          tone: 'primary',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Как это работает',
      title: 'Три простых шага',
      steps: [
        {
          number: '01',
          title: 'Найдите лекарство',
          description: 'Введите название или действующее вещество в строку поиска.',
        },
        {
          number: '02',
          title: 'Изучите проверенные данные',
          description: 'Сведения из официальных инструкций в удобных карточках.',
        },
        {
          number: '03',
          title: 'Попросите объяснение у AI',
          description: 'Ассистент объяснит сложные термины простым языком.',
        },
      ],
    },
    disclaimer: {
      title: 'Предупреждение о медицинской безопасности',
      fullBody:
        'PharmaCheck предназначен только для информационных целей. Он не заменяет консультацию врача или фармацевта, не ставит диагнозы и не назначает лечение. Решения о приёме лекарства, изменении дозировки или прекращении лечения принимайте только после консультации с квалифицированным медицинским специалистом.',
      compactBody:
        'Только для информации. Перед любым решением проконсультируйтесь с врачом или фармацевтом.',
      emergency: 'В экстренной ситуации звоните 103.',
    },
    demoNotice: {
      title: 'Демо-данные.',
      body: 'Данные о лекарствах в этом прототипе — демонстрационные образцы. Не используйте их для реальных решений о лечении.',
    },
    searchPage: {
      title: 'Поиск лекарств',
      subtitle: 'Ищите по названию, действующему веществу или торговому названию.',
      allMedicinesHeading: 'Все лекарства в демо-базе',
      resultsHeadingPrefix: 'Результаты по запросу',
      foundCount: (count: number) => `Найдено лекарств: ${count}`,
      detailsButton: 'Подробнее',
      compareTooltip: 'Добавить к сравнению',
      emptyTitle: 'Лекарства не найдены',
      emptyDescription: 'Попробуйте изменить запрос или выберите одно из популярных лекарств из демо-базы.',
      resetFilter: 'Показать все лекарства',
      suggestionsHeading: 'Популярные запросы:',
    },
    detailPage: {
      backToSearch: 'Назад к поиску',
      compareButton: 'Сравнить',
      askAiButton: 'Спросить AI',
      pharmaGroup: 'Фармакологическая группа',
      dosageForm: 'Форма выпуска',
      inn: 'Международное название',
      tradeNames: 'Торговые названия (примеры)',
      perDoseNote: '* в одной единице дозирования',
      aiFooter: 'Это демонстрационный текст, AI API не подключён. Не заменяет официальную инструкцию.',
      sourcesTitle: 'Источники',
      lastChecked: 'Последняя проверка:',
      sections: {
        activeIngredients: 'Действующие вещества',
        indications: 'Показания к применению',
        contraindications: 'Противопоказания',
        sideEffects: 'Побочные эффекты',
        storage: 'Условия хранения',
      },
    },
    comparePage: {
      title: 'Сравнение инструкций',
      subtitle: 'Выберите два лекарства и сравните их официальную информацию рядом.',
      firstMedicine: 'Первое лекарство',
      secondMedicine: 'Второе лекарство',
      selectPlaceholder: 'Выберите лекарство',
      swapAriaLabel: 'Поменять лекарства местами',
      emptyTitle: 'Выберите два лекарства для сравнения',
      emptyDescription: 'Выберите два разных лекарства в списках выше — информация появится рядом по разделам.',
      sameMedicineNotice: 'Выберите два разных лекарства для полноценного сравнения.',
      infoBanner:
        'Сравнение — только для информации. Вопрос о замене одного лекарства другим решайте только с врачом.',
      detailsLink: 'Подробнее',
    },
    assistantPage: {
      title: 'AI-ассистент',
      subtitle: 'Демо-режим: ответы формируются из демо-базы',
      clearButton: 'Очистить',
      greeting:
        'Здравствуйте! Я ассистент PharmaCheck. Спросите о составе, показаниях, противопоказаниях, побочных эффектах или хранении лекарства. Я не ставлю диагнозы и не назначаю лекарства.',
      examplesLabel: 'Например:',
      suggestedPrompts: [
        'Какие побочные эффекты у парацетамола?',
        'Кому нельзя ибупрофен?',
        'Как хранить омепразол?',
        'Какой состав у метформина?',
      ],
      inputPlaceholder: 'Задайте вопрос о лекарстве...',
      sendButton: 'Отправить',
      loadingMessage: 'Готовим демо-ответ…',
      errorMessage: 'Не удалось подготовить ответ. Попробуйте ещё раз.',
      verifiedUpper: 'ДЕМО-ИНФОРМАЦИЯ · НЕ ОФИЦИАЛЬНЫЕ ДАННЫЕ',
      aiUpper: 'ДЕМО-ПОЯСНЕНИЕ',
      aiFooter: 'Это демонстрационный текст, AI API не подключён. Не заменяет официальную инструкцию.',
      sourcesTitle: 'Источники',
      openMedicineCard: 'Открыть карточку лекарства',
      rulesTitle: 'Правила ассистента',
      rules: [
        'Не ставит диагнозы',
        'Не назначает лекарства',
        'Не советует менять дозировку',
        'Указывает источники',
      ],
      verifiedLegendDesc: 'Информация о лекарствах в этом прототипе демонстрационная и не заменяет официальную инструкцию.',
      aiLegendDesc: 'В этом прототипе AI API не подключён; здесь показан демонстрационный текст.',
      geminiSubtitle: 'Серверный режим Gemini · используются только демонстрационные данные о лекарствах',
      geminiAiUpper: 'ПОЯСНЕНИЕ GEMINI · ДЕМО-ДАННЫЕ',
      geminiAiFooter: 'Gemini поясняет только показанные демо-данные. Это не медицинская рекомендация.',
      geminiLegendDesc: 'Вопрос отправляется в Gemini API через сервер. Не вводите личные данные или сведения о здоровье.',
      geminiPrivacyNote: 'В режиме Gemini вопрос отправляется в Gemini API. Не вводите личные данные или сведения о здоровье.',
      safetyTitle: 'Правило безопасности',
      safetyRefusal:
        'Я не могу ставить диагноз, выбирать лекарство или давать личные рекомендации по его применению и дозировке. Обратитесь к врачу или фармацевту. Если ситуация срочная, свяжитесь с местной службой экстренной помощи.',
      notFoundMessage:
        'В этом демо-прототипе я могу отвечать только по лекарствам из демо-базы: Парацетамол, Ибупрофен, Амоксициллин, Лоратадин, Омепразол и Метформин. Укажите название лекарства и интересующий раздел (состав, показания, противопоказания, побочные эффекты или хранение).',
    },
    aboutPage: {
      eyebrow: 'О платформе',
      title: 'PharmaCheck — понятный справочник на основе официальных инструкций',
      subtitle:
        'Мы собираем данные о лекарственных препаратах из авторитетных источников и чётко разделяем проверенные факты от простых объяснений AI.',
      sourcesHeading: 'Официальные источники',
      sourcesIntro:
        'На каждой карточке лекарства и в ответах AI-ассистента указываются первичные медицинские источники:',
      sourcesList: [
        {
          id: 1,
          name: 'Государственный реестр лекарственных средств',
          org: 'НЦЭЛС МЗ РК / ҚР ДСМ ДЗМБСҰО',
          description: 'Национальный реестр зарегистрированных лекарственных средств и официальных инструкций в Казахстане.',
          url: 'https://www.ndda.kz',
        },
        {
          id: 2,
          name: 'MedlinePlus Drug Information',
          org: 'U.S. National Library of Medicine',
          description: 'Международная информационная база о лекарствах для пациентов от Национальной медицинской библиотеки США.',
          url: 'https://medlineplus.gov/druginformation.html',
        },
        {
          id: 3,
          name: 'Перечень основных лекарственных средств ВОЗ',
          org: 'World Health Organization (WHO)',
          description: 'Список жизненно важных лекарственных средств и международные стандарты Всемирной организации здравоохранения.',
          url: 'https://list.essentialmeds.org',
        },
      ],
      principlesHeading: 'Принципы работы и условия использования',
      principlesList: [
        {
          title: 'Прозрачность источников',
          description: 'Факты из официальных инструкций всегда визуально отделены от пояснений, сгенерированных AI.',
        },
        {
          title: 'Никаких диагнозов и назначений',
          description: 'Платформа не заменяет врача или фармацевта, не подбирает схему лечения и не рекомендует менять дозу.',
        },
        {
          title: 'Конфиденциальность',
          description: 'Прототип работает локально в браузере и не собирает персональные медицинские данные.',
        },
      ],
      contactHeading: 'Контакты и обратная связь',
      contactDescription: 'Если у вас есть вопросы по работе прототипа или используемым источникам, свяжитесь с нами.',
      demoNote: 'Этот сайт является интерактивным фронтенд-прототипом с демонстрационной базой лекарств.',
    },
    loginModal: {
      title: 'Вход в демо-режим',
      description:
        'Это фронтенд-прототип PharmaCheck. Поиск лекарств, сравнение инструкций и AI-ассистент доступны без авторизации.',
      demoTag: 'Демо-режим',
      close: 'Понятно',
    },
    footer: {
      tagline: 'Платформа, которая делает достоверную информацию о лекарствах понятной с помощью AI.',
      serviceTitle: 'Сервис',
      infoTitle: 'Информация',
      contactsTitle: 'Контакты',
      infoLinks: {
        about: 'О нас',
        sources: 'Источники',
        terms: 'Условия использования',
        privacy: 'Конфиденциальность',
      },
      address: 'Алматы, Казахстан',
      copyright: '© 2026 PharmaCheck. Все права защищены.',
    },
    notFound: {
      title: 'Бет табылмады · Страница не найдена',
      subtitle: 'Сіз іздеген бет жоқ. · Страница, которую вы ищете, не существует.',
      backHome: 'Басты бет · Главная',
    },
  },
};
