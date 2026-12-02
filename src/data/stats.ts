// Indicadores da seção Sobre. Só valores reais; vazio = bloco não é renderizado.
import { DEMO } from './site';
export interface Stat { value: number; suffix?: string; label: string }
const real: Stat[] = [];
const demo: Stat[] = [
  { value: 160, suffix: '+', label: 'Indicador demo A' },
  { value: 12, label: 'Indicador demo B' },
  { value: 98, suffix: '%', label: 'Indicador demo C' },
];
export const stats: Stat[] = real.length ? real : DEMO ? demo : [];
export const about = {
  title: 'A casa por trás das marcas',
  paragraphs: [
    'A Logo House é um estúdio de branding e identidade visual dedicado a criar marcas autênticas.',
    'Trabalhamos com estratégia antes de estética: entendemos o negócio, o público e o propósito para desenhar uma identidade que sustenta o crescimento da empresa.',
    'Texto provisório: substitua pela história real do estúdio e de quem o lidera.',
  ],
};
