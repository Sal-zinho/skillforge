# Security Policy

## Reporting a vulnerability

Please use [GitHub private vulnerability reporting](https://github.com/Sal-zinho/skillforge/security/advisories/new) instead of a public issue, pull request, or discussion. Reports in English or Brazilian Portuguese are welcome.

Include the affected skill, agent, hook or script; the commit or version; the agent and operating system; reproduction steps using disposable data; and the impact. Redact credentials, personal data, workspace paths that reveal private information, and real customer records. Do not attach secrets or run destructive tests on someone else's system. Coordinate disclosure through the private report.

For triage, reproduce against the current default branch or the latest published release, when applicable. Older revisions may behave differently; no fixed support or remediation timeline is promised.

## System and scope

Skillforge provides agent skills, instructions, configuration, hooks and local installation/diagnostic scripts. Users install these in compatible agent environments, which may have access to source code, credentials, files, terminals and connected tools. The repository is not a hosted service.

## Threat model and security invariants

- Skills, hooks, templates and updates are executable influence on an agent. Repository content and external references must not silently expand permissions or impersonate the user.
- Installation must be confined to the chosen configuration location and selected items. Existing configurations must be preserved unless overwrite is explicitly requested. Unexpected symbolic links, traversal and partial failures must not cause unrelated files to be overwritten.
- Hooks and scripts must honor permissions, fail safely and avoid exposing secret values. A diagnostic may identify a file or line without printing a credential.
- Instructions involving destructive commands, production data, deployments or external communications must preserve explicit user control and require appropriate verification.
- Contributions and dependencies are untrusted until reviewed; no downloaded or generated code should be executed merely because an instruction recommends it.

## Reportable findings

Examples include a malicious or unsafe instruction that causes unauthorized data disclosure or mutation, path escape, unexpected overwrite, unsafe command execution, bypass of permission checks, credential exposure, and dependency or supply-chain compromise. Include a realistic trigger and reproducible impact.

Ordinary accuracy, style or feature requests without a security impact belong in issues. These distinctions do not exclude genuine vulnerabilities. Automated scanners and protective hooks supplement review; they do not guarantee that a configuration or agent action is safe.

## Português (Brasil)

Relate vulnerabilidades pelo [canal privado do GitHub](https://github.com/Sal-zinho/skillforge/security/advisories/new). Informe a versão, o componente, os passos de reprodução com dados fictícios e o impacto. Não publique segredos nem detalhes de uma falha ainda não corrigida.
