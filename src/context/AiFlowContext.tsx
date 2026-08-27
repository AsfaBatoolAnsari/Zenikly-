import { createContext, useContext, useState, type ReactNode } from 'react';
import type { StyleAnswers, StylePick } from '../types/ai';

export type Question = {
  key: keyof StyleAnswers;
  title: string;
  sub: string;
  multi: boolean;
  options: string[];
};

export const questions: Question[] = [
  { key: 'gender', title: 'Who are you shopping for?', sub: "We'll tailor fits, cuts and silhouettes to match.", multi: false, options: ['Women', 'Men', 'Unisex'] },
  { key: 'category', title: 'What are you shopping for today?', sub: 'Pick a starting point for your edit.', multi: false, options: ['Bag', 'Dress', 'Shoes', 'Blazer', 'Jewelry', 'Full Look', 'Gift'] },
  { key: 'occasion', title: "What's the occasion?", sub: 'Where will you be wearing this?', multi: false, options: ['Daily Wear', 'Office', 'Dinner', 'Travel', 'Wedding', 'Date Night'] },
  { key: 'budget', title: "What's your budget?", sub: "We'll keep every pick within range.", multi: false, options: ['Under $100', '$100–$250', '$250–$500', 'Premium'] },
  { key: 'style', title: 'What style do you prefer?', sub: 'Your aesthetic guides the curation.', multi: false, options: ['Minimal', 'Elegant', 'Classic', 'Trendy', 'Luxe'] },
  { key: 'colors', title: 'Choose your preferred colors', sub: 'Select all that apply.', multi: true, options: ['Black', 'White', 'Beige', 'Brown', 'Neutral', 'Metallic'] },
];

const emptyAnswers: StyleAnswers = { gender: '', category: '', occasion: '', budget: '', style: '', colors: [] };

type AiFlowValue = {
  step: number;
  answers: StyleAnswers;
  picks: StylePick[];
  source: 'ai' | 'fallback' | null;
  loading: boolean;
  error: string | null;
  selectOption: (q: Question, value: string) => void;
  next: () => void;
  back: () => void;
  generate: () => Promise<void>;
  reset: () => void;
};

const AiFlowContext = createContext<AiFlowValue | null>(null);

export function AiFlowProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<StyleAnswers>(emptyAnswers);
  const [picks, setPicks] = useState<StylePick[]>([]);
  const [source, setSource] = useState<'ai' | 'fallback' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectOption = (q: Question, value: string) => {
    setAnswers((prev) => {
      if (q.multi) {
        const cur = prev.colors;
        const next = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
        return { ...prev, [q.key]: next };
      }
      return { ...prev, [q.key]: value };
    });
  };

  const next = () => setStep((s) => Math.min(s + 1, questions.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const generate = async () => {
    setLoading(true);
    setError(null);
    const start = Date.now();
    try {
      const res = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      const elapsed = Date.now() - start;
      const minDelay = 2200;
      if (elapsed < minDelay) await new Promise((r) => setTimeout(r, minDelay - elapsed));
      setPicks(data.picks);
      setSource(data.source);
    } catch {
      setError('Could not reach the AI stylist. Showing curated picks instead.');
      setPicks([]);
      setSource(null);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers(emptyAnswers);
    setPicks([]);
    setSource(null);
    setError(null);
  };

  return (
    <AiFlowContext.Provider value={{ step, answers, picks, source, loading, error, selectOption, next, back, generate, reset }}>
      {children}
    </AiFlowContext.Provider>
  );
}

export function useAiFlow() {
  const ctx = useContext(AiFlowContext);
  if (!ctx) throw new Error('useAiFlow must be used within AiFlowProvider');
  return ctx;
}
