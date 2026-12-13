// Serviços do acordeão. `media` troca o painel ao abrir o item; null = placeholder do serviço.
export interface Service {
  id: string;
  title: string;
  text: string;
  media: { type: 'image' | 'video'; src: string; poster?: string; alt?: string } | null;
}

export const services: Service[] = [
  { id: 'rebranding', title: 'Rebranding', text: 'Reposicionamento e redesenho de uma marca que ficou para trás do negócio.', media: null },
  { id: 'logotipo', title: 'Criação de Logotipo', text: 'Logo profissional, legível em qualquer tamanho e com arquivos para todos os usos.', media: null },
  { id: 'branding', title: 'Branding', text: 'Construção completa da marca: posicionamento, essência, identidade e aplicação.', media: null },
  { id: 'identidade-visual', title: 'Identidade Visual', text: 'Logotipo, paleta, tipografia e sistema visual consistente em todos os pontos de contato.', media: null },
  { id: 'estrategia', title: 'Estratégia de Marca', text: 'Pesquisa, público, diferenciais e direcionamento para a marca ocupar o seu espaço.', media: null },
  { id: 'naming', title: 'Naming', text: 'Criação e validação de nomes com sonoridade, significado e disponibilidade.', media: null },
  { id: 'papelaria', title: 'Papelaria e Aplicações', text: 'Cartões, embalagens, sinalização, uniformes e peças que dão corpo à identidade.', media: null },
  { id: 'manual', title: 'Manual de Marca', text: 'Guia de uso do logotipo, cores, tipografia e regras para a marca crescer sem se perder.', media: null },
  { id: 'motion', title: 'Motion Design', text: 'Logo animado e movimento de marca para vídeo e redes sociais.', media: null },
];
