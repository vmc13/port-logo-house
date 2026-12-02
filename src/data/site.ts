// Dados globais. Edite aqui; nada é buscado de fora.
const B = import.meta.env.BASE_URL;
export const site = {
  name: 'Logo House',
  tagline: 'Criando marcas autênticas',
  description:
    'Logo House Studio: branding e identidade visual estratégica para a sua empresa. Solicite seu orçamento.',
  instagram: 'https://instagram.com/logohouse.studio',
  instagramHandle: '@logohouse.studio',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  whatsapp: import.meta.env.PUBLIC_WHATSAPP || '',
  nav: [
    { label: 'Cases', href: `${B}#cases` },
    { label: 'Soluções', href: `${B}#solucoes` },
    { label: 'Sobre', href: `${B}#sobre` },
  ],
  cta: { label: 'Orçamento', href: `${B}orcamento/` },
  // Vídeo da intro (logo animado, sem áudio). Se o arquivo não existir, entra a animação CSS provisória.
  introVideo: { src: `${B}assets/video/logo-intro.mp4`, poster: `${B}assets/img/logo-intro-poster.jpg` },
  // Textura do hero. null = fundo provisório em CSS.
  heroImage: null as string | null,
  // Imagem da seção Sobre. null = placeholder.
  aboutImage: null as string | null,
};

// Dados de demonstração (clientes, depoimentos, indicadores) só aparecem com PUBLIC_DEMO_DATA=1.
export const DEMO = import.meta.env.PUBLIC_DEMO_DATA === '1';
