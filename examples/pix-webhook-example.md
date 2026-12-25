# Pix webhook example

> **Illustrative example (Brazil bonus).** Simplified, fictionalized code showing the shape the [`pix-checkout`](../skills/pix-checkout/SKILL.md) skill prescribes. Adapt field names and signature checks to your PSP's official documentation; never trust a webhook body without verifying it.

## The three rules

1. **Verify before you trust.** A webhook is just an HTTP POST anyone can send. Check the PSP signature (or re-query the charge by `txid` at the PSP) before marking anything as paid.
2. **Deduplicate.** PSPs retry. The same `endToEndId` will arrive more than once; processing it twice must be a no-op.
3. **Confirm from the source of truth.** The order becomes "paid" from the verified charge status, never from the request body alone, and never from the customer saying "I paid".

## Sketch (Node/TypeScript-flavored pseudocode)

```ts
app.post("/webhooks/pix", async (req, res) => {
  // 1. Verify the signature with the PSP secret from the environment,
  //    never from code. Reject fast and loudly.
  if (!verifyPspSignature(req.rawBody, req.headers, process.env.PSP_WEBHOOK_SECRET)) {
    return res.status(401).end();
  }

  const { txid, endToEndId, valor } = req.body.pix[0];

  // 2. Deduplicate on endToEndId: insert-or-ignore, then check.
  const firstTime = await db.pixEvents.insertIfAbsent({ endToEndId, txid });
  if (!firstTime) return res.status(200).end(); // retry, already handled

  // 3. Re-query the charge at the PSP and compare amount + status
  //    against the order before confirming anything.
  const charge = await psp.getCharge(txid);
  const order = await db.orders.byTxid(txid);
  if (charge.status === "CONCLUIDA" && charge.valor === order.total) {
    await db.orders.markPaid(order.id, { endToEndId, valor });
  }

  // Always 200 after handling, so the PSP stops retrying.
  return res.status(200).end();
});
```

## What agents get wrong without the skill

- Marking the order paid straight from `req.body`, so a forged POST "pays" for free.
- No deduplication, so a PSP retry delivers the product twice.
- Comparing amounts as floats, or not comparing them at all.
- Returning 500 on a duplicate, which makes the PSP retry forever.

Install the full skill, payload generator included:

```bash
npx skills add Sal-zinho/skillforge
```
