---
name: diagnose-ci
description: Diagnostica job ou pipeline de CI que quebra, fica vermelho no PR, falha só no runner ou passa ao reexecutar. Use para comparar execução local e CI, isolar configuração, ambiente ou teste intermitente e confirmar o resultado no SHA corrigido.
license: MIT
---

# Diagnosticar falha de CI

1. **Prenda a falha ao artefato.** Anote SHA, workflow, ID do run, job, matriz e primeiro passo realmente falho. Leia o log anterior à falha, não só o resumo. Se não houver acesso, peça o trecho exato já redigido e o link do job. Nunca imprima segredos para comparar ambientes.
2. **Classifique antes de editar.** Dependência/lockfile, versão ou sistema, comando/caminho/fuso, serviço de teste, permissão do evento/runner, cache, teste intermitente ou produto. Compare com o último run equivalente que passou: mesma tarefa, mesma variante de matriz, mesmo evento quando isso muda o acesso.
3. **Reproduza o passo, não o pipeline inteiro.** No checkout isolado, use a versão do runtime, a pasta, o comando e o gerenciador do workflow. Em npm, quando é o gerenciador do projeto e há lockfile, use o mesmo `npm ci` da CI; não regenere o lockfile só para a instalação passar. Reproduza com ambiente limpo e dados falsos.
4. **Teste uma hipótese por vez.** Em problema que passa só quando repete, use as mesmas condições antes/depois, varie ordem, semente ou concorrência isoladamente e registre a frequência. Uma reexecução verde não prova correção. Se for um evento sem acesso a segredo, ajuste o teste para sandbox/mock ou condição explícita; não amplie permissões de fork para fazer passar.
5. **Confirme no SHA corrigido.** Rode o teste focado e o passo adjacente. Quando existir CI autorizada, observe o novo run, confirme o SHA e a variante de matriz. Não desative testes/checks, não esconda erro com retry e não faça push só para destravar se ele tiver efeitos não autorizados.

**Entrega:** primeiro erro causal, diferença entre local e CI, mudança mínima, comandos e estado do novo run. Se só reproduziu localmente, diga “passou local; CI não verificada”.

**Exemplo:** Linux falha com import não encontrado, Windows passa. Compare a grafia rastreada no Git com o import e prove a diferença num ambiente sensível a maiúsculas antes de trocar o runner.

Fontes: [GitHub: diagnóstico de workflows](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows) e [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci).
