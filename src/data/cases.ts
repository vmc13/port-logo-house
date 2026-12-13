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

// EXEMPLOS PROVISÓRIOS: marcas fictícias e mockups gerados, só para visualizar o layout.
// Troque pelos cases reais (textos e imagens em /public/assets/cases/<slug>/) antes de publicar.
const B = import.meta.env.BASE_URL;
const img = (slug: string, f: string) => `${B}assets/cases/${slug}/${f}.svg`;
const make = (slug: string, title: string, category: string, services: string[], summary: string, description: string[]): CaseStudy => ({
  slug, title, category, year: '2025', services, summary, description,
  cover: img(slug, 'capa'),
  gallery: ['galeria-1', 'galeria-2', 'galeria-3'].map((f) => img(slug, f)),
  placeholder: true,
});

export const cases: CaseStudy[] = [
  make('aurora-cafe', 'Aurora Café', 'Rebranding', ['Rebranding', 'Identidade Visual', 'Embalagens'],
    'Rebranding de uma cafeteria de bairro que queria competir com as grandes redes sem perder o jeito de casa.',
    [
      'A Aurora tinha clientes fiéis, mas uma marca feita às pressas na abertura: logo ilegível no copo, cores que mudavam a cada impressão e nada que justificasse o preço de um café especial.',
      'Redesenhamos a marca a partir do que já funcionava, o acolhimento, e criamos um sistema visual quente e consistente: novo logotipo, paleta terrosa, tipografia e aplicações em copos, sacolas e fachada.',
    ]),
  make('norte-advocacia', 'Norte Advocacia', 'Identidade Visual', ['Identidade Visual', 'Papelaria', 'Manual de Marca'],
    'Identidade visual para um escritório de advocacia empresarial que precisava transmitir solidez desde o primeiro contato.',
    [
      'O escritório crescia, mas a marca não acompanhava: parecia genérica e não refletia o nível dos clientes atendidos.',
      'Criamos um logotipo com símbolo de direção, paleta azul e dourado e uma papelaria completa, com manual de marca para manter tudo alinhado em propostas, site e redes.',
    ]),
  make('vela-pilates', 'Vela Pilates', 'Branding', ['Estratégia de Marca', 'Naming', 'Identidade Visual'],
    'Branding completo, do nome à identidade, para um estúdio de pilates que nasceu com posicionamento premium.',
    [
      'O desafio era abrir um estúdio novo em um bairro com várias opções e já ser percebido como a escolha premium.',
      'Definimos posicionamento, nome e uma identidade leve e serena, com símbolo de vela e tons de verde, aplicada em fachada, uniformes e redes sociais.',
    ]),
  make('brasa-burger', 'Brasa Burger', 'Rebranding', ['Rebranding', 'Identidade Visual', 'Sinalização'],
    'Rebranding de uma hamburgueria que vendia bem no delivery, mas se perdia entre dezenas de concorrentes no app.',
    [
      'No aplicativo de delivery a marca era só mais uma: o logo antigo não era reconhecido em tamanho pequeno e não comunicava a parrilla, o diferencial da casa.',
      'Criamos uma identidade forte e direta, com símbolo de chama legível em qualquer tamanho, laranja como cor proprietária e aplicações em embalagens, sacolas e fachada.',
    ]),
  make('lume-otica', 'Lume Ótica', 'Criação de Logotipo', ['Criação de Logotipo', 'Identidade Visual'],
    'Criação de logotipo e identidade para uma ótica jovem que queria fugir do visual clínico do setor.',
    [
      'A Lume queria vender óculos como acessório de estilo, não como item de farmácia.',
      'Desenhamos um logotipo com símbolo de lente, cor violeta e uma linguagem visual moderna para loja, etiquetas e Instagram.',
    ]),
];
