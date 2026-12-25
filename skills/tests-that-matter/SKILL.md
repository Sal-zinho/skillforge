---
name: tests-that-matter
description: Escreve testes automatizados que pegam bug de verdade, sem cobertura decorativa. Use quando o usuário pedir testes, TDD, cobertura, testar função ou API, ou depois de corrigir um bug que não pode voltar.
license: MIT
---

# Testes que importam

Teste bom é o que falha quando o comportamento quebra e passa quando está certo, sem precisar ser reescrito a cada refatoração.

## O que testar primeiro

1. **Regra de negócio e dinheiro.** Cálculo de preço, desconto, taxa, permissão, estado de pedido. Errar aqui custa caro.
2. **Bug já corrigido.** Todo bug que já mordeu ganha um teste que reproduz o caso exato. É o teste com maior retorno que existe.
3. **Fronteiras.** Lista vazia, zero, valor máximo, texto com acento, data virando mês, usuário sem permissão.
4. **Integração crítica.** O caminho principal de ponta a ponta: cadastrar, pagar, entregar. Poucos, mas reais.

Não teste getter trivial, framework alheio nem detalhe interno que muda toda semana. Cobertura alta com teste fraco é número bonito e proteção zero.

## Como escrever

- Um comportamento por teste, nome que descreve o comportamento: `rejeita pagamento com valor diferente do pedido`, não `teste1`.
- Estrutura visível: prepara, executa, confere. Se precisa de comentário para entender o teste, ele está grande demais.
- Teste comportamento público, não implementação. Refatorar por dentro não deveria quebrar teste.
- Dado de teste mínimo e explícito. Fixture gigante compartilhada faz todo teste depender de tudo.
- Tempo, aleatoriedade e rede sob controle: relógio fixo, semente fixa, serviço externo substituído. Teste que falha às vezes é pior que teste nenhum, porque ensina a ignorar falha.

## TDD sem religião

Escrever o teste antes ajuda quando a regra é clara e o desenho ainda não existe: o teste vira a especificação. Para explorar interface ou protótipo, prototipe primeiro e teste o que ficar. O que não pode é código de regra importante nascer e crescer sem teste nenhum.

## Armadilhas

- **Mock de tudo.** Se tudo é mock, o teste prova que o mock funciona. Mock só na fronteira: rede, relógio, serviço pago.
- **Teste que nunca falha.** Quebre o código de propósito uma vez e veja o teste acusar. Teste que passa com o código quebrado é decoração.
- **Assert fraco.** Conferir só que "não deu erro" ou que o retorno "não é nulo" deixa o bug passar sorrindo. Confira o valor exato esperado.
- **Suíte lenta demais.** Teste que demora minutos não é rodado. Separe rápido de lento e rode o rápido sempre.

## Checklist final

- [ ] Regra importante e bug antigo cobertos
- [ ] Nome do teste descreve o comportamento
- [ ] Teste falha quando o código quebra de propósito
- [ ] Suíte rápida roda inteira sem falha intermitente
