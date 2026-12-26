---
name: deploy-vercel
description: Publishes a site or app on Vercel and fixes problems with deploys, environment variables, domains, serverless functions, and cron. Use when the user asks for a deploy, a site is down, or there is an error after publishing.
license: MIT
---

# Deploying to Vercel without traps

Site live, the right variables in the right environment, and verification by clicking through the real site, not just looking at the deploy status.

## Step by step

1. Before publishing, run the build locally. A build error on Vercel with a truncated log costs more time than the same error in your terminal.
2. Environment variables: register them in the dashboard or CLI, separating production and preview when the values differ. After creating or changing a variable, redeploy: a new variable does not enter an old deploy.
3. Secrets only in server variables. A variable with a public prefix (such as `NEXT_PUBLIC_` or `VITE_`) goes to every visitor's browser. API keys, tokens, and `service_role` never get that prefix.
4. Custom domain: point the DNS as the dashboard asks, wait for propagation, and check the certificate. A domain frozen or expired at the registrar takes the whole site down with no error in the code at all; check the registration before debugging the application.
5. After the deploy, open the published site and click through the main flow: home page, an inner page, a form or checkout. A green deploy with a broken route is common when routing changes.

## Hobby plan limits that catch you by surprise

- Cron on Hobby runs at most once a day. Need a check every few minutes? Use an external scheduler calling your route, or another service.
- Serverless functions have duration and response size limits. A long process does not belong in a function; break it into steps or move it to a worker.
- The number of functions per project is limited. A single router with a route parameter (`/api/app?r=action`) saves functions as the project grows.
- Deployment protection can leave the site asking visitors to log in. If the site is public, check that setting after creating the project.

## Pitfalls

- **"Works locally, breaks published."** It is almost always a missing variable, a variable only in preview, or a file that did not make it into git. Compare the environments before touching the code.
- **Cache serving an old version.** After publishing a fix, test with a hard reload and, if possible, in a private tab or on another device. A user reporting an already-fixed bug is usually cache.
- **The log is the source of truth.** A function failing in production: open the function's log in the dashboard and read the real error before guessing at the cause.

## Final checklist

- [ ] Local build passes and the deploy completed
- [ ] Variables checked in production, with no secret carrying a public prefix
- [ ] Site opened and main flow clicked through after the deploy
- [ ] Domain and certificate valid, if there is a custom domain
