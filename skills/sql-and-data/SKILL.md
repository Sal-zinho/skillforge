---
name: sql-and-data
description: Modela banco de dados, escreve e otimiza consultas SQL com segurança. Use quando o usuário pedir tabela, consulta, relatório, migração, índice, ou quando uma query estiver lenta ou retornando dado errado.
license: MIT
---

# SQL e dados sem dor

Modelagem que não vira remendo, consulta que retorna o número certo e migração que não derruba produção.

## Modelagem

- Uma tabela por entidade, uma linha por fato. Repetir dado em várias tabelas sem motivo cria divergência; normalizar até doer cria consulta impossível. O equilíbrio é: dado que muda junto mora junto.
- Chave primária sempre, chave estrangeira de verdade com restrição no banco, não só na aplicação. Banco que aceita qualquer coisa guarda qualquer coisa.
- Dinheiro em centavos inteiros ou tipo decimal exato, nunca ponto flutuante. Data e hora com fuso, sempre, e guarde em UTC.
- Coluna de dono e de criação em tabela de usuário desde o primeiro dia. Adicionar depois, com dado dentro, é migração dolorosa.
- Status como conjunto fechado de valores conferido no banco, não texto livre que cada tela escreve de um jeito.

## Consulta certa

1. Antes de escrever, diga em uma frase o que cada linha do resultado representa. Consulta que duplica linha em join quase sempre errou essa frase.
2. `COUNT` com join conta linha juntada, não entidade. Para contar entidade, conte distinto ou agregue antes de juntar.
3. Filtro em coluna com função aplicada pode impedir uso de índice. Compare a coluna crua com o valor tratado, não o contrário.
4. Relatório financeiro confere com uma soma conhecida. Número que ninguém confere está errado em silêncio.
5. `SELECT *` em código de produção traz coluna nova sem avisar e pesa sem necessidade. Liste as colunas.

## Desempenho

- Meça com `EXPLAIN ANALYZE` antes de criar índice. Índice certo nasce do plano de execução, não de achismo.
- Índice em coluna de filtro e junção frequente. Índice demais deixa escrita lenta e ocupa disco.
- Consulta lenta em tabela grande geralmente é varredura completa, join sem índice ou dado demais voltando para a aplicação. Paginação de verdade, não `LIMIT` depois de buscar tudo.

## Migração segura

- Migração roda em transação quando o banco permite, e tem caminho de volta pensado antes.
- Adicionar coluna com padrão, preencher, depois apertar a regra. Apertar regra em tabela cheia sem preparar quebra a aplicação no ar.
- Nunca apague coluna ou tabela em produção sem confirmar que nada lê aquilo e sem backup conferido. Apagar dado do usuário exige confirmação explícita dele.
- SQL de produção é lido duas vezes antes de rodar uma. Confira o `WHERE` do `UPDATE` e do `DELETE` como se fosse a última linha de defesa, porque é.

## Checklist final

- [ ] Cada linha do resultado tem significado claro
- [ ] Totais conferidos contra uma soma conhecida
- [ ] Plano de execução olhado nas consultas pesadas
- [ ] Migração com volta pensada e backup conferido
