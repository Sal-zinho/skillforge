---
name: brazil-online-store
description: Builds and fixes a Brazilian online store, mainly for digital products, with a catalog, checkout, server-side orders, and recorded delivery. Use when the user asks for an online store, catalog, checkout, automatic delivery, an orders panel, or a product that will not open.
license: MIT
---

# Brazilian online store

A store that actually sells: a clear catalog, frictionless checkout, orders recorded on the server, and delivery that does not depend on anyone's memory.

## Before you start

- Define what is being sold with an exact name. A digital product's name makes a promise: a top-up is a top-up, a ready-made account is a ready-made account, access is access. A name that mixes things up creates disappointed buyers and refunds.
- Define delivery: automatic, manual, or mixed, and the timeframe for each, written on the product page before purchase.
- Final price on screen, no surprises at checkout. If there is a fee, it shows up beforehand.

## Step by step

1. Catalog with search and categories that make sense to the buyer, not the supplier. Each product with its own image, price, exactly what it delivers, and timeframe.
2. A product page or panel that always opens. Test by clicking a real product, on mobile and desktop, after every deploy. A store that is up with a product erroring out is a closed store with the window display lit.
3. Short checkout: minimal identification, payment (Pix is the standard in Brazil), and a clear confirmation of what happens after payment and how long it takes.
4. Order saved on the server at the moment of purchase, linked to the logged-in user. An order that only exists in the customer's browser does not exist for support, does not exist when they switch devices, and does not exist in a dispute.
5. Customer panel with their orders and the status of each one. A separate admin panel, genuinely protected on the server, not just hidden in the interface.
6. Recorded delivery: what was delivered, when, and through which channel. A key, access, or file delivered without a record becomes an argument with no proof.
7. Visible support in the store, with a channel someone actually answers and honest hours.

## Pitfalls

- **Reseller price on the storefront.** If you buy from a supplier to resell, the store price is your selling price, with the margin checked product by product. A zero or negative margin hidden in the catalog only shows up when it sells.
- **Automating purchases without a guardrail.** An integration that buys from the supplier automatically needs a margin guardrail and a balance checked beforehand. Without a guardrail, a wrong price at the supplier becomes a loss at scale.
- **A deploy that silently breaks the store.** After publishing, click through the whole flow: open a product, go to checkout, simulate an order. A green deploy status does not prove the store works.
- **Cropped or generic product image.** An image with the service's official branding and the offer text, in the aspect ratio the grid uses. A thumbnail cropping the product name kills trust.

## Final checklist

- [ ] Product opens, checkout completes, and the order appears on the server
- [ ] Price and delivery timeframe clear before payment
- [ ] Margin checked on every product
- [ ] Flow tested on mobile after the deploy
