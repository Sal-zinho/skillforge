---
name: pix-checkout
description: Implement Pix checkout in a Brazilian store or system, with QR Code, copia e cola (copy-and-paste code), payment confirmation, and idempotency. Use when the user asks for payment via Pix, a Pix charge, a Pix webhook, or delivery after payment.
license: MIT
---

# Pix checkout

Direct Pix working end to end: generate the charge, show the QR code and the copia e cola (copy-and-paste) code, confirm payment without trusting the customer's browser, and deliver exactly once.

## Before you start

Decide on the model, because it changes everything:

1. **Direct Pix to the seller's key**, with manual or semi-automatic confirmation. Simple, no gateway fee, but someone has to verify receipt.
2. **Payment gateway** (Mercado Pago, Asaas, Efí, and similar), with an automatic webhook. There's a per-transaction fee, but it confirms on its own within seconds.

Ask the user which model they want and whether they already have an account and a key. Never invent a Pix key or ask for their bank password.

## Step by step

1. Generate the payload on the server, never in the browser. The amount, the recipient, and the order identifier (`txid`) are born in the backend from the saved order. If the front end builds the payload, the customer can change the amount.
2. Show both formats: a QR Code to scan and the copia e cola code with a copy button that copies the entire payload, with visual confirmation that it copied. A truncated payload is the number one cause of "Pix isn't working."
3. Don't expose the raw Pix key on screen if it's a phone number or CPF (Brazilian individual taxpayer ID). The payload already carries what's needed; in the interface, show only the recipient's name and the amount.
4. Confirmation:
   - With a gateway: the webhook validates the signature, checks the amount and `txid`, and marks the order as paid exactly once. Webhooks arrive duplicated: treat them as idempotent, so the second call doesn't deliver again.
   - Manual: an "I've made the payment" button only moves the state to "awaiting verification." What releases delivery is checking the bank statement, not the customer's click.
5. Clear, separate order states: awaiting payment, awaiting verification, paid, delivered, expired. A Pix charge expires; an expired order generates a new charge, it doesn't reuse the old one.
6. Delivery only after the paid state, and recorded: what was delivered, when, and to whom. If delivery fails midway, the record shows where it stopped.

## Pitfalls

- **Trusting the browser's return.** A customer closing the tab, editing the amount, or clicking "I've paid" without paying are normal cases, not exceptions. The truth is the webhook or the bank statement.
- **Mismatched amount.** A payment for a different amount than the order doesn't release automatic delivery. It goes to manual verification with the received amount visible.
- **Two orders, same amount.** Without a unique `txid` per order, two identical payments become an identification problem. One identifier per charge, always.
- **Hidden instant-delivery fee.** If you charge extra to deliver right away, show it before payment, with the final total on the QR screen.

## Included tool

`scripts/gerar-payload-pix.js` generates the copia e cola payload in the Brazilian Central Bank's EMV (BR Code) standard, with CRC16, for static Pix and for checking the payload your server generated:

```bash
node scripts/gerar-payload-pix.js --chave sua@chave --nome "Loja Exemplo" --cidade "Sao Paulo" --valor 49.90 --txid PEDIDO123
```

## Final checklist

- [ ] Payload generated on the server, with the order's amount and `txid`
- [ ] Copia e cola copies the entire code and confirms on screen
- [ ] Webhook or manual verification releases delivery exactly once
- [ ] Expired orders and mismatched payments have a defined path
