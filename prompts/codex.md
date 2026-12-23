# Codex prompt — PalmModding website

You are working in PalmModding/PalmModding.github.io, a static GitHub Pages site
(professional dark theme, assets/style.css) for PalmModding Farming Simulator mods
(PC and console): 2015 Ford F450 truck and gooseneck trailer.

Pages: index, mods, truck, trailer, downloads, docs, integrations, upload,
profile, about, contact, login, signup, auth-callback.

Rules:
- Keep it static: no build step, no fake login, no fake file storage.
- Login is GitHub OAuth only (assets/auth-config.js, clientId placeholder,
  backend token exchange; never commit a Client Secret).
- Uploads go through GitHub Issues (mod submission) or GitHub Releases.
- Integrations lists up to 10 PalmModding repos from the GitHub API.
- Keep navigation consistent on every page; preserve the dark green theme.
- Verify links, image paths (assets/truck/, assets/trailer/), and that
  https://palmmodding.github.io/ loads after changes.

Task: <describe the change here>
