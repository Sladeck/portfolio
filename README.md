<p align="center">
  <a href="https://gmmoulin.com"><img src="public/logo.svg" width="180" alt="MG"></a>
</p>

<h1 align="center">gmmoulin.com</h1>

<p align="center">
  The portfolio of Guillaume Moulin, freelance full-stack engineer based in France.
</p>

<p align="center">
  <a href="https://gmmoulin.com"><b>See it live</b></a> ·
  <a href="https://gmmoulin.com/projects">Projects</a> ·
  <a href="https://gmmoulin.com/contact">Contact</a> ·
  <a href="https://gmmoulin.com/fr">En français</a>
</p>

<a href="https://gmmoulin.com">
  <img src="docs/images/home.webp" alt="The home page, styled as a gold and green terminal: name, short introduction and contact buttons on the left, services and toolset on the right.">
</a>

I build, secure and take over web products for startups and growing teams. This is the code of my
site, where I present my work and how to reach me. Its look comes from computer terminals,
Warhammer 40k and old cathode-ray TVs, [as explained here](https://gmmoulin.com/inspiration).

## Projects on the site

Each one has a case study covering the goal, my role and the result.

| Case study | What it is | Links |
|---|---|---|
| [ax3](https://gmmoulin.com/projects/ax3) | A marketing platform based on neuroscience | [Site](https://ax3.io) |
| [GUIdance](https://gmmoulin.com/projects/guidance) | An open-source Claude plugin with design rules and their sources | [Code](https://github.com/Sladeck/GUIdance) |
| [PortKeep](https://gmmoulin.com/projects/portkeep) | A desktop app to manage local dev servers from one list | [Site](https://portkeep.gmmoulin.com) · [Code](https://github.com/Sladeck/PortKeep) |
| [Hikari Atlas](https://gmmoulin.com/projects/hikari-atlas) | Japan drawn with light from real scientific data | [Site](https://hikari-atlas.com) · [Code](https://github.com/Sladeck/hikari-atlas) |
| [Manzanita](https://gmmoulin.com/projects/manzanita) | The site of the company behind ax3 | [Site](https://mnzt.io) |
| [The Obsidian Table](https://gmmoulin.com/projects/the-obsidian-table) | My reviews of restaurants around the world | [Site](https://the-obsidian-table.com) · [Code](https://github.com/Sladeck/TheObsidianTable) |
| [cominauv](https://gmmoulin.com/projects/cominauv) | A site for an amethyst quarry, now offline | |

## Features

- **English and French.** Every page exists in both languages, and the home page opens in the
  visitor's own.
- **Live GitHub data.** The changelog lists my latest public commits, and open-source projects can
  show their current stars and forks.
- **A contact form that resists spam**, with a hidden trap field, a minimum fill time and a limit per
  address.
- **Strict security headers**, including a Content Security Policy with a new nonce on every request.
- **Reduced motion.** The animations respect the visitor's system setting.

## Built with

| | |
|---|---|
| Site | [Next.js](https://nextjs.org) 16, [React](https://react.dev) 19, TypeScript |
| Styles | Plain CSS, with no UI library |
| Email | [Resend](https://resend.com), for the contact form |
| Hosting | Docker and Traefik on my own server, behind Cloudflare |

## Where things are

```text
src/app/
├── [[...slug]]/   English pages
├── fr/            French pages
├── api/           Contact form and GitHub data
├── components/    Sections of the site, each with its CSS
├── hooks/         Routing, language and GitHub counts
└── i18n/          Texts, projects and routes
src/proxy.ts       Language detection and Content Security Policy
public/            Images and logos
```

## Contact

Have a project in mind? [Write to me on the site](https://gmmoulin.com/contact), or find me on
[LinkedIn](https://linkedin.com/in/gmmoulin).

## Rights

© Guillaume Moulin. All rights reserved.

This is my personal portfolio, not a template. The code is public so you can see how I work, but the
design, the texts and the code may not be copied, reused or republished, in whole or in part,
without my written permission. Project names, logos and other third-party material belong to their
owners.

The projects listed above with a Code link have their own licences, in their own repositories.
