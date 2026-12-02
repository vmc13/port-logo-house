// Destino de TESTE do formulário de orçamento — só existe no `astro dev`.
// Nunca envia nada para fora. E-mail contendo "falha" devolve 500 para testar o estado de erro.
export default function mockForm() {
  return {
    name: 'mock-form',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use('/__mock/orcamento', (req, res) => {
          let body = '';
          req.on('data', (c) => (body += c));
          req.on('end', () => {
            const fail = /falha/i.test(body);
            res.setHeader('content-type', 'application/json');
            setTimeout(() => {
              res.statusCode = fail ? 500 : 200;
              res.end(JSON.stringify({ ok: !fail }));
            }, 700);
          });
        });
      },
    },
  };
}
