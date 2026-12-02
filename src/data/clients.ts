// Clientes reais (logos em /public/assets/clients/). Vazio = a faixa não é renderizada.
import { DEMO } from './site';
export interface Client { name: string; logo: string | null }
const real: Client[] = [];
const demo: Client[] = Array.from({ length: 7 }, (_, i) => ({ name: `Cliente demo ${i + 1}`, logo: null }));
export const clients: Client[] = real.length ? real : DEMO ? demo : [];
export const clientsLabel = 'Marcas que já têm casa na Logo House';
