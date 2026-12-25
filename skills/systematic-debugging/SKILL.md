---
name: systematic-debugging
description: Depura bug de forma metódica, reproduzindo, isolando a causa e corrigindo sem quebrar o resto. Use quando algo não funciona, dá erro intermitente, funcionava e parou, ou o usuário colar stack trace e pedir ajuda para descobrir a causa.
license: MIT
---

# Depuração sistemática

Achar a causa real antes de corrigir. Correção no chute resolve o sintoma de hoje e cria o bug de amanhã.

## Processo

1. **Reproduza.** Rode o caso que falha e veja falhar com os próprios olhos. Anote entrada exata, ambiente e mensagem completa. Bug que não reproduz não está depurado, está escondido.
2. **Leia o erro inteiro.** Stack trace, código de saída e log ao redor. A causa costuma estar escrita; pular a leitura é o atalho mais caro da programação.
3. **Isole.** Corte o problema ao meio: é front ou back, código novo ou antigo, dado ou lógica, ambiente local ou publicado? Teste cada metade com a menor experiência possível.
4. **Forme uma hipótese por vez** e teste ela. Mudou três coisas e funcionou? Você não sabe o que corrigiu, e o bug volta.
5. **Confira o que mudou.** Último commit, deploy, atualização de dependência, variável de ambiente, dado novo. "Funcionava ontem" quase sempre tem um diff responsável.
6. **Corrija a causa**, não o sintoma. Se a correção é um desvio, documente por que o caminho principal não foi corrigido.
7. **Prove a correção.** Rode o caso que falhava, depois os casos vizinhos que poderiam quebrar com a correção. Se existe suíte de testes, rode ela.
8. **Registre.** Um teste que cobre o bug ou um comentário curto na causa. Bug sem registro volta em outra roupa.

## Ferramentas por tipo de problema

- **Erro em produção:** log do servidor primeiro, com horário e requisição. Reproduzir local sem o dado real costuma falhar.
- **Intermitente:** procure concorrência, ordem de execução, cache, fuso horário e limite de taxa. Registre mais contexto em vez de tentar mais vezes.
- **Só na máquina do usuário:** versão, sistema operacional, caminho de instalação, antivírus, rede. Peça a informação exata em vez de adivinhar.
- **Performance:** meça antes de otimizar. Perfil ou tempo por etapa mostra onde o tempo vai; otimizar no olho costuma mirar no lugar errado.

## Armadilhas

- **Corrigir sem reproduzir.** Sem ver falhar, não há como saber se corrigiu.
- **Mudar várias coisas juntas.** Funciona e ninguém sabe por quê; quebra e ninguém sabe o quê.
- **Culpar cache, rede ou usuário sem prova.** Às vezes é, mas prove com um teste, não com convicção.
- **Apagar o estado para "resolver".** Apagar sessão, banco ou pasta pode esconder a causa e destruir a evidência. Antes de apagar qualquer coisa do usuário, confirme com ele.

## Checklist final

- [ ] Bug reproduzido antes da correção
- [ ] Causa identificada e explicada em uma frase
- [ ] Caso original e vizinhos testados depois
- [ ] Teste ou registro deixado para não voltar
