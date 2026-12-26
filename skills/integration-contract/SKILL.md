---
name: integration-contract
description: Define and verify the API, SDK, webhook, or callback contract of an external service before integrating it. Use when the user asks to connect a provider or deal with format, signature, timeout, duplication, or out-of-order events. Not for explaining an API without an implementation.
license: MIT
---

# Integration contract

## Nail down the contract before implementing

1. Locate the existing integration, the SDK version in the manifest/lockfile, and the official documentation for that version. Identify who calls whom and how credentials are provided, without reading or copying their values.
2. Write down a short table: **operation | input and unit | output and success condition | recoverable error | permitted effect**. Include authentication, test environment, date/currency format, and event version where relevant. Don't invent fields, statuses, or guarantees.
3. Keep provider translation separate from business rules. Validate data at the boundary, and only then convert it to the project's model. Use fixed, anonymized example values; don't copy a real payload with private data into fixtures.

## Treat repetition as a normal scenario

- **Webhook:** validate the signature using the official mechanism over the body format the provider requires, before trusting the payload. For effects that must not repeat, use a stable, persistent identifier and enforce uniqueness in storage. Mark and apply the effect together in a transaction where appropriate; for asynchronous effects, acknowledge receipt only after persisting durably. Don't promise exactly-once delivery.
- **Ordering:** if the provider can deliver out of order, prevent state regression or consult the source of truth as the contract dictates. Distinguishing the event ID from the resource ID avoids confusing different notifications about the same object.
- **Outbound API:** set a timeout. Only retry transient errors when the operation is safe to repeat or the provider supports an idempotency key. Respect the service's backoff signal and cap the number of attempts. Don't repeat a charge after a timeout just because you got no response.
- **Diagnostics:** log the correlation identifier, operation, latency, and error category. Don't include credentials, signatures, sensitive bodies, or unnecessary personal data.

## Minimum proof before calling it done

Test success, invalid authentication or rejected signature, timeout, duplication, and a stale event where applicable. Validate in the official sandbox if one is available; distinguish a local fixture from a real call. Hand over the contract, the results per case, and what depends on a credential or authorization.

**Example:** a provider confirms the same event twice. The system responds according to the contract on both attempts, but persists only one transition and schedules a single delivery.

Sources (examples from one provider, not universal rules): [Stripe: webhooks](https://docs.stripe.com/webhooks) and [Stripe: idempotent requests](https://docs.stripe.com/api/idempotent_requests).
