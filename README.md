<!-- profile readme · live cards: streak-stats + activity-graph · snake: .github/workflows/snake.yml -->

<div align="center">

<img src="./assets/reference/innng/profile-wide.webp" alt="Illustration banner" />

<h3>Showaib Islam</h3>

<a href="https://github.com/Shoislam0311"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=14&pause=1800&color=7A57DC&center=true&vCenter=true&width=520&lines=aniraku%3A+anime+for+web+%2B+android;trk0%3A+ad-free+music+for+android" alt="Typing animation" /></a>

<a href="https://github.com/Shoislam0311"><img src="https://komarev.com/ghpvc/?username=Shoislam0311&style=flat-square&color=26232B&abbreviated=true&label=visitors" alt="Profile visitors" /></a>
<img src="https://img.shields.io/badge/Patuakhali%2C%20Bangladesh-GMT%2B6-26232B?style=flat-square" alt="Patuakhali, Bangladesh · GMT+6" />

</div>

## About

Open-source developer from Bangladesh, building anime and music software that stays free to use.

- **Aniraku** — an anime streaming platform: a React web app, an Expo Android client, a Go backend, and an offline AniList GraphQL mirror.
- **TrK0** — an ad-free music player for Android: a Rust engine behind a React Native shell, with no server; streaming, downloads, lyrics, and library stay on the device.
- **Focus** — Rust, Go, TypeScript, and GraphQL, with an emphasis on media pipelines and on-device engines.
- **Approach** — on-device engines where possible, self-hosted services where needed, minimal dependencies.

## Projects

Two products, five repositories — all open source.

### Aniraku Web

<p>
  <a href="https://github.com/Aniraku/Aniraku"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku stars" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects/aniraku-web-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/projects/aniraku-web-light.webp" />
  <img src="./assets/projects/aniraku-web-light.webp" alt="Aniraku web app: genre tiles and the Top Airing catalog" />
</picture>

The React web client: discovery, schedules, playback, watch history, ratings, bookmarks, comments, and recommendations. Installs as a PWA and ships with Dark, AniList, and Catppuccin themes.

**Links** — [aniraku.tech](https://www.aniraku.tech/) · [Source](https://github.com/Aniraku/Aniraku)  
**Stack** — React, Vite, Apollo, Tailwind CSS, Supabase, GraphQL

### Aniraku-App

<p>
  <a href="https://github.com/Aniraku/Aniraku-App/releases/latest"><img src="https://img.shields.io/github/v/release/Aniraku/Aniraku-App?style=flat-square&label=release&labelColor=18181B&color=6D4FD6" alt="Aniraku-App latest release" /></a>
  <a href="https://github.com/Aniraku/Aniraku-App/releases"><img src="https://img.shields.io/github/downloads/Aniraku/Aniraku-App/total?style=flat-square&label=downloads&labelColor=18181B&color=6D4FD6" alt="Aniraku-App total downloads" /></a>
  <a href="https://github.com/Aniraku/Aniraku-App"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku-App?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku-App stars" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects/aniraku-app-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/projects/aniraku-app-light.webp" />
  <img src="./assets/projects/aniraku-app-light.webp" alt="Aniraku for Android: Home, Search, and Episode schedule screens" />
</picture>

The Android client: AniSkip, multi-provider playback with quality selection, subtitle controls, and offline downloads. No ads, no tracking, and no sign-up wall.

**Links** — [Android site](https://aniraku.github.io/Aniraku-App/) · [Source](https://github.com/Aniraku/Aniraku-App) · [Releases](https://github.com/Aniraku/Aniraku-App/releases)  
**Stack** — Expo, React Native, TypeScript, Supabase

### Aniraku-Backend

<p>
  <a href="https://github.com/Aniraku/Aniraku-Backend"><img src="https://img.shields.io/github/stars/Aniraku/Aniraku-Backend?style=flat-square&label=stars&labelColor=18181B&color=6D4FD6" alt="Aniraku-Backend stars" /></a>
</p>

The Go API behind both clients, shipped as one binary: Supabase JWT verification over JWKS, catalog data from AniList, AniZip, and TMDB, provider fan-out for playback with verification and fallback, and an allowlisted media proxy with an SSRF guard. Account data lives in Supabase Postgres with row-level security.

**Links** — [Source](https://github.com/Aniraku/Aniraku-Backend) · [AniList Offline DB](https://github.com/Shoislam0311/anilist-offline-db)  
**Stack** — Go, Chi, Supabase, AniList GraphQL, TMDB, AniZip

### TrK0

<p>
  <a href="https://github.com/Shoislam0311/TrK0/releases/latest"><img src="https://img.shields.io/github/v/release/Shoislam0311/TrK0?style=flat-square&label=release&labelColor=18181B&color=D71921" alt="TrK0 latest release" /></a>
  <a href="https://github.com/Shoislam0311/TrK0/releases"><img src="https://img.shields.io/github/downloads/Shoislam0311/TrK0/total?style=flat-square&label=downloads&labelColor=18181B&color=D71921" alt="TrK0 total downloads" /></a>
  <a href="https://github.com/Shoislam0311/TrK0"><img src="https://img.shields.io/github/stars/Shoislam0311/TrK0?style=flat-square&label=stars&labelColor=18181B&color=D71921" alt="TrK0 stars" /></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/projects/trk0-dark.webp" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/projects/trk0-light.webp" />
  <img src="./assets/projects/trk0-light.webp" alt="TrK0 interface previews: now playing with synced lyrics and the Audio Lab equalizer" />
</picture>

A serverless, ad-free music player for Android. JioSaavn at 320 kbps, Audius, SoundCloud, and an optional signed-in YouTube Music resolve on the device, alongside downloads, word-synced lyrics, Flow autoplay, and a 10-band EQ.

**Links** — [TrK0](https://github.com/Shoislam0311/TrK0) · [Website](https://shoislam0311.github.io/TrK0/) · [Releases](https://github.com/Shoislam0311/TrK0/releases)  
**Stack** — Rust, React Native, Expo, UniFFI, SQLite

## Architecture

Aniraku is a client–server platform behind one API. TrK0 has no server; its engine runs on the device.

### Aniraku Platform

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/architecture/aniraku-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/architecture/aniraku-light.svg" />
  <img src="./assets/architecture/aniraku-light.svg" alt="Aniraku platform map: Aniraku Web and Aniraku-App call Aniraku-Backend, which connects to Supabase, AniList, TMDB with AniZip, and streaming providers through a media proxy." />
</picture>

Web and Android share one API. The backend is the only component that talks to metadata sources and streaming providers, and every proxied request passes a host allowlist and SSRF guard.

### TrK0 Engine

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/architecture/trk0-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/architecture/trk0-light.svg" />
  <img src="./assets/architecture/trk0-light.svg" alt="TrK0 engine map: the TrK0 App calls the Rust workspace through UniFFI; YouTube Music and direct catalogs resolve on the device." />
</picture>

The React Native app calls the Rust workspace through UniFFI. Metadata, streams, downloads, lyrics, and cache stay on the device; nothing routes through a hosted TrK0 server.

## Project Layout

Key directories in the two largest codebases.

**TrK0**

```text
trk0/
├── apps/mobile            React Native + Expo client (MissingCore fork)
├── crates                 
│   ├── trk0-core          engine: innertube, playback, lyrics, downloads
│   ├── trk0-sources       jiosaavn 320k, audius, soundcloud
│   ├── trk0-crypto        stream signature + decipher helpers
│   ├── trk0-recognition   on-device audio recognition + VAD
│   └── trk0-uniffi        kotlin + swift bindings
├── brand                  identity masters and asset generators
└── reference              upstream porting reference
```

**Aniraku-Backend**

```text
aniraku-backend/
└── internal               
    ├── api                chi router + v1 handlers
    ├── auth               jwks, jwt middleware
    ├── config             config loading
    ├── core               models + errors
    ├── metadata           anilist client
    ├── netguard           outbound http, ssrf guard
    ├── streaming          provider resolvers
    └── tmdb               search + mal fallback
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
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=0B0A0C&border=241C28&stroke=241C28&ring=FF4D57&fire=FF4D57&currStreakNum=F2F2F0&sideNums=F2F2F0&currStreakLabel=FF4D57&sideLabels=F2F2F0&dates=8B8694&disable_animations=true&card_width=846&card_height=190" />
  <source media="(prefers-color-scheme: light)" srcset="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=F2F2F0&border=E4E1DB&stroke=D9D5CE&ring=D71921&fire=D71921&currStreakNum=0B0A0C&sideNums=0B0A0C&currStreakLabel=D71921&sideLabels=0B0A0C&dates=6B6660&disable_animations=true&card_width=846&card_height=190" />
  <img width="846" src="https://streak-stats.demolab.com/?user=Shoislam0311&hide_border=true&border_radius=16&background=F2F2F0&border=E4E1DB&stroke=D9D5CE&ring=D71921&fire=D71921&currStreakNum=0B0A0C&sideNums=0B0A0C&currStreakLabel=D71921&sideLabels=0B0A0C&dates=6B6660&disable_animations=true&card_width=846&card_height=190" alt="Contribution streak: total contributions, current streak, longest streak" />
</picture>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=0B0A0C&color=8B8694&title_color=F2F2F0&line=FF4D57&point=FF4D57&area=true&area_color=FF4D57&border_color=241C28&radius=16&hide_border=true&days=30" />
  <source media="(prefers-color-scheme: light)" srcset="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=F2F2F0&color=6B6660&title_color=0B0A0C&line=D71921&point=D71921&area=true&area_color=D71921&border_color=E4E1DB&radius=16&hide_border=true&days=30" />
  <img width="846" src="https://github-readme-activity-graph.vercel.app/graph?username=Shoislam0311&bg_color=F2F2F0&color=6B6660&title_color=0B0A0C&line=D71921&point=D71921&area=true&area_color=D71921&border_color=E4E1DB&radius=16&hide_border=true&days=30" alt="Contribution activity graph for the last 30 days" />
</picture>

</div>

## Links

<div align="center">

<a href="https://www.aniraku.tech/"><img src="https://img.shields.io/badge/aniraku.tech-26232B?style=flat-square&logo=googlechrome&logoColor=A78BFA" alt="aniraku.tech" /></a>
<a href="https://discord.gg/kFajq9R9Ft"><img src="https://img.shields.io/badge/Discord-26232B?style=flat-square&logo=discord&logoColor=5865F2" alt="Discord" /></a>
<a href="https://open.spotify.com/playlist/4Yc7qGDZ0v1WICx1d0rHjx"><img src="https://img.shields.io/badge/Spotify-26232B?style=flat-square&logo=spotify&logoColor=1DB954" alt="Spotify" /></a>
<a href="https://x.com/sho_islam0311"><img src="https://img.shields.io/badge/X-26232B?style=flat-square&logo=x&logoColor=white" alt="X" /></a>
<a href="https://www.instagram.com/sho.islam0311/"><img src="https://img.shields.io/badge/Instagram-26232B?style=flat-square&logo=instagram&logoColor=E4405F" alt="Instagram" /></a>
<a href="https://www.threads.com/@sho.islam0311"><img src="https://img.shields.io/badge/Threads-26232B?style=flat-square&logo=threads&logoColor=white" alt="Threads" /></a>
<a href="mailto:sho.islam0311@gmail.com"><img src="https://img.shields.io/badge/Email-26232B?style=flat-square&logo=gmail&logoColor=EA4335" alt="Email" /></a>

</div>

<div align="center">

<!-- contribution snake, rebuilt every 6 hours by .github/workflows/snake.yml -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake.svg" />
  <img src="https://raw.githubusercontent.com/Shoislam0311/Shoislam0311/output/github-contribution-grid-snake.svg" alt="Contribution snake animation" />
</picture>

<br />

<img src="./assets/reference/elliottophellia/bottom-banner.webp" alt="Illustration banner" />

</div>
