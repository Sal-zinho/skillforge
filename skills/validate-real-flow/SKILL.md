---
name: validate-real-flow
description: Valida uma entrega pela interface ou pelo ponto de entrada que a pessoa realmente usa. Use para provar que uma jornada web, mobile ou CLI funciona de ponta a ponta, que o efeito persistiu ou que uma revisão visual está pronta. Não se destina a escrever testes unitários isolados.
license: MIT
---

# Validar o fluxo real

## Antes de rodar

- Identifique a versão, a rota ou comando, a conta e o ambiente certos. Prefira local, preview ou sandbox com dados fictícios. Não crie pedidos reais, não envie mensagens e não use contas de terceiros apenas para testar.
- Escreva um aceite que possa falhar: “Ao salvar um novo endereço e recarregar, o mesmo endereço segue visível para a mesma conta.” Defina um caso de falha que também precise funcionar.
- Escolha o menor risco de regressão ao redor do fluxo: acesso, persistência, duplicação ou saída alternativa. Teste ao menos o que a mudança afeta.

## Execute pela entrada certa

1. **Reproduza como a pessoa usa.** Abra o navegador ou simulador disponível, use teclado/toque ou rode o CLI com entrada realista. Em web, teste o controle pelo texto, papel ou rótulo que o identifica. Não substitua essa etapa por editar estado, chamar o handler direto ou olhar o status do build.
2. **Confirme resultado e efeito.** Observe a confirmação visível; se houve escrita, reabra ou recarregue por uma rota independente. Em ambiente isolado, confira que há um único registro/efeito quando o usuário repete uma ação que deveria ser idempotente.
3. **Teste uma falha relevante.** Use, conforme o caso, campo inválido, rede simulada ou conta sem acesso. Confira mensagem acionável e que os dados não somem. Em UI, verifique foco visível, uso por teclado e se o controle fica acessível na largura de tela solicitada.
4. **Separe as evidências.** Viewport estreita não é aparelho real. Resposta simulada não comprova integração. Uma captura prova o estado visível, não que o botão funcionou. Se não houver acesso, rode a camada disponível e diga exatamente o que faltou.

## Saída curta

Para cada cenário: **ambiente/versão | ação | esperado | observado | passou, falhou ou não executado**. Cite caminho de teste, log redigido, ou captura quando útil. Não junte resultados de ambientes diferentes como se fossem um único teste.

**Exemplo:** “Salvar endereço: preview de teste, 390 px; vi a confirmação, mas o endereço sumiu após recarregar. Falhou persistência. Android físico não testado.”

Fontes: [Claude Code: práticas de verificação](https://code.claude.com/docs/en/best-practices), [Playwright: testar o comportamento visível](https://playwright.dev/docs/best-practices) e [W3C: mensagens de formulário](https://www.w3.org/WAI/tutorials/forms/notifications/).
