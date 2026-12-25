# How to make Baileys reconnect without asking for a QR code

> Brazil bonus guide, from the [`whatsapp-baileys-bot`](../skills/whatsapp-baileys-bot/SKILL.md) skill.

A Baileys bot that asks for a fresh QR code after every restart is not a pairing problem, it is a session-storage problem. The credentials live in memory or in a folder that gets wiped, so every deploy looks like a brand-new device to WhatsApp.

## The fix: persist the auth state

1. **Store credentials on disk (or in your database), never only in memory.** Use Baileys' multi-file auth state pointed at a persistent directory, and treat that directory like a secret: it is a logged-in session.
2. **Save on every update.** Listen to `creds.update` and persist immediately; a crash between pairing and the first save loses the session.
3. **Keep the directory across deploys.** On a VPS that means a path outside the release folder. In a container it means a mounted volume. If your platform has an ephemeral filesystem, store the auth state in a database instead.
4. **Never commit the session folder.** Add it to `.gitignore` before the first commit. A leaked session is a leaked account.

## Reconnect with backoff, not in a loop

```ts
sock.ev.on("connection.update", ({ connection, lastDisconnect }) => {
  if (connection === "close") {
    const status = (lastDisconnect?.error as any)?.output?.statusCode;
    const loggedOut = status === DisconnectReason.loggedOut;
    if (loggedOut) {
      // Session is dead: clear stored auth and pair again deliberately.
      // Do NOT auto-reconnect, WhatsApp will keep rejecting it.
    } else {
      // Transient drop: reconnect with exponential backoff + jitter,
      // reusing the same persisted auth state. No QR needed.
      scheduleReconnect(backoffMs());
    }
  }
});
```

## The two failure modes to tell apart

- **Transient disconnect** (network, restart, `connectionLost`): reconnect with the same persisted credentials. No QR, no drama.
- **Logged out** (`DisconnectReason.loggedOut`, usually because the session was removed from the phone or invalidated): reconnecting will never work. Clear the stored auth and pair again on purpose, with a human scanning the QR.

Agents without the skill mix these up: they either loop reconnects against a dead session forever, or throw away a healthy session and demand a QR on every restart.

Install the full skill:

```bash
npx skills add Sal-zinho/skillforge
```
