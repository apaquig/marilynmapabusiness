// src/data/taxes/types.ts
// Estructura común de las páginas de taxes. Los textos que terminan en `html` aceptan <strong> y enlaces.

export type Lang = 'es' | 'en';
export interface Item { t: string; d: string }
export interface QA { q: string; a: string }
export interface Table { h: string; head: string[]; rows: string[][]; note?: string }
export interface Example {
  t: string;
  who: string;
  /** amount en dólares; se dibuja una barra proporcional */
  lines: { k: string; v: number; kind?: 'in' | 'minus' | 'sub' }[];
  result: { k: string; v: string; good?: boolean };
  note: string;
}

export interface TaxServiceContent {
  title: string;
  description: string;
  name: string;
  h1: [string, string];
  intro: string;
  imageAlt: string;
  whatsapp: string;
  answer: string;
  questions: string[];
  problem: { h: string; p: string };
  what: { h: string; html: string[] };
  who: { h: string; items: string[] };
  how: { h: string; p: string; steps: Item[] };
  topics: { h: string; p: string; items: { t: string; html: string }[] };
  benefits: { h: string; items: Item[] };
  docs: { h: string; p: string; groups: { t: string; items: string[] }[] };
  errors: { h: string; items: Item[] };
  risks: { h: string; p: string; items: Item[] };
  examples: { h: string; p: string; items: Example[] };
  tables: Table[];
  myths?: { h: string; items: { m: string; r: string }[] };
  help: { h: string; p: string; items: string[] };
  faqs: QA[];
  ctaTitle: string;
  ctaText: string;
}

export interface TaxService {
  slug: string;
  icon: 'person' | 'id' | 'tools' | 'store';
  image: string;
  /** artículos del blog relacionados (también enlazan de vuelta a esta página) */
  guides: string[];
  sources: { name: string; url: string }[];
  es: TaxServiceContent;
  en: TaxServiceContent;
}
