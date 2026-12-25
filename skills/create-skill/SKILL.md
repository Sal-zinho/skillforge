---
name: create-skill
description: Cria skill nova para Claude Code no padrão oficial, com descrição que aciona certo e conteúdo testado. Use quando o usuário pedir para criar, melhorar ou revisar uma skill, transformar um fluxo repetido em skill, ou contribuir com este repositório.
license: MIT
---

# Criar skill que funciona

Skill boa é conhecimento de procedimento empacotado: o Claude lê a descrição sempre, o corpo só quando a tarefa combina, e os arquivos de apoio só quando precisa. Escrever pensando nessas três camadas é o que separa skill útil de texto jogado numa pasta.

## Como o Claude entende uma skill

1. **Catálogo:** nome e descrição de toda skill instalada ficam no contexto desde o início, custando pouco. É só isso que ele vê antes de decidir.
2. **Ativação:** quando o pedido combina com a descrição, o corpo inteiro do `SKILL.md` entra no contexto. Corpo recomendado: até umas 500 linhas.
3. **Recursos:** scripts, referências e modelos dentro da pasta só são abertos ou executados quando o corpo aponta para eles. Script roda fora do contexto; só a saída volta.

Consequência prática: a descrição é a chave de busca. Descrição vaga significa skill que nunca aciona, ou que aciona na hora errada.

## Passo a passo

1. **Defina o trabalho em uma frase:** quem pede, em que situação, e qual é o resultado bom. Skill que resolve três trabalhos diferentes vira três skills.
2. **Escreva a descrição primeiro**, em terceira pessoa, dizendo o que faz e quando usar, com as palavras que a pessoa realmente digita, incluindo erro e gíria do tema. Máximo de 1024 caracteres.
3. **Nome curto em minúsculas com hífen**, igual ao nome da pasta, no máximo 64 caracteres.
4. **Corpo direto:** quando usar, pré-requisitos, passo a passo com comando exato, armadilhas reais e checklist final. Instrução que o Claude já seguiria sem a skill é peso morto; o valor está no que é específico, contraintuitivo ou fácil de errar.
5. **Detalhe pesado vai para `references/`**, modelo pronto para `assets/`, trabalho determinístico e repetitivo vira `scripts/`. O corpo aponta para eles na hora certa.
6. **Teste com pedidos reais:** pelo menos três frases que deveriam acionar a skill e duas que não deveriam. Ajuste a descrição até acertar os cinco.
7. **Use de verdade uma vez** antes de publicar. Skill não testada é hipótese, e o checklist de contribuição deste repo pede o relato do teste.

## Frontmatter válido

```yaml
---
name: nome-da-skill
description: O que faz e quando usar, em terceira pessoa, com os termos que a pessoa digita.
license: MIT
---
```

Campos aceitos pelo padrão: `name`, `description`, `license`, `compatibility`, `metadata` e `allowed-tools`. Campo inventado pode falhar na validação.

## Armadilhas

- **Descrição que é só título.** "Skill de deploy" não aciona nada. Diga a situação, o erro e o pedido típico.
- **Corpo enciclopédia.** Tudo que o modelo já sabe ocupa contexto à toa. Corte até sobrar só o que muda o comportamento.
- **Copiar skill alheia e trocar palavras.** Além de errado, é detectável e queima sua reputação no ecossistema. Escreva da sua experiência; estrutura pode inspirar, conteúdo não se copia.
- **Script sem leitura.** Skill roda com a permissão de quem instalou. Script seu precisa ser legível, sem surpresa, e quem instala deve conseguir auditar em minutos.

## Checklist final

- [ ] Descrição com o que faz, quando usar e termos reais de busca
- [ ] Corpo enxuto, com armadilhas e checklist
- [ ] Três pedidos que acionam e dois que não acionam, testados
- [ ] Conteúdo original e usado de verdade antes de publicar
