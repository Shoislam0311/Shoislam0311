<!-- profile readme · live cards: github-readme-streak-stats + github-readme-activity-graph · snake: .github/workflows/snake.yml -->

<div align="center">

<img src="./assets/reference/innng/profile-wide.webp" alt="Anime-style illustration banner" />

<h3>Showaib Islam</h3>

<a href="https://github.com/Shoislam0311"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=14&pause=1800&color=7A57DC&center=true&vCenter=true&width=520&lines=aniraku%3A+anime+for+web+%2B+android;trk0%3A+ad-free+music+for+android" alt="Typing animation" /></a>

<a href="https://github.com/Shoislam0311"><img src="https://komarev.com/ghpvc/?username=Shoislam0311&style=flat-square&color=18181B&abbreviated=true&label=visitors" alt="visitor count" /></a>
<img src="https://img.shields.io/badge/Patuakhali%2C%20Bangladesh-GMT%2B6-18181B?style=flat-square" alt="Patuakhali, Bangladesh · GMT+6" />

</div>

## About

Open-source developer from Bangladesh, building tools that stay free to use. I maintain [Aniraku](https://www.aniraku.tech/), an anime streaming platform for web and Android, and [TrK0](https://github.com/Shoislam0311/TrK0), an ad-free music player for Android.

- **Aniraku** — a React web app, an Expo Android client, a Go service layer, and a self-hosted AniList metadata mirror.
- **TrK0** — a Rust engine behind a React Native shell, with no server: streams, downloads, lyrics, and library stay on-device.
- **Focus** — Rust, Go, TypeScript, GraphQL.
- **Learning** — system design and fewer dependencies.

## Projects

### Aniraku

- **[Aniraku](https://github.com/Aniraku/Aniraku)** <a href="https://github.com/Aniraku/Aniraku"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku stars" /></a><br />
  Web app for anime streaming: catalog, schedules, playback, watch history, ratings, and comments. `React` `Vite` `Apollo` `Supabase`
- **[Aniraku-App](https://github.com/Aniraku/Aniraku-App)** <a href="https://github.com/Aniraku/Aniraku-App/releases"><img src="https://img.shields.io/github/v/release/Aniraku/Aniraku-App?style=flat-square&label=release&labelColor=18181B&color=6D4FD6" alt="Aniraku-App latest release" /></a> <a href="https://github.com/Aniraku/Aniraku-App/releases"><img src="https://img.shields.io/github/downloads/Aniraku/Aniraku-App/total?style=flat-square&label=downloads&labelColor=18181B&color=6D4FD6" alt="Aniraku-App downloads" /></a> <a href="https://github.com/Aniraku/Aniraku-App"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku-App?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku-App stars" /></a><br />
  Android client: native playback, offline downloads, provider fallback, AniList/MAL sync. `Expo` `React Native`
- **[Aniraku-Backend](https://github.com/Aniraku/Aniraku-Backend)** <a href="https://github.com/Aniraku/Aniraku-Backend"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku-Backend?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku-Backend stars" /></a><br />
  Go service layer: auth, catalog, episode metadata, provider fan-out, and an allowlisted media proxy. `Go` `Chi` `Supabase`
- **[Anilist-Mirror](https://github.com/Shoislam0311/anilist-offline-db)** <a href="https://github.com/Shoislam0311/anilist-offline-db"><img src="https://img.shields.io/github/stars/Shoislam0311/anilist-offline-db?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Anilist-Mirror stars" /></a><br />
  Offline AniList database behind a drop-in GraphQL API with no rate limits, updated twice daily. `Node.js` `GraphQL` `SQLite`

### TrK0

- **[TrK0](https://github.com/Shoislam0311/TrK0)** <a href="https://github.com/Shoislam0311/TrK0/releases"><img src="https://img.shields.io/github/v/release/Shoislam0311/TrK0?style=flat-square&label=release&labelColor=18181B&color=D71921" alt="TrK0 latest release" /></a> <a href="https://github.com/Shoislam0311/TrK0/releases"><img src="https://img.shields.io/github/downloads/Shoislam0311/TrK0/total?style=flat-square&label=downloads&labelColor=18181B&color=D71921" alt="TrK0 downloads" /></a><br />
  Ad-free, serverless music player for Android: 320 kbps sources, downloads, synced lyrics, on-device library. `Rust` `React Native` `UniFFI`

## Architecture

### System Overview

Aniraku is a client–server platform; TrK0 has no server and runs its whole engine on the device.

```text
Client        Aniraku Web (React · Vite) · Aniraku-App (Expo)
              │
              ▼
Service       Aniraku-Backend (Go · chi)
              ├── auth        Supabase JWT + JWKS
              ├── catalog     Anilist-Mirror · GraphQL
              ├── episodes    AniZip ↔ TMDB
              ├── streaming   provider fan-out → verify
              ├── proxy       allowlisted media gateway
              └── account     Supabase Postgres + RLS
```

```text
App           TrK0 (React Native · Expo)
              │  UniFFI (Kotlin · Swift)
              ▼
Engine        trk0-core (Rust)
              ├── InnerTube         search · browse · signed-in playback
              ├── trk0-sources      JioSaavn 320 kbps · Audius · SoundCloud
              ├── trk0-crypto       stream signature + decipher
              ├── trk0-recognition  on-device fingerprinting + VAD
              └── on-device         SQLite cache · downloads · lyrics
```

### Module Layout

Key codebases, by directory:

```text
trk0/crates
├── trk0-core         innertube, playback, lyrics, downloads, sqlite cache
├── trk0-sources      jiosaavn 320k, audius, soundcloud
├── trk0-crypto       stream signature + decipher
├── trk0-recognition  on-device fingerprinting + VAD
└── trk0-uniffi       kotlin + swift bindings

aniraku-backend/internal
├── api               chi router, v1 handlers
├── auth              jwks, jwt middleware
├── config            config loading
├── core              models + errors
├── metadata          anilist client
├── netguard          outbound http, ssrf guard
├── streaming         provider resolvers
└── tmdb              search + mal fallback
```

## Stack

<div align="center">

**Web & Data**

<a href="https://www.typescriptlang.org/"><img src="https://skillicons.dev/icons?i=ts" width="48" alt="TypeScript" /></a>
<a href="https://react.dev/"><img src="https://skillicons.dev/icons?i=react" width="48" alt="React" /></a>
<a href="https://vite.dev/"><img src="https://skillicons.dev/icons?i=vite" width="48" alt="Vite" /></a>
<a href="https://tailwindcss.com/"><img src="https://skillicons.dev/icons?i=tailwind" width="48" alt="Tailwind CSS" /></a>
<a href="https://nodejs.org/"><img src="https://skillicons.dev/icons?i=nodejs" width="48" alt="Node.js" /></a>
<a href="https://graphql.org/"><img src="https://skillicons.dev/icons?i=graphql" width="48" alt="GraphQL" /></a>
<a href="https://supabase.com/"><img src="https://skillicons.dev/icons?i=supabase" width="48" alt="Supabase" /></a>
<a href="https://www.postgresql.org/"><img src="https://skillicons.dev/icons?i=postgres" width="48" alt="PostgreSQL" /></a>

<br />

**Systems & Tooling**

<a href="https://www.rust-lang.org/"><img src="https://skillicons.dev/icons?i=rust" width="48" alt="Rust" /></a>
<a href="https://go.dev/"><img src="https://skillicons.dev/icons?i=go" width="48" alt="Go" /></a>
<a href="https://www.python.org/"><img src="https://skillicons.dev/icons?i=python" width="48" alt="Python" /></a>
<a href="https://www.docker.com/"><img src="https://skillicons.dev/icons?i=docker" width="48" alt="Docker" /></a>
<a href="https://git-scm.com/"><img src="https://skillicons.dev/icons?i=git" width="48" alt="Git" /></a>
<a href="https://github.com/features/actions"><img src="https://skillicons.dev/icons?i=githubactions" width="48" alt="GitHub Actions" /></a>
<a href="https://vercel.com/"><img src="https://skillicons.dev/icons?i=vercel" width="48" alt="Vercel" /></a>
<a href="https://www.linux.org/"><img src="https://skillicons.dev/icons?i=linux" width="48" alt="Linux" /></a>

</div>

## Activity

<div align="center">

<!-- rendered live on each view; no scheduled rebuild -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=0B0A0C&border=241C28&stroke=241C28&ring=FF4D57&fire=FF4D57&currStreakNum=F2F2F0&sideNums=F2F2F0&currStreakLabel=FF4D57&sideLabels=F2F2F0&dates=8B8694&disable_animations=true&card_width=720&card_height=190" />
  <source media="(prefers-color-scheme: light)" srcset="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=F2F2F0&border=E4E1DB&stroke=D9D5CE&ring=D71921&fire=D71921&currStreakNum=0B0A0C&sideNums=0B0A0C&currStreakLabel=D71921&sideLabels=0B0A0C&dates=6B6660&disable_animations=true&card_width=720&card_height=190" />
  <img width="720" src="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=0B0A0C&border=241C28&stroke=241C28&ring=FF4D57&fire=FF4D57&currStreakNum=F2F2F0&sideNums=F2F2F0&currStreakLabel=FF4D57&sideLabels=F2F2F0&dates=8B8694&disable_animations=true&card_width=720&card_height=190" alt="Contribution streaks: total contributions, current streak, longest streak" />
</picture>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=0B0A0C&color=8B8694&title_color=F2F2F0&line=FF4D57&point=A78BFA&area=true&area_color=D71921&border_color=241C28&radius=16&hide_border=true&days=30" />
  <source media="(prefers-color-scheme: light)" srcset="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=F2F2F0&color=6B6660&title_color=0B0A0C&line=D71921&point=6D4FD6&area=true&area_color=D71921&border_color=E4E1DB&radius=16&hide_border=true&days=30" />
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=0B0A0C&color=8B8694&title_color=F2F2F0&line=FF4D57&point=A78BFA&area=true&area_color=D71921&border_color=241C28&radius=16&hide_border=true&days=30" alt="Contribution activity over the last 30 days" />
</picture>

</div>

## Links

<div align="center">

<a href="https://www.aniraku.tech/"><img src="https://img.shields.io/badge/aniraku.tech-6D4FD6?style=flat-square" alt="aniraku.tech" /></a>
<a href="https://discord.gg/kFqj9R9Ft"><img src="https://img.shields.io/badge/discord-6D4FD6?style=flat-square&logo=discord&logoColor=white" alt="Discord" /></a>
<a href="https://open.spotify.com/playlist/4Yc7qGDZ0v1WICx1d0rHjx"><img src="https://img.shields.io/badge/spotify-6D4FD6?style=flat-square&logo=spotify&logoColor=white" alt="Spotify" /></a>
<a href="https://x.com/sho_islam0311"><img src="https://img.shields.io/badge/x-6D4FD6?style=flat-square&logo=x&logoColor=white" alt="X" /></a>
<a href="https://www.instagram.com/sho.islam0311/"><img src="https://img.shields.io/badge/instagram-6D4FD6?style=flat-square&logo=instagram&logoColor=white" alt="Instagram" /></a>
<a href="https://www.threads.com/@sho.islam0311"><img src="https://img.shields.io/badge/threads-6D4FD6?style=flat-square&logo=threads&logoColor=white" alt="Threads" /></a>
<a href="mailto:sho.islam0311@gmail.com"><img src="https://img.shields.io/badge/email-6D4FD6?style=flat-square&logo=gmail&logoColor=white" alt="Email" /></a>

</div>

<div align="center">

<!-- contribution snake, rebuilt every 6 hours by .github/workflows/snake.yml -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake.svg" />
  <img src="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake.svg" alt="Contribution snake animation" />
</picture>

<br />

<img src="./assets/reference/elliottophellia/bottom-banner.webp" alt="Anime-style illustration footer" />

</div>
