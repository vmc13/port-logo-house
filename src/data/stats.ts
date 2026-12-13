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
  title: 'Sobre a Logo House',
  rows: [
    { label: 'Quem somos', text: 'Um estúdio de branding focado em uma coisa: fazer a sua marca parecer tão boa quanto o seu negócio realmente é. Unimos estratégia e design para criar marcas que o cliente reconhece, confia e escolhe.' },
    { label: 'O que fazemos', text: 'Rebranding, criação de logotipo, identidade visual completa, naming, manual de marca, papelaria, embalagens e sinalização.' },
    { label: 'Para quem', text: 'Empresas que cresceram e sentem que a marca ficou para trás, e negócios novos que querem começar já com cara de líderes do mercado.' },
    { label: 'Como trabalhamos', text: 'Diagnóstico do negócio, estratégia de posicionamento, criação e entrega com todos os arquivos e um guia de uso. Você acompanha cada etapa.' },
  ],
};
