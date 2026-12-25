---
name: no-surprise-release
description: Prepara uma release com critério de bloqueio, checagem em staging, observação após publicar e reversão realista. Use para “dá para lançar?”, “checklist de produção”, rollout, feature flag ou rollback de uma mudança com risco. Não publica nem muda configuração sem autorização.
license: MIT
---

# Release sem surpresa

## Monte um cartão de lançamento

- **O que entra:** versão/SHA, público atingido e fluxos críticos. Identifique ambiente, interfaces afetadas, jobs e mudanças de dados. Trate configuração e código como componentes separados.
- **Bloqueios:** defina o que impede a promoção. Exemplo: a versão anterior não lê gravações da nova; o smoke test não consegue criar e reabrir um registro fictício em staging; a retomada após falha não foi ensaiada. Uma aprovação visual não é aprovação de publicação.
- **Volta:** aponte a versão anterior, como desativar a flag e quem decide. Se houver dados alterados, explique o que voltar o código não desfaz. Se não houver rollback seguro, deixe claro se a estratégia é estabilizar via correção à frente ou impedir a promoção.

## Ensaiar sem tocar em produção

1. Use a build que vai ser promovida e staging com dados fictícios, permissões equivalentes e integrações em modo de teste. Execute um fluxo crítico com condição de sucesso observável; registre o que não pôde ser provado.
2. Se há mudança de schema ou contrato, publique primeiro a parte compatível, migre e valide, depois remova o antigo em outra etapa. Verifique versão antiga com estrutura expandida e versão nova antes/depois do preenchimento. Não assuma que backup existe ou que a restauração foi testada.
3. Se houver rollout gradual, defina o grupo inicial, janela, volume mínimo e sinais para avançar ou parar. Use referência recente do próprio serviço para erro, latência e sucesso do fluxo; sem volume suficiente, pause a promoção ou faça inspeção manual em vez de declarar a versão saudável.
4. Só publique ou altere a flag quando houver autorização para aquele ambiente. Após a promoção, confira a versão que atende tráfego, um smoke test permitido e as métricas observadas. Se faltarem aprovação, acesso ou sinais, entregue o cartão pronto sem declarar a release concluída.

**Exemplo:** renomear uma coluna de preferências. Primeiro aceite coluna nova e antiga; preencha a nova com progresso reiniciável; só elimine a antiga após confirmar que clientes antigos não dependem dela. Voltar apenas o deploy depois de remover a coluna não é reversão suficiente.

Fontes: [Google SRE: rollout canário](https://sre.google/workbook/canarying-releases/) e [Prisma: migração expand-and-contract](https://www.prisma.io/docs/guides/database/data-migration).
