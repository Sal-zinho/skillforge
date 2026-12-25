---
name: brazil-online-store
description: Monta e corrige loja virtual brasileira, principalmente de produto digital, com catálogo, checkout, pedido no servidor e entrega registrada. Use quando o usuário pedir loja online, catálogo, checkout, entrega automática, painel de pedidos ou produto que não abre.
license: MIT
---

# Loja virtual brasileira

Loja que vende de verdade: catálogo claro, checkout sem fricção, pedido registrado no servidor e entrega que não depende da memória de ninguém.

## Antes de começar

- Defina o que é vendido com nome exato. Produto digital tem nome que promete: recarga é recarga, conta pronta é conta pronta, acesso é acesso. Nome que mistura as coisas gera comprador decepcionado e reembolso.
- Defina a entrega: automática, manual ou mista, e o prazo de cada uma, escrito na página do produto antes da compra.
- Preço final na tela, sem surpresa no checkout. Se tem taxa, aparece antes.

## Passo a passo

1. Catálogo com busca e categorias que fazem sentido para o comprador, não para o fornecedor. Cada produto com imagem própria, preço, o que exatamente entrega e prazo.
2. Página ou painel do produto que abre sempre. Teste clicando em produto de verdade, no celular e no desktop, depois de cada deploy. Loja no ar com produto dando erro é loja fechada com a vitrine acesa.
3. Checkout curto: identificação mínima, pagamento (Pix é o padrão no Brasil), confirmação clara do que acontece depois do pagamento e em quanto tempo.
4. Pedido gravado no servidor no momento da compra, ligado ao usuário logado. Pedido que só existe no navegador do cliente não existe para o suporte, não existe na troca de aparelho e não existe na disputa.
5. Painel do cliente com os pedidos dele e o estado de cada um. Painel admin separado, protegido de verdade no servidor, não só escondido na interface.
6. Entrega registrada: o que foi entregue, quando, e o canal. Chave, acesso ou arquivo entregue sem registro vira discussão sem prova.
7. Suporte visível na loja, com canal que alguém realmente responde e horário honesto.

## Armadilhas

- **Preço de revendedor na vitrine.** Se compra de fornecedor para revender, o preço da loja é o seu preço de venda, com margem conferida produto a produto. Margem zero ou negativa escondida no catálogo só aparece quando vende.
- **Automatizar compra sem trava.** Integração que compra do fornecedor automaticamente precisa de trava de margem e de saldo conferido antes. Sem trava, um preço errado no fornecedor vira prejuízo em escala.
- **Deploy que quebra a loja em silêncio.** Depois de publicar, clique no fluxo inteiro: abrir produto, ir ao checkout, simular pedido. Status de deploy verde não prova loja funcionando.
- **Imagem de produto cortada ou genérica.** Imagem com a marca oficial do serviço e o texto da oferta, na proporção que a grade usa. Thumbnail cortando o nome do produto mata a confiança.

## Checklist final

- [ ] Produto abre, checkout completa e pedido aparece no servidor
- [ ] Preço e prazo de entrega claros antes do pagamento
- [ ] Margem conferida em todos os produtos
- [ ] Fluxo testado no celular depois do deploy
