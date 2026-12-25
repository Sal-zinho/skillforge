---
name: commit-messages
description: Escreve mensagem de commit e descrição de pull request em português, no padrão Conventional Commits. Use quando o usuário pedir commit, mensagem de commit, descrição de PR ou resumir mudanças para o Git.
license: MIT
---

# Commit e PR em português

Histórico do Git que outra pessoa entende daqui a seis meses, em português claro e padrão consistente.

## Formato

Conventional Commits com o tipo em inglês, como o padrão pede, e a descrição em português:

```
tipo(escopo): descrição curta no imperativo

Corpo opcional explicando o porquê da mudança, o que quebra
e como foi testado.
```

Tipos: `feat` funcionalidade nova, `fix` correção, `docs` documentação, `refactor` reorganização sem mudar comportamento, `test` testes, `chore` manutenção, `perf` desempenho.

Exemplos:

```
feat(checkout): adiciona pagamento via Pix copia e cola
fix(bot): reconecta sem apagar a sessão em erro 405
docs(readme): explica instalação no Windows
```

## Regras

- Descrição curta, no imperativo, sem ponto final, até umas 72 colunas. "Adiciona", "corrige", "remove", não "adicionado" nem "mudanças".
- Um commit, uma mudança lógica. Correção de bug junto com funcionalidade nova no mesmo commit vira histórico ilegível e revert impossível.
- O corpo explica o porquê, não repete o diff. Quem lê o código vê o que mudou; o commit precisa dizer por que precisou mudar.
- Mudança que quebra compatibilidade leva `!` depois do tipo ou rodapé `BREAKING CHANGE:` explicando o impacto.
- Nada de segredo, chave ou dado pessoal em mensagem de commit. Se entrou, trocar a chave é obrigatório, apagar do histórico não basta.

## Descrição de PR

Estrutura curta e completa:

1. **O que muda** em duas ou três frases.
2. **Por quê**, o problema que motivou.
3. **Como testei**, passos reais, não "testado localmente".
4. **Risco**, o que pode quebrar e como voltar atrás.

## Checklist final

- [ ] Tipo e escopo certos, descrição no imperativo
- [ ] Corpo explica o porquê quando a mudança não é óbvia
- [ ] Nenhum segredo na mensagem nem no diff
