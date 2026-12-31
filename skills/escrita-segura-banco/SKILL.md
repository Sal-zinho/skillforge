---
name: escrita-segura-banco
description: Use ao escrever, revisar ou rodar SQL que muda dados (UPDATE, DELETE, MERGE, backfill) ou ao fazer tuning de query lenta. Evita UPDATE sem WHERE, escopo ambíguo, troca de linhas por concorrência e tuning que muda o resultado.
---

# Escrita Segura em Banco

A maioria dos incidentes em banco de produção não é exótica: UPDATE sem WHERE, DELETE que pegou mais linhas que o esperado, outra sessão trocando o conjunto-alvo entre a conferência e a escrita, ou tuning que ficou rápido mudando o resultado.

## Regra 0: escopo ambíguo para a escrita

Se "inativos", "antigos" ou "duplicados" não têm definição fechada, pergunte antes de contar ou escrever. Checklist de execução não conserta escopo errado.

## Antes de escrever

1. Declare, antes de executar qualquer alteração real: o banco e o ambiente (produção, homologação, descartável), o escopo fechado (tabela, predicado e quantidade/conjunto esperado) e quem autorizou a alteração. Sem autorização explícita para aquele ambiente e escopo, não execute.
2. Sem WHERE não roda. Para `MERGE`, não presuma um WHERE: declare e valide os predicados do `ON` e as condições de cada ramo (`WHEN MATCHED`, `WHEN NOT MATCHED` e variantes), incluindo o que acontece com linhas que não casam em nenhum ramo.
3. Conte e amostre com o predicado exato: `SELECT COUNT(*)` com o mesmo WHERE (ou, no `MERGE`, por ramo) e uma amostra das linhas, incluindo as chaves.
4. Declare quantas linhas espera afetar — e quais chaves. Contagem sozinha não basta: por concorrência, uma linha pode sair do conjunto e outra entrar, mantendo a contagem e trocando o alvo.
5. Faça a seleção e a validação do conjunto de chaves-alvo na mesma transação da escrita, com a estratégia de isolamento ou bloqueio adequada ao SGBD (por exemplo, `SELECT ... FOR UPDATE` nas chaves-alvo, ou nível de isolamento que impeça a troca do conjunto entre a validação e a escrita). Escreva mirando as chaves validadas, não apenas repetindo um predicado solto conferido em outra transação.
6. Execute em transação, em lotes pequenos quando o volume exigir, e confira o rowcount e as chaves afetadas contra o conjunto validado.
7. Em divergência de escopo, contagem ou chaves, em erro ou em qualquer efeito inesperado, faça rollback antes de qualquer commit e pare para reavaliar. Nunca "ajuste" a expectativa depois da escrita para fazer o número fechar, nem confirme parcialmente uma escrita que divergiu.
8. Só faça commit depois de conferir o resultado dentro da transação; registre banco/ambiente, escopo, autorização, chaves/contagem esperadas e afetadas.

## Tuning sem mudar resultado

- Igualdade de contagem e de agregados NÃO prova equivalência: os valores [10, 20] e [12, 18] têm a mesma contagem e a mesma soma, mas são resultados diferentes.
- Prove equivalência comparando o conjunto completo de linhas antes/depois, com multiplicidade (duplicados contam), valores NULL e ordenação quando ela fizer parte do contrato da query. Documente o método usado (por exemplo, diferença simétrica entre os dois resultados, `EXCEPT`/`MINUS` nos dois sentidos cuidando de duplicados e NULLs, ou hash determinístico linha a linha).
- Compare no mesmo snapshot ou com dados fixos/congelados; se os dados mudam entre as duas execuções, a comparação não prova nada.
- Só meça performance depois de validar a semântica. Grave antes/depois do mesmo jeito (mesmos dados, mesmo snapshot, mesmas condições) e reporte o % de melhora junto do método de prova de equivalência.
- Confira índice em filtro/join/ordenação; faltando, sugira o CREATE INDEX e espere ok, nunca crie sozinho.
- Uma mudança por vez; estatística antes de índice.

## Armadilhas reais (com correção)

1. **Contagem igual, linhas trocadas.** Você conta 100 linhas `WHERE status = 'inativo'`, outra sessão reativa 5 e inativa outras 5, e o DELETE apaga 100 linhas — mas 5 erradas. Correção: selecione e valide as chaves-alvo na mesma transação da escrita, com bloqueio/isolamento adequado (`SELECT id ... FOR UPDATE`), e apague por essas chaves; divergiu, rollback.
2. **Agregados iguais, resultado diferente.** A reescrita devolve [12, 18] em vez de [10, 20]: contagem e soma batem, o relatório muda. Correção: compare o conjunto completo de linhas com multiplicidade e NULLs no mesmo snapshot antes de medir performance; agregado igual é só um sinal, nunca a prova.
3. **`MERGE` tratado como UPDATE com WHERE.** O ramo `WHEN NOT MATCHED` insere linhas que ninguém contou. Correção: declare e valide o `ON` e cada ramo separadamente, com contagem e chaves esperadas por ramo, antes de executar.

## Exemplo de prompt que aciona esta skill

> "Preciso inativar os clientes sem compra há mais de 2 anos no PostgreSQL de homologação e depois deixar essa query de relatório mais rápida sem mudar o resultado. Antes de escrever, declare o escopo e as chaves afetadas; se divergir do esperado, faça rollback."
