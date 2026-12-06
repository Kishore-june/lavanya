# Lavanya – A Little Something For You

Cinematic 8-scene birthday experience: React + TypeScript + Vite + Motion + Tailwind v4. No backend, no email, no secrets.

## Run
```bash
npm install
npm run dev        # develop
npm run build      # production build (type-checks first)
```

## Make it yours
- **Music:** plays by default (browsers start it on her first tap). Replace `public/audio/background-music.mp3` to use your own track.
- The experience has 7 scenes: welcome, birthday, poem, games, appreciation, meet planner, final surprise.

## Meet planner (no email)
She picks date, time, activity, optional place and message, reviews, then taps **Let's Plan! ✨**. The details are shared through her phone's share sheet (where supported) or copied to the clipboard, and she sends them to you herself. The success screen only appears after the details were really shared or copied; if copying is blocked she gets the text to copy by hand. It always says this is a preferred plan, not a confirmed appointment.

## Deploy to GitHub Pages
1. Create a repository and push this folder to `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. The *Deploy to GitHub Pages* workflow builds and publishes `[https://<user>.github.io/<repo>/](https://kishore-june.github.io/lavanya/)`.
4. Test on your phone, then send her the link. After the birthday: Settings → Pages → unpublish, or delete the repo.

**Privacy:** a public repository exposes every file, including her photos. Prefer a private repository (Pages on private repos needs a paid GitHub plan). The site is set to `noindex`, but anyone with the link can open it, so take it down afterwards. There are no secrets in this project.
