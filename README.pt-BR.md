# Skillforge

[![Skills](https://img.shields.io/badge/skills-28-blue)](https://github.com/Sal-zinho/skillforge)
[![Licença: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Agentes compatíveis](https://img.shields.io/badge/agents-Muse%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor%20%7C%20Copilot%20%7C%20Gemini%20CLI-purple)](https://agentskills.io/specification)

```bash
npx skills add Sal-zinho/skillforge
```

Se o Skillforge evitou um bug ou economizou tokens hoje, deixe uma ⭐ no topo para ajudar outros devs a encontrarem o projeto. [Compartilhar no X](https://twitter.com/intent/tweet?text=Skillforge%3A%2027%20skills%20universais%20para%20agentes%2C%20com%20um%20time%20de%20subagentes%20que%20rejeita%20AI%20slop.&url=https%3A%2F%2Fgithub.com%2FSal-zinho%2Fskillforge)

Versão adicional em português. A versão principal, universal e em inglês, é o [README.md](README.md).

Sistema completo para Muse, [Claude Code](https://claude.com/claude-code) e outros agentes, em português: skills, agents, hooks, regras, memória de projeto e segurança de configuração, feitos para a realidade de quem programa no Brasil.

O ecossistema de skills é quase todo em inglês e pensado para outra realidade. Aqui tem bot de WhatsApp, Pix, loja virtual brasileira e o resto do dia a dia, junto das skills que todo mundo procura: design sem cara de IA, texto humano, copy que vende, pesquisa verificada, depuração e testes. Tudo original, testado e aberto para a comunidade contribuir.

[English version](README.md)

As skills seguem o formato aberto Agent Skills (`SKILL.md`), compatível com Muse, Claude Code, Codex, Cursor, Copilot e Gemini CLI.

## Antes e depois

Exemplo ilustrativo, com dois pedidos comuns de quem programa no Brasil:

**Pedido:** "gera o Pix copia e cola pra minha loja e faz um bot de WhatsApp que responde os clientes"

| | Sem a skill | Com a skill |
|---|---|---|
| Pix | Payload montado de cabeça, com campo inventado e CRC errado: o banco recusa o código e você só descobre no teste com cliente | Payload no padrão EMV/BR Code com CRC16 calculado pelo gerador incluído na skill `pix-checkout`, pronto pra validar no app do banco |
| WhatsApp | Bot com Baileys que perde a sessão a cada reinício e pede QR de novo, sem tratamento de queda | Sessão persistida em disco, reconexão automática com backoff e pareamento que sobrevive a restart, como manda a skill `whatsapp-baileys-bot` |

A diferença não é o modelo ficar mais esperto: é ele parar de improvisar onde o Brasil tem regra própria e seguir o procedimento testado.

## Como instalar

### Como plugin, tudo de uma vez

```
/plugin marketplace add Sal-zinho/skillforge
/plugin install skillforge@skills-br
```

Instala skills, agents e o hook de proteção contra comando destrutivo.

### Pelo instalador de skills

```bash
npx skills add Sal-zinho/skillforge
```

### Manual, só o que você quer

```bash
git clone https://github.com/Sal-zinho/skillforge.git
cd skillforge
node scripts/install.js --listar
node scripts/install.js whatsapp-baileys-bot pix-checkout
node scripts/install.js --agentes
node scripts/install.js --regras
node scripts/install.js --tudo --agentes --regras
```

Escolher uma skill instala só aquela skill. `--tudo` seleciona todas as skills; acrescente `--agentes` e `--regras` se quiser essas categorias também. As duas opções funcionam sozinhas.

Use `--projeto` para instalar em `./.claude` em vez de `~/.claude`. Skills, agentes e regras que já existem no destino são pulados por padrão. Use `--sobrescrever` apenas quando quiser atualizar os itens selecionados. Depois reinicie seu agente (Muse, Claude Code, Codex, Cursor, Copilot ou Gemini CLI) e peça normalmente, em português: a skill certa é acionada pela descrição.

## Skills

### Universais, em inglês

| Skill | Para quê |
|---|---|
| [git-workflow-safety](skills/git-workflow-safety/SKILL.md) | Git seguro para agentes: nunca perder trabalho, conferir antes de comando destrutivo |
| [performance-profiling](skills/performance-profiling/SKILL.md) | Medir primeiro, achar o gargalo real e provar o ganho |
| [accessibility-audit](skills/accessibility-audit/SKILL.md) | Auditoria WCAG: teclado, foco, contraste, rótulos e leitor de tela |
| [database-migrations](skills/database-migrations/SKILL.md) | Migração sem downtime: expand-contract, backfill, locks e rollback que funciona |
| [subagent-team](skills/subagent-team/SKILL.md) | Time de subagentes com 10 personalidades (Pensador, Pesquisador, Anti-Baba-Ovo, Futurista, O Adversário, Construtor, Cético) e um revisor principal exigente que rejeita AI slop e manda refazer até passar |

### Brasil e negócio

| Skill | Para quê |
|---|---|
| [whatsapp-baileys-bot](skills/whatsapp-baileys-bot/SKILL.md) | Bot de WhatsApp com Baileys: pareamento, sessão, comandos, figurinhas e reconexão |
| [pix-checkout](skills/pix-checkout/SKILL.md) | Checkout Pix direto, com gerador de payload incluído |
| [brazil-online-store](skills/brazil-online-store/SKILL.md) | Loja virtual brasileira com catálogo, checkout e entrega digital |
| [copy-that-sells](skills/copy-that-sells/SKILL.md) | Copy de venda para página, anúncio, loja e WhatsApp |
| [escrita-segura-banco](skills/escrita-segura-banco/SKILL.md) | Escrita segura em banco e tuning que prova o mesmo resultado: escopo e autorização declarados, chaves-alvo validadas na mesma transação, rollback em divergência e equivalência do conjunto completo de linhas antes de medir performance |

### Construir e corrigir

| Skill | Para quê |
|---|---|
| [design-without-ai-look](skills/design-without-ai-look/SKILL.md) | Interface sem cara de template gerado por IA |
| [systematic-debugging](skills/systematic-debugging/SKILL.md) | Achar a causa do bug antes de corrigir |
| [tests-that-matter](skills/tests-that-matter/SKILL.md) | Testes que pegam bug de verdade |
| [supabase-rls](skills/supabase-rls/SKILL.md) | Supabase com Row Level Security do jeito certo |
| [sql-and-data](skills/sql-and-data/SKILL.md) | Modelagem, consulta e migração sem dor |
| [deploy-vercel](skills/deploy-vercel/SKILL.md) | Deploy na Vercel sem armadilha |
| [debug-windows](skills/debug-windows/SKILL.md) | PowerShell, encoding, PATH e os clássicos do Windows |

### Validação, integrações e release

| Skill | Para quê |
|---|---|
| [integration-contract](skills/integration-contract/SKILL.md) | Conectar API ou webhook com contrato, cenários de falha e proteção contra efeitos duplicados |
| [diagnose-ci](skills/diagnose-ci/SKILL.md) | Achar o primeiro erro causal no pipeline e verificar a correção no commit certo |
| [no-surprise-release](skills/no-surprise-release/SKILL.md) | Planejar critérios de lançamento, observação e rollback |
| [validate-real-flow](skills/validate-real-flow/SKILL.md) | Verificar o que a pessoa realmente faz e confirmar o resultado depois de recarregar ou reabrir |

As quatro são autônomas e usam o formato aberto [Agent Skills](https://agentskills.io/specification). Em outro agente compatível, instale só as pastas desejadas no local de skills que ele documenta. Veja os [cenários de avaliação](docs/avaliacao-skills-dev.md) para testar quando cada uma deve ou não entrar em ação.

### Escrever, pesquisar e produzir

| Skill | Para quê |
|---|---|
| [human-writing](skills/human-writing/SKILL.md) | Tirar a cara de IA do texto, mantendo a sua voz |
| [web-research](skills/web-research/SKILL.md) | Pesquisa com fonte verificada e número exato |
| [video-tiktok](skills/video-tiktok/SKILL.md) | Vídeo vertical com narração em português e legendas |
| [commit-messages](skills/commit-messages/SKILL.md) | Commit e PR em português |
| [readme-writing](skills/readme-writing/SKILL.md) | README que funciona e atrai contribuidor |

### Meta

| Skill | Para quê |
|---|---|
| [create-skill](skills/create-skill/SKILL.md) | Criar skill nova no padrão oficial, com descrição que aciona certo |
| [context-economy](skills/context-economy/SKILL.md) | Gastar menos contexto e token sem perder qualidade |

## Agents

| Agent | Para quê |
|---|---|
| [planejador](agents/planejador.md) | Plano executável antes de tarefa grande |
| [revisor-de-codigo](agents/revisor-de-codigo.md) | Revisão focada em bug real |
| [revisor-de-seguranca](agents/revisor-de-seguranca.md) | Vazamento de segredo, auth e RLS antes de publicar |

## Sistema

- **Regras** em [`rules/`](rules/comum.md): padrões sempre ativos, comum mais TypeScript e Python. Instale só o que usa.
- **Memória de projeto** em [`memory/`](memory/README.md): decisões, aprendizados e estado em Markdown versionado, para a sessão seguinte não começar do zero.
- **Hooks** em [`hooks/`](hooks/README.md): proteção contra comando destrutivo, lint ao editar e aviso ao terminar.
- **Segurança** em [`security/`](security/README.md): varredura da sua configuração procurando segredo exposto e hook perigoso.
- **Templates** em [`templates/`](templates/SKILL.template.md): skill nova e `CLAUDE.md` de projeto prontos para copiar.

O ciclo que o sistema incentiva: planejar, testar, implementar, revisar, verificar, lembrar e melhorar. Cada peça funciona sozinha; juntas, viram o jeito padrão de trabalhar.

## Exemplos e guias

- [Log de rejeição do subagent-team](examples/subagent-team-rejection-log.md) — exemplo ilustrativo, em inglês, do Lead Reviewer rejeitando AI slop e da segunda rodada corrigida.
- [Exemplo de webhook Pix](examples/pix-webhook-example.md) — exemplo ilustrativo do bônus Brasil: verificar, deduplicar e confirmar um webhook de pagamento Pix.
- [Evite migrations destrutivas](docs/avoid-destructive-migrations.md) — guia em inglês: expand-contract em vez de derrubar a produção.
- [Baileys reconectando sem QR novo](docs/baileys-reconnect-without-qr.md) — guia do bônus Brasil, em inglês: sessão persistida e reconexão com backoff.

## Contribuir

Este repo cresce com a comunidade. Se você resolveu um problema que outros brasileiros também têm, transforme em skill e mande um PR. A skill [create-skill](skills/create-skill/SKILL.md) guia o processo no padrão deste repo.

Passo a passo em [CONTRIBUTING.md](CONTRIBUTING.md). Issues marcadas como `good first issue` são o melhor ponto de partida.

Regras curtas: conteúdo original, testado de verdade, em português, sem segredo nenhum.

## Licença

[MIT](LICENSE). Use, copie e adapte.
