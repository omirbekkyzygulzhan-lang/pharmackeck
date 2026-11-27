import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  User,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ChatMessage } from '../types/medicine';
import { getMedicineBySlug } from '../data/medicines';
import { isGeminiAssistantEnabled, requestAssistantReply } from '../data/assistantService';
import { AiBadge, VerifiedBadge } from '../components/common/Badges';
import { SafetyDisclaimer } from '../components/common/SafetyDisclaimer';

export const AssistantPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatError, setChatError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      role: 'assistant',
      payload: {
        kind: 'greeting',
        message: t.assistantPage.greeting,
        showSuggestions: true,
      },
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const prefilledRequestRef = useRef('');
  const requestIdRef = useRef(0);
  const prefilledMedicineSlug = searchParams.get('medicine');

  useEffect(() => {
    document.title = t.meta.assistantTitle;
  }, [t.meta.assistantTitle]);

  // Keep initial greeting localized if the user has not sent messages yet.
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'greeting') {
        return [
          {
            id: 'greeting',
            role: 'assistant',
            payload: {
              kind: 'greeting',
              message: t.assistantPage.greeting,
              showSuggestions: true,
            },
          },
        ];
      }
      return prev;
    });
  }, [t.assistantPage.greeting]);

  useEffect(() => {
    if (!prefilledMedicineSlug) return;
    if (prefilledRequestRef.current === prefilledMedicineSlug) return;
    const med = getMedicineBySlug(prefilledMedicineSlug);
    if (med) {
      const prompt =
        language === 'kz'
          ? `${med.name.kz} туралы негізгі ақпарат беріңіз`
          : `Расскажите о препарате ${med.name.ru}`;
      prefilledRequestRef.current = prefilledMedicineSlug;
      void sendMessageText(prompt);
    }
  }, [prefilledMedicineSlug, language]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessageText = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const requestId = ++requestIdRef.current;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setChatError('');
    setIsLoading(true);

    const priorAnswer = [...messages].reverse().find(
      (message) => message.role === 'assistant' && message.payload.kind === 'answer'
    );
    const contextMedicine = priorAnswer?.role === 'assistant' && priorAnswer.payload.kind === 'answer'
      ? priorAnswer.payload.medicine
      : undefined;

    try {
      const botReply = await requestAssistantReply(trimmed, language, contextMedicine);
      if (requestId === requestIdRef.current) setMessages((prev) => [...prev, botReply]);
    } catch {
      if (requestId === requestIdRef.current) setChatError(t.assistantPage.errorMessage);
    } finally {
      if (requestId === requestIdRef.current) setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessageText(input);
  };

  const handleClear = () => {
    requestIdRef.current += 1;
    setIsLoading(false);
    setChatError('');
    setMessages([
      {
        id: 'greeting',
        role: 'assistant',
        payload: {
          kind: 'greeting',
          message: t.assistantPage.greeting,
          showSuggestions: true,
        },
      },
    ]);
    setInput('');
  };

  return (
    <div className="bg-gradient-hero py-8 sm:py-10">
      <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Chat Column */}
        <section className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-elevated lg:col-span-8 min-h-[600px]">
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 border-b border-border bg-background px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-sm">
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background bg-verified" />
              </span>
              <div>
                <h1 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {t.assistantPage.title}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {isGeminiAssistantEnabled ? t.assistantPage.geminiSubtitle : t.assistantPage.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.assistantPage.clearButton}</span>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex items-start justify-end gap-2.5">
                    <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm">
                      {msg.text}
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                      <User className="h-4 w-4" />
                    </span>
                  </div>
                );
              }

              const { payload } = msg;

              if (payload.kind === 'greeting') {
                return (
                  <div key={msg.id} className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div className="space-y-3 max-w-[90%]">
                      <p className="text-sm leading-relaxed text-foreground">
                        {payload.message}
                      </p>
                      {payload.showSuggestions && (
                        <div className="space-y-2 pt-1">
                          <p className="text-xs font-semibold text-muted-foreground">
                            {t.assistantPage.examplesLabel}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {t.assistantPage.suggestedPrompts.map((prompt) => (
                              <button
                                key={prompt}
                                type="button"
                                onClick={() => sendMessageText(prompt)}
                                className="rounded-full border border-border bg-background px-3.5 py-1.5 text-left text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary-strong"
                              >
                                {prompt}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              if (payload.kind === 'safety') {
                return (
                  <div key={msg.id} className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning">
                      <ShieldAlert className="h-4 w-4" />
                    </span>
                    <div className="max-w-[90%] rounded-2xl border border-warning/30 bg-warning-soft p-4 text-sm text-warning-foreground">
                      <p className="font-bold">{payload.title}</p>
                      <p className="mt-1.5 leading-relaxed">{payload.message}</p>
                    </div>
                  </div>
                );
              }

              if (payload.kind === 'notFound') {
                return (
                  <div key={msg.id} className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div className="max-w-[90%] rounded-2xl border border-border bg-muted/60 p-4 text-sm leading-relaxed text-foreground">
                      {payload.message}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div className="flex-1 space-y-3 max-w-[92%]">
                    {/* 1. Verified Information Card */}
                    <div className="rounded-2xl border border-verified/25 bg-verified-soft p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-verified-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
                        <span>{t.assistantPage.verifiedUpper}</span>
                      </p>
                      <p className="mt-2 text-sm font-bold text-foreground">
                        {payload.sectionTitle[language]}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {payload.facts.map((fact) => (
                          <li
                            key={fact}
                            className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-verified" />
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 2. AI Explanation Card */}
                    <div className="rounded-2xl border border-ai/25 bg-ai-soft p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-ai-foreground">
                        <Sparkles className="h-3.5 w-3.5 text-ai" />
                        <span>{isGeminiAssistantEnabled ? t.assistantPage.geminiAiUpper : t.assistantPage.aiUpper}</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                        {payload.aiSummary}
                      </p>
                      <p className="mt-2 text-xs font-medium text-ai-foreground/80">
                        {isGeminiAssistantEnabled ? t.assistantPage.geminiAiFooter : t.assistantPage.aiFooter}
                      </p>
                    </div>

                    {/* 3. Sources Card */}
                    <div className="rounded-2xl border border-border bg-muted/40 p-4">
                      <p className="text-xs font-bold text-foreground">
                        {t.assistantPage.sourcesTitle}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                        {payload.medicine.sources.map((src) => (
                          <li key={src.id}>
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                            >
                              <span>
                                [{src.id}] {src.title[language]} — {src.organization}
                              </span>
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 pt-2 border-t border-border/70">
                        <Link
                          to={`/medicines/${payload.medicine.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-strong"
                        >
                          <span>{t.assistantPage.openMedicineCard}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex items-center gap-3 text-sm text-muted-foreground" role="status" aria-live="polite">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl border border-border bg-muted/60 px-4 py-3">
                  <LoaderCircle className="h-4 w-4 animate-spin text-primary" />
                  {t.assistantPage.loadingMessage}
                </span>
              </div>
            )}
            {chatError && (
              <p className="rounded-xl border border-destructive/25 bg-destructive-soft px-4 py-3 text-sm text-destructive-foreground" role="alert">
                {chatError}
              </p>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <div className="border-t border-border bg-background p-4">
            <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder={t.assistantPage.inputPlaceholder}
                aria-label={t.assistantPage.inputPlaceholder}
                className="h-11 flex-1 rounded-2xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label={t.assistantPage.sendButton}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-sm transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-[11px] text-muted-foreground">
              {t.disclaimer.compactBody}
            </p>
            {isGeminiAssistantEnabled && (
              <p className="mt-1 text-[11px] text-muted-foreground" role="note">
                {t.assistantPage.geminiPrivacyNote}
              </p>
            )}
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <h2 className="font-display text-base font-bold text-foreground">
              {t.assistantPage.rulesTitle}
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {t.assistantPage.rules.map((rule) => (
                <li key={rule} className="flex items-center gap-2.5 text-sm text-foreground/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-verified" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-card space-y-4">
            <div>
              <VerifiedBadge />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {t.assistantPage.verifiedLegendDesc}
              </p>
            </div>
            <div className="border-t border-border/70 pt-3">
              <AiBadge label={isGeminiAssistantEnabled ? t.assistantPage.geminiAiUpper : undefined} />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {isGeminiAssistantEnabled ? t.assistantPage.geminiLegendDesc : t.assistantPage.aiLegendDesc}
              </p>
            </div>
          </div>

          <SafetyDisclaimer variant="compact" />
        </aside>
      </div>
    </div>
  );
};
