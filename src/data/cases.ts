// Cases. `cover` e `gallery` apontam para arquivos em /public/assets/cases/<slug>/.
// Enquanto forem null, o layout reserva o espaço com um placeholder identificado.
export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  year: string;
  services: string[];
  summary: string;
  description: string[];
  cover: string | null;
  gallery: (string | null)[];
  placeholder?: boolean; // remova quando o case for real
}

const seed: [string, string, string, string[]][] = [
  ['case-01', 'Nome do cliente 01', 'Branding', ['Branding', 'Identidade Visual']],
  ['case-02', 'Nome do cliente 02', 'Identidade Visual', ['Identidade Visual', 'Papelaria']],
  ['case-03', 'Nome do cliente 03', 'Naming & Branding', ['Naming', 'Branding']],
  ['case-04', 'Nome do cliente 04', 'Estratégia de Marca', ['Estratégia de Marca', 'Manual de Marca']],
  ['case-05', 'Nome do cliente 05', 'Identidade Visual', ['Identidade Visual', 'Aplicações']],
];

export const cases: CaseStudy[] = seed.map(([slug, title, category, services]) => ({
  slug,
  title,
  category,
  year: '2025',
  services,
  summary: 'Resumo do projeto: desafio, ideia central e resultado em uma frase.',
  description: [
    'Substitua este texto pela apresentação do projeto: quem é o cliente, qual era o desafio e como a marca foi construída.',
    'Descreva a estratégia, o conceito do logotipo e as aplicações entregues.',
  ],
  cover: null,
  gallery: [null, null, null, null],
  placeholder: true,
}));
