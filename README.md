# 🌴 PalmModding

Official PalmModding website — Farming Simulator mods for PC and console.

**Live site:** https://palmmodding.github.io/

Pages: Home, Mods, Truck (2015 Ford F450), Trailer (gooseneck), Downloads,
Docs, Integrations (up to 10 org repos via GitHub API), Upload a Mod,
Profile, About, Contact, Log in / Sign up (GitHub OAuth).

## GitHub OAuth setup
1. PalmModding org → Settings → Developer settings → OAuth Apps → New OAuth App.
2. Homepage: https://palmmodding.github.io/  Callback: https://palmmodding.github.io/auth-callback.html
3. Put the Client ID in assets/auth-config.js (placeholder included).
4. Deploy a backend for token exchange (Client Secret stays server-side; never commit it).

## Uploads
No fake storage: mod submissions use GitHub Issues
(.github/ISSUE_TEMPLATE/mod_submission.md); downloads use GitHub Releases.

## AI prompts
- prompts/codex.md
- prompts/gemini.md
