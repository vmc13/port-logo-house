// Dados globais. Edite aqui; nada é buscado de fora.
const B = import.meta.env.BASE_URL;
export const site = {
  name: 'Logo House',
  tagline: 'Estúdio de Branding, Rebranding e Criação de Logo',
  description:
    'Estúdio de branding especializado em rebranding, criação de logotipo e identidade visual para empresas que querem ser lembradas e valorizadas. Peça seu orçamento sem compromisso.',
  instagram: 'https://instagram.com/logohouse.studio',
  instagramHandle: '@logohouse.studio',
  email: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  whatsapp: import.meta.env.PUBLIC_WHATSAPP || '',
  nav: [
    { label: 'Cases', href: `${B}#cases` },
    { label: 'Sobre', href: `${B}#sobre` },
  ],
  // Orçamento vai direto pro WhatsApp; sem número configurado, cai na página de orçamento.
  cta: {
    label: 'Orçamento',
    href: import.meta.env.PUBLIC_WHATSAPP ? `https://wa.me/${import.meta.env.PUBLIC_WHATSAPP}` : `${B}orcamento/`,
  },
  // Vídeo da intro (logo animado, sem áudio). Se o arquivo não existir, entra a animação CSS provisória.
  introVideo: { src: `${B}assets/video/logo-intro.mp4`, poster: `${B}assets/img/logo-intro-poster.jpg` },
  // Vídeo do hero no mobile (tela cheia, sem áudio). null = wordmark no lugar.
  heroVideo: null as string | null,
  // Imagem da seção Sobre. null = placeholder.
  aboutImage: `${B}assets/img/sobre.svg` as string | null, // PROVISÓRIO: troque pela foto real
};

// Dados de demonstração (clientes, depoimentos, indicadores) só aparecem com PUBLIC_DEMO_DATA=1.
export const DEMO = import.meta.env.PUBLIC_DEMO_DATA === '1';
