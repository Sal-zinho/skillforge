---
name: escrita-segura-banco
description: Use ao escrever, revisar ou rodar SQL que muda dados (UPDATE, DELETE, MERGE, backfill) ou ao fazer tuning de query lenta. Evita UPDATE sem WHERE, escopo ambíguo e tuning que muda o resultado.
---

# Escrita Segura em Banco

A maioria dos incidentes em banco de produção não é exótica: UPDATE sem WHERE, DELETE que pegou mais linhas que o esperado, tuning que ficou rápido mudando o resultado.

## Regra 0: escopo ambíguo para a escrita
Se "inativos", "antigos" ou "duplicados" não têm definição fechada, pergunte antes de contar ou escrever. Checklist de execução não conserta escopo errado.

## Antes de escrever
1. Sem WHERE não roda.
2. Conte com o mesmo predicado: SELECT COUNT(*) com o WHERE exato.
3. Olhe uma amostra das linhas.
4. Declare quantas linhas espera afetar.
5. Transação, lotes pequenos, confira rowcount contra a contagem.

## Tuning sem mudar resultado
- Grave antes/depois do mesmo jeito e reporte % de melhora.
- Prove contagem e agregados idênticos antes/depois.
- Confira índice em filtro/join/ordenação; faltando, sugira o CREATE INDEX e espere ok, nunca crie sozinho.
- Uma mudança por vez; estatística antes de índice.
