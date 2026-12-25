---
name: context-economy
description: Trabalha gastando menos contexto e menos token sem perder qualidade, com respostas diretas e leitura de arquivo sob medida. Use quando o usuário pedir economia de token, resposta curta, sessão longa, contexto estourando ou trabalho em projeto grande.
license: MIT
---

# Economia de contexto

Contexto é orçamento. Gastar bem significa ler o necessário, responder o necessário e guardar o resto fora da conversa.

## Resposta

- Comece pela resposta ou pelo resultado. Contexto e explicação vêm depois, só se ajudarem a decidir.
- Corte abertura vazia, repetição do pedido e resumo do que acabou de ser dito.
- Lista quando é lista, frase quando é frase. Formatação pesada para conteúdo simples gasta token e paciência.
- Código mostrado é o trecho que muda, não o arquivo inteiro de volta.

## Leitura de projeto

- Procure antes de ler: busca por nome, símbolo ou texto encontra o arquivo certo sem abrir dez errados.
- Leia o trecho relevante, não o arquivo de mil linhas inteiro quando a resposta está em trinta.
- Arquivo gerado, dependência e build não se lê: `node_modules`, `dist`, lockfile e minificado ficam fora, salvo investigação específica neles.
- Saída de comando longa vai filtrada: conte, resuma, mostre só o erro. Log inteiro colado no contexto é o desperdício mais comum.

## Sessão longa

- Decisão importante vai para arquivo do projeto, não fica só na conversa. Conversa compacta e esquece; arquivo fica.
- Tarefa nova e unrelated pede sessão nova. Carregar o histórico de três assuntos para o quarto assunto custa e confunde.
- Antes de compactar ou encerrar, deixe um resumo curto do estado: o que foi feito, o que falta, onde está cada coisa.
- Skill boa é economia estrutural: instrução especializada só entra no contexto quando a tarefa pede, em vez de morar no prompt o tempo todo.

## O que não economizar

- Verificação. Pular teste e conferência para economizar token sai caro quando o erro aparece em produção.
- Precisão em número, nome e caminho. Resposta curta e errada é a mais cara de todas.
- Pergunta que evita retrabalho. Uma pergunta certa economiza uma hora de caminho errado.

## Checklist final

- [ ] Resposta direta, sem abertura vazia nem repetição
- [ ] Só arquivo e trecho necessários foram lidos
- [ ] Decisão importante registrada em arquivo
- [ ] Verificação não foi cortada em nome de economia
