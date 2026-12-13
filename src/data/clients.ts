// Clientes reais (logos em /public/assets/clients/). Vazio = a faixa não é renderizada.
import { DEMO } from './site';
export interface Client { name: string; logo: string | null }
const real: Client[] = [];
// Logos fictícios (os mesmos das marcas de exemplo), repetidos só para preencher a faixa.
const B = import.meta.env.BASE_URL;
const demo: Client[] = [...['Aurora', 'Norte', 'Vela', 'Brasa', 'Lume'], ...['Aurora', 'Norte', 'Vela', 'Brasa', 'Lume']]
  .map((name) => ({ name, logo: `${B}assets/clients/${name.toLowerCase()}.svg` }));
export const clients: Client[] = real.length ? real : DEMO ? demo : [];
export const clientsLabel = 'Marcas que já têm casa na Logo House';
