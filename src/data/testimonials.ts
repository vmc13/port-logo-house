// Depoimentos reais autorizados. Vazio = a seção não é renderizada.
import { DEMO } from './site';
export interface Testimonial { quote: string; author: string; role: string }
const real: Testimonial[] = [];
const demo: Testimonial[] = Array.from({ length: 6 }, (_, i) => ({
  quote: 'Depoimento de demonstração. Substitua pelo texto real autorizado pelo cliente.',
  author: `Pessoa demo ${i + 1}`,
  role: 'Empresa demo',
}));
export const testimonials: Testimonial[] = real.length ? real : DEMO ? demo : [];
export const testimonialsHead = {
  title: 'Toda marca merece uma casa bem construída.',
  text: 'Quem passou pela Logo House conta como foi transformar uma ideia em identidade.',
};
