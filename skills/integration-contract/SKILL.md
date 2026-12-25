---
name: integration-contract
description: Define e verifica o contrato de API, SDK, webhook ou callback de um serviço externo antes de integrar. Use quando o usuário pedir para conectar um provedor ou lidar com formato, assinatura, tempo limite, duplicidade ou eventos fora de ordem. Não serve para explicar uma API sem implementação.
license: MIT
---

# Contrato de integração

## Feche o contrato antes da implementação

1. Localize a integração já existente, a versão do SDK no manifesto/lockfile e a documentação oficial dessa versão. Identifique quem chama quem e como as credenciais são fornecidas, sem ler ou copiar os valores.
2. Anote uma tabela curta: **operação | entrada e unidade | saída e condição de sucesso | erro recuperável | efeito permitido**. Inclua autenticação, ambiente de teste, formato de data/moeda e versão de evento quando relevantes. Não invente campo, status ou garantia.
3. Separe a tradução do provedor da regra de negócio. Valide dados na fronteira e só então converta para o modelo do projeto. Use valores fixos e anonimizados de exemplo; não copie payload real com dados privados para fixtures.

## Trate repetição como cenário normal

- **Webhook:** valide a assinatura pelo mecanismo oficial sobre a forma de corpo que o provedor exige, antes de confiar no payload. Para efeitos que não podem repetir, use um identificador estável persistente e garanta unicidade no armazenamento. Faça a marcação e o efeito juntos em transação quando couber; para efeitos assíncronos, confirme recebimento depois de persistir de forma durável. Não prometa entrega exatamente uma vez.
- **Ordem:** se o provedor puder entregar fora de ordem, impeça regressão de estado ou consulte a fonte de verdade conforme o contrato. Distinguir ID de evento de ID do recurso evita confundir notificações diferentes sobre o mesmo objeto.
- **API de saída:** configure tempo limite. Só repita erros transitórios quando a operação for segura para repetir ou houver chave de idempotência suportada pelo provedor. Respeite o sinal de espera do serviço e limite tentativas. Não repita uma cobrança após timeout só porque não recebeu resposta.
- **Diagnóstico:** registre identificador de correlação, operação, latência e categoria do erro. Não inclua credenciais, assinatura, corpo sensível ou dados pessoais desnecessários.

## Prova mínima antes de chamar de pronto

Teste sucesso, autenticação inválida ou assinatura rejeitada, timeout, duplicidade e evento antigo quando aplicável. Valide no sandbox oficial se disponível; diferencie fixture local de chamada real. Entregue o contrato, os resultados por caso e o que depende de credencial ou autorização.

**Exemplo:** um provedor confirma o mesmo evento duas vezes. O sistema responde conforme o contrato nas duas tentativas, mas persiste apenas uma transição e agenda uma única entrega.

Fontes (exemplos de um provedor, não regras universais): [Stripe: webhooks](https://docs.stripe.com/webhooks) e [Stripe: requisições idempotentes](https://docs.stripe.com/api/idempotent_requests).
