---
name: whatsapp-baileys-bot
description: Creates, fixes, and maintains a WhatsApp bot with Baileys in Node.js — pairing, persistent session, commands, stickers (figurinhas), and reconnection. Use when the user asks for a WhatsApp bot, stickers, answering a command on WhatsApp, or pastes a Baileys connection error (405, 408, 428, Connection closed).
license: MIT
---

# WhatsApp bot with Baileys

A working bot with pairing, a persistent session, commands, and automatic reconnection, without falling into the traps that kill bots in production.

## Before you start

- Node.js 20+ and a WhatsApp number for the bot. Warn the user: Baileys is an unofficial library, and there is a risk of the number being banned. Use a separate number, never the main personal one.
- Decide where the bot will run: an always-on PC, a VPS, or a service. A WhatsApp bot needs a process alive 24/7; if the machine sleeps, the bot sleeps.

## Step by step

1. Install and pin the version that pairs. New Baileys versions sometimes break pairing; if the pairing code never completes, test the previous stable version before blaming the code.

```bash
npm init -y
npm install @whiskeysockets/baileys qrcode-terminal pino
```

2. Persistent session with `useMultiFileAuthState` in its own folder, for example `session/`. That folder is the bot's login: never delete it, never commit it, put it in `.gitignore`. Losing the folder means pairing again.

3. Pairing: offer both paths, QR code in the terminal and the 8-character code (`requestPairingCode`). The code expires fast; generate a new one on each attempt and show it right away.

4. Handle `connection.update` in full:
   - `open`: log the connected number. That line is what proves the bot is alive.
   - `close`: read the error's `statusCode`. `loggedOut` (401) means an invalid session, only fixed by pairing again. The rest call for reconnection with increasing waits (backoff), never a tight loop.
   - Error 405 is usually a temporary WhatsApp block against the session or IP. Restarting in a loop does not help: wait, and it comes back on its own with the saved session. Deleting the session in this case only makes it worse.
   - Error 408 is a handshake timeout, generally transient. Reconnect once and check the log.

5. Commands: listen to `messages.upsert`, ignore the bot's own messages (`fromMe`) outside the chat with itself, and reply only to commands with a clear prefix, for example `!help`, `!s`. Without a prefix, the bot answers normal conversation and becomes spam.

6. Stickers (figurinhas, as they are called in Brazil): convert to 512x512 WebP with ffmpeg. Static up to 100 KB, animated up to 500 KB and at most 10 seconds. Fill the square by cropping the edges instead of leaving bars, and ensure an alpha channel (`format=rgba`) before any pad, otherwise transparency becomes a black background.

7. Running 24/7: use a real supervisor (systemd on Linux, PM2 or a service on Windows) with automatic restart. If the environment wipes system files on reboot, as some VMs do with `/etc`, keep a copy of the service unit inside the project and a script or watcher that restores it.

## Pitfalls

- **"The bot started" is not "the bot connected".** A live process looping on error 405 looks healthy in `systemctl status`. Only trust the open-connection line in the log, or a test message answered.
- **A session in a temporary folder disappears.** `/tmp` is cleaned without warning in many environments. The session lives in the project folder, with a backup.
- **Replying to itself in a loop.** Without filtering `fromMe` and without a command prefix, the bot ends up in an endless conversation with itself or with another bot.
- **Large media stalls sending.** Unconverted video blows past limits and timeouts. Convert and cap duration and size before sending, and have a plan B: if the animated version fails, send the static one with a short note.

## Final checklist

- [ ] Log shows an open connection with the bot's number
- [ ] Test command answered from another number
- [ ] Session folder outside git and backed up
- [ ] Supervisor restarts the bot on its own and it reconnects without pairing again
