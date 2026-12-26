import type { Locale } from "./locale";

// ---------------------------------------------------------------------
// Locale-invariant project data: names, URLs, tech stack, image files.
// Localized prose lives in PROJECT_COPY further down, keyed by the same
// slug. A project only gets a detail page once it has copy in every
// locale (see hasCaseStudy) — the others stay link-out cards for now.
// ---------------------------------------------------------------------

export interface ProjectShot {
	/** Full-size WebP. Omit for a not-yet-captured placeholder frame. */
	src?: string;
	/** ~640w variant for the srcSet. */
	srcMobile?: string;
	/** Intrinsic pixel size, set as width/height attrs so the browser
	    reserves the right box before the file lands. Shots render at
	    their own aspect ratio, so these are not interchangeable. */
	width?: number;
	height?: number;
	mobileWidth?: number;
}

export interface ProjectMeta {
	slug: string;
	name: string;
	/** Light version, for the project's dark colour (project-colors.css).
	    Size in px on a /projects card, at the file's own ratio. */
	logo: { src: string; width: number; height: number };
	url: string;
	/** Category chip, resolved against dict.projects.badges. */
	badgeKey: "personal" | "platform" | "companySite" | "clientWork" | "openSource";
	repository?: string;
	/** No SSL on the live domain right now, so the link out is disabled. */
	offline?: boolean;
	years: string;
	/** Languages the project itself ships in, e.g. "EN / JP". */
	note: string;
	stack: string[];
	hero: ProjectShot;
	/** Extra screenshots below the build section. */
	gallery: ProjectShot[];
	/** Publicly listed on the project's own site. */
	clients?: string[];
	/** Show the GitHub repository's live star and fork counts. Only works
	    for repositories under github.com/Sladeck, written as GitHub does,
	    with no trailing slash (see api/github-stars). */
	showStars?: boolean;
}

export const PROJECTS: ProjectMeta[] = [
	{
		slug: "ax3",
		name: "ax3",
		logo: { src: "/projects/logos/ax3.svg", width: 67, height: 35 },
		url: "https://ax3.io",
		badgeKey: "platform",
		years: "2018 – 2026",
		note: "EN / JP",
		stack: [
			"PYTHON",
			"DJANGO",
			"POSTGRESQL",
			"NEXT.JS",
			"TYPESCRIPT",
			"REACT",
			"MUI",
			"SCSS",
			"STRIPE",
			"AWS S3",
			"OPENAI API",
			"GOOGLE IMAGEN",
			"CLOUDFLARE",
			"NGINX",
			"LINUX",
			"FIGMA",
			"JIRA",
		],
		hero: {
			src: "/projects/ax3.webp",
			srcMobile: "/projects/ax3-sm.webp",
			width: 1280,
			height: 700,
			mobileWidth: 640,
		},
		gallery: [
			{
				src: "/projects/ax3-demo.webp",
				srcMobile: "/projects/ax3-demo-sm.webp",
				width: 1280,
				height: 700,
				mobileWidth: 640,
			},
			{
				src: "/projects/ax3-brief.webp",
				srcMobile: "/projects/ax3-brief-sm.webp",
				width: 1280,
				height: 700,
				mobileWidth: 640,
			},
		],
		// As listed publicly on ax3.io.
		clients: [
			"CHIVAS",
			"COSMO",
			"DENTSU DIGITAL",
			"GENESIS HEALTHCARE",
			"HK EXPRESS",
			"IS BBDO",
			"JIMMY CHOO",
			"PERNOD RICARD",
			"YAMAGATA",
		],
	},
	{
		slug: "guidance",
		name: "GUIdance",
		logo: { src: "/projects/logos/guidance.webp", width: 156, height: 32 },
		// No site of its own: the repository is the product page, so the
		// detail page shows one link instead of two pointing at the same URL.
		url: "https://github.com/Sladeck/GUIdance",
		badgeKey: "openSource",
		repository: "https://github.com/Sladeck/GUIdance",
		showStars: true,
		years: "2026",
		note: "EN",
		stack: [
			"CLAUDE CODE",
			"AGENT SKILLS",
			"MARKDOWN",
			"WCAG 2.2",
			"DESIGN TOKENS",
			"EVALS",
		],
		// From the repository's README: there is no UI to screenshot, the
		// plugin works inside Claude, so this shows what it changes.
		hero: {
			src: "/projects/guidance-before-after-full.webp",
			srcMobile: "/projects/guidance-before-after-full-sm.webp",
			width: 1280,
			height: 802,
			mobileWidth: 640,
		},
		gallery: [],
	},
	{
		slug: "portkeep",
		name: "PortKeep",
		logo: { src: "/projects/logos/portkeep.svg", width: 149, height: 37 },
		url: "https://portkeep.gmmoulin.com",
		badgeKey: "openSource",
		repository: "https://github.com/Sladeck/PortKeep",
		showStars: true,
		years: "2026",
		note: "EN",
		stack: [
			"RUST",
			"TAURI",
			"TOKIO",
			"AXUM",
			"MCP",
			"JAVASCRIPT",
			"DOCKER",
			"GITHUB ACTIONS",
			"NGINX",
		],
		// The app's real interface, from the demo on its site: the projects
		// in it are made up.
		hero: {
			src: "/projects/portkeep.webp",
			srcMobile: "/projects/portkeep-sm.webp",
			width: 1280,
			height: 720,
			mobileWidth: 640,
		},
		gallery: [
			{
				src: "/projects/portkeep-find.webp",
				srcMobile: "/projects/portkeep-find-sm.webp",
				width: 1280,
				height: 720,
				mobileWidth: 640,
			},
			{
				src: "/projects/portkeep-memory.webp",
				srcMobile: "/projects/portkeep-memory-sm.webp",
				width: 1280,
				height: 720,
				mobileWidth: 640,
			},
		],
	},
	{
		slug: "hikari-atlas",
		name: "Hikari Atlas",
		logo: { src: "/projects/logos/hikari-atlas.svg", width: 163, height: 37 },
		url: "https://hikari-atlas.com",
		badgeKey: "personal",
		repository: "https://github.com/Sladeck/hikari-atlas",
		years: "2026",
		note: "EN / JP",
		stack: [
			"VUE.JS",
			"VITE",
			"GSAP",
			"WEBGL",
			"PYTHON",
			"NUMPY",
			"SCIPY",
			"PANDAS",
			"PILLOW",
			"DOCKER",
			"NGINX",
			"TRAEFIK",
		],
		hero: {
			src: "/projects/hikari-atlas.webp",
			srcMobile: "/projects/hikari-atlas-sm.webp",
			width: 1280,
			height: 700,
			mobileWidth: 640,
		},
		// The live animation, then a finished wallpaper with its downloads:
		// what the site shows, then what it gives away.
		gallery: [
			{
				src: "/projects/hikari-atlas-quakes.webp",
				srcMobile: "/projects/hikari-atlas-quakes-sm.webp",
				width: 1280,
				height: 782,
				mobileWidth: 640,
			},
			{
				src: "/projects/hikari-atlas-rivers.webp",
				srcMobile: "/projects/hikari-atlas-rivers-sm.webp",
				width: 1280,
				height: 782,
				mobileWidth: 640,
			},
		],
	},
	{
		slug: "manzanita",
		name: "Manzanita",
		logo: { src: "/projects/logos/manzanita.svg", width: 160, height: 38 },
		url: "https://mnzt.io",
		badgeKey: "companySite",
		years: "2023",
		note: "EN / JP",
		stack: [
			"TYPESCRIPT",
			"NEXT.JS",
			"REACT",
			"SCSS",
			"I18N",
			"PYTHON",
			"DJANGO",
			"NGINX",
			"LINUX",
			"FIGMA",
		],
		hero: {
			src: "/projects/manzanita.webp",
			srcMobile: "/projects/manzanita-sm.webp",
			width: 1280,
			height: 700,
			mobileWidth: 640,
		},
		// The same section in both languages: the strongest evidence that
		// the layout survives Japanese, which is what made this hard.
		gallery: [
			{
				src: "/projects/manzanita-case-en.webp",
				srcMobile: "/projects/manzanita-case-en-sm.webp",
				width: 1280,
				height: 968,
				mobileWidth: 640,
			},
			{
				src: "/projects/manzanita-case-jp.webp",
				srcMobile: "/projects/manzanita-case-jp-sm.webp",
				width: 1280,
				height: 968,
				mobileWidth: 640,
			},
		],
	},
	{
		slug: "the-obsidian-table",
		name: "The Obsidian Table",
		logo: { src: "/projects/logos/the-obsidian-table.svg", width: 240, height: 36 },
		url: "https://the-obsidian-table.com",
		badgeKey: "personal",
		repository: "https://github.com/Sladeck/TheObsidianTable",
		years: "2026",
		note: "EN",
		stack: [
			"VUE.JS",
			"TYPESCRIPT",
			"VITE",
			"PRIMEVUE",
			"NODE.JS",
			"EXPRESS",
			"PRISMA",
			"POSTGRESQL",
			"DOCKER",
			"TRAEFIK",
			"LINUX",
			"CLOUDFLARE",
		],
		hero: {
			src: "/projects/obsidian-hero.webp",
			srcMobile: "/projects/obsidian-hero-sm.webp",
			width: 1280,
			height: 720,
			mobileWidth: 640,
		},
		gallery: [
			{
				src: "/projects/obsidian-review.webp",
				srcMobile: "/projects/obsidian-review-sm.webp",
				width: 1280,
				height: 900,
				mobileWidth: 640,
			},
			{
				src: "/projects/obsidian-scale.webp",
				srcMobile: "/projects/obsidian-scale-sm.webp",
				width: 1280,
				height: 900,
				mobileWidth: 640,
			},
		],
	},
	{
		slug: "cominauv",
		name: "cominauv",
		logo: { src: "/projects/logos/cominauv.svg", width: 140, height: 46 },
		url: "https://cominauv.fr",
		badgeKey: "clientWork",
		// The domain no longer resolves at all: the company behind it is
		// gone, so there is nothing left to link out to.
		offline: true,
		years: "2022 \u2013 2024",
		note: "FR / EN",
		stack: ["HTML5", "CSS", "JAVASCRIPT", "FIGMA"],
		hero: {
			src: "/projects/cominauv.webp",
			srcMobile: "/projects/cominauv-sm.webp",
			width: 1280,
			height: 700,
			mobileWidth: 640,
		},
		gallery: [
			{
				src: "/projects/cominauv-sections.webp",
				srcMobile: "/projects/cominauv-sections-sm.webp",
				width: 1280,
				height: 1000,
				mobileWidth: 640,
			},
			{
				src: "/projects/cominauv-produits.webp",
				srcMobile: "/projects/cominauv-produits-sm.webp",
				width: 1280,
				height: 1000,
				mobileWidth: 640,
			},
		],
	},
];

export interface ProjectCopy {
	tagline: string;
	/** Second fact worth knowing, in green under the result lead. */
	stinger: string;
	/** Short line above the stack tags, saying how the thing is built. */
	buildLead?: string;
	goal: string[];
	role: string[];
	roleOwned: string[];
	roleTeam: string[];
	resultLead: string;
	/** One or more paragraphs beside the result lead. */
	resultBody: string[];
	/** Closing pitch, in the reader's direction rather than the project's. */
	outroLead: string;
	/** Only for projects people might approach about the project itself
	    (a live commercial platform), not about hiring. Paired with the
	    project's own URL in the outro. */
	outroPartner?: string;
	/** Alt text for the hero, when it is not a plain screenshot. */
	heroAlt?: string;
	/** Indexed to match ProjectMeta.gallery. */
	shotCaptions: string[];
	shotAlts: string[];
	metaTitle: string;
	metaDescription: string;
}

type CopyBySlug = Record<string, ProjectCopy>;

const EN_COPY: CopyBySlug = {
	guidance: {
		tagline:
			"An open-source Claude plugin that gives it published design and accessibility rules to work from, with their sources.",
		stinger:
			"On 12 test projects with known problems planted in them, Claude finds and fixes 69 to 87% on its own, and 97 to 100% with GUIdance, using the same model, files and tools.",
		buildLead:
			"It's plain Markdown, with no scripts and no server. Claude reads the rules, the project's theme and its global CSS before changing anything.",
		goal: [
			"I kept looking up the same things when working on interfaces, like how much space to leave between sections or whether a grey passes contrast on a blue. The answers are published, but they are spread across WCAG, Apple, Material 3, Baymard, GOV.UK and years of usability research. When I asked Claude instead, I got a plausible number that changed from one session to the next, without a source.",
			"GUIdance puts those rules in one place, ranked by how solid the evidence is. WCAG 2.2, the web accessibility standard, comes first, then Apple, Material 3, Baymard, GOV.UK and large studies, then Nielsen Norman Group and smaller sources. When sources disagree it settles the conflict, every rule says when it's fine to break it, and anything without a source is labelled as judgment.",
			"It isn't a UI kit, so there are no components, templates or colours in it. The density, the shape and the brand colour are chosen for each project, and GUIdance writes the matching design tokens for the stack in use, from plain CSS and Tailwind to SwiftUI and Jetpack Compose. Those choices are saved and respected afterwards, including the rules a project decides to break.",
		],
		role: [
			"I designed and built it on my own, from the scope and the rules across 16 topics to how sources are weighted and what each command is allowed to change. I also had to decide when it should stop and ask a question instead of guessing.",
			"Most of the work was testing. I made small projects in HTML, Next.js, MUI, shadcn/ui, Vue and Expo, planted problems in them with an answer key, then scored more than 200 runs. Each time it missed something I fixed it and ran the test again.",
			"The benchmark is public, including the parts that don't look good, like the problems it still misses and a cost of 2 to 17 times more tokens per task. It covers three runs per side, with the lowest and highest scores. The plugin is under the MIT licence, installs in one line in Claude Code, and also works in the Claude desktop and web apps.",
		],
		roleOwned: [
			"Concept and scope",
			"Rule set: 16 topics, each rule with its sources",
			"Source weighting and conflict resolution",
			"The commands and what each may change",
			"Design tokens in 9 stacks, web and native",
			"Testbed, answer keys and scoring",
			"Public benchmark, limits included",
			"Documentation, versioning and MIT release",
		],
		roleTeam: ["Claude Code"],
		resultLead:
			"The same design question now gets the same answer, with its source.",
		resultBody: [
			"I built and published it in under two weeks, and it is now at version 1.15. The main gain is consistency, because without it Claude's results depend on which files it happens to open. The same landing page review scored 19.5 or 54 out of 55 depending on whether it had read the stylesheet, so GUIdance always reads the theme and the global CSS first.",
			"It works next to other tools rather than replacing them, like Impeccable for visual taste, and axe or Lighthouse for automated checks in CI.",
		],
		outroLead:
			"Building and reviewing interfaces is also part of my freelance work.",
		outroPartner:
			"GUIdance is free and open source:",
		heroAlt:
			"A phone booking page before and after GUIdance fixed it, with each problem and its fix numbered.",
		shotCaptions: [],
		shotAlts: [],
		metaTitle: "GUIdance",
		metaDescription:
			"An open-source Claude plugin with evidence-ranked UI design rules: design tokens, reviews and WCAG 2.2 checks, scoring 97 to 100% on tests where Claude alone scores 69 to 87%.",
	},
	portkeep: {
		tagline:
			"A desktop app that puts all the dev servers of a machine in one list, where a developer or an AI agent can start and stop them.",
		stinger:
			"On its own, an agent starts a server, waits, then rereads the log to see if it's up. With PortKeep it asks once and gets one line per service when all of them are ready.",
		buildLead:
			"The core is written in Rust and runs in a native window. It uses the system's browser engine instead of shipping its own, which keeps it at 6 MB to download and 13 MB installed on an Apple silicon Mac. The services are kept in a plain TOML file that can be edited in the app or by hand.",
		goal: [
			"A web project often means a database in Docker, an API and a frontend, each in its own terminal tab. With a few projects open, I was going through ten tabs to find out what was running, what had failed and which program was holding the port.",
			"AI agents made it worse, as they also start servers, in terminals I don't see.",
			"With PortKeep, the agent and I use the same list, so I see what the agent started and it sees what I started. The services of a project start in order, with the API waiting for the database and the frontend waiting for the API, and if one fails the error shows right under its name. When a memory limit is set, the servers used least recently are stopped to stay under it.",
		],
		role: [
			"I directed this project and Claude Code wrote it, both the Rust and the interface. I decided what PortKeep does, what it refuses to do and what it looks like.",
			"I was strictest about what the agent can do. It gets five tools (status, start, stop, restart and logs) that only reach the listed services and can't run any other command, and a service can be hidden from it. The replies are short plain text, since an agent pays for every line it reads.",
			"The window took about thirty drafts. In the early ones the groups were separate from the list, and I wanted a single list where the servers of a project stay together. I ended up with that list on the left, whatever is opened from it on the right, and settings that are edited in place, in a dark and a light theme.",
			"After that came everything around the app. It can be updated from inside, with the signature checked before anything installs, and a single tag builds it for macOS, Windows and Linux. The window at the top of PortKeep's website is the real interface, running on two made-up projects. There is no account, no analytics and no crash reports.",
		],
		roleOwned: [
			"Concept, scope and priorities",
			"What an AI agent can and can't do",
			"Interface direction, dark and light themes",
			"Groups, pinned services, start and stop all",
			"Adding services: scan or choose folders, then confirm",
			"In-app updates and release process",
			"Website, hosted on my own server",
			"Open-source release under Apache 2.0",
		],
		roleTeam: ["Claude Code (Rust core, interface and website)"],
		resultLead:
			"The dev servers are now in one place, including the ones the agent starts.",
		resultBody: [
			"Version 0.1.0 was tagged within five days of the first commit, with more than 200 automated tests. On my Mac the app takes about 100 MB of memory with its window, measured after 16 hours with six services and without counting what those services use.",
			"It is still young. It's tested on macOS, but the Windows and Linux builds are new and not tested yet, and on Windows the memory limit doesn't count plain processes yet. The known gaps are listed in the README.",
		],
		outroLead:
			"I also build internal tools for companies, as a freelancer.",
		outroPartner:
			"PortKeep is free and open source:",
		heroAlt:
			"The PortKeep window: dev servers grouped by project on the left, and the settings and live log of the selected one on the right.",
		shotCaptions: ["finding projects", "staying under a memory limit"],
		shotAlts: [
			"The Add services screen of PortKeep: the services found in two project folders, each with its command and port, and a server already running outside the app.",
			"PortKeep after it stopped a service to stay under a memory limit: a notice says which one, how much memory it freed and that it was used least recently.",
		],
		metaTitle: "PortKeep",
		metaDescription:
			"A free, open-source desktop app in Rust that starts, stops and watches local dev servers, and lets an AI agent do the same through five MCP tools.",
	},
	"hikari-atlas": {
		tagline:
			"An atlas of Japan drawn only with light, made from real scientific data.",
		stinger:
			"Ten chapters, from Mount Fuji to the country at night, with 45 free wallpapers.",
		goal: [
			"On an OLED screen a black pixel is switched off. Hikari Atlas draws Japan with light only and leaves off everything that isn't data. I lived there for eight years, and I wanted to see how much of the country could be told with real data alone.",
			"Japan is a good subject for this because it has earthquakes, eruptions, floods and cherry blossoms, and its agencies publish the data on all of it. The earthquakes end up tracing the plate boundaries without any coastline being drawn, the rivers draw the islands, and the railways and night lights show where people live.",
			"I also wanted to see how far I could get by directing an AI agent on something I couldn't have built alone. I had no background in seismology, hydrology or tsunami simulation, and I wanted to understand how each picture was made.",
		],
		role: [
			"Claude Code wrote most of the code, for the Vue site as well as the Python pipeline behind the images, and I directed it. The scope and the look of the site were my decisions, and I checked whether each picture was true to its data.",
			"I set the scope and the art direction, with ten chapters that each have one subject and one colour of light. The front page is a station departure board where each row turns the same 36,000 points of light into the scene of its chapter. Most of the editorial work was choosing which datasets deserved a chapter and which didn't.",
			"Every figure on the site is computed from the data. The errors I had to look out for were the ones that seemed fine, like the 3D Fuji, which was 3.2 times too steep for a while. Some approximations remain and the site says so, for example the simplified source of the 2011 tsunami or the doubled depth of the 3D plates.",
			"The whole site is in English and Japanese. Animations pause off-screen, respect the reduced motion setting and fall back to still images without WebGL, and each wallpaper comes in a desktop (3840×2160) and a phone (1290×2796) version.",
			"It runs as a static build on the same server as this portfolio, without a database. The code is under a noncommercial licence, the images are under CC BY-NC, and each data provider is credited under its own terms.",
		],
		roleOwned: [
			"Concept, scope and the ten chapters",
			"Art direction and visual system",
			"Front page as a live departure board",
			"Dataset selection (USGS, JMA, NOAA, NASA, Smithsonian, HydroSHEDS)",
			"Review of every render and every figure",
			"Bilingual site (EN / JP)",
			"Deployment on my own server (Docker, nginx, Traefik)",
			"Licensing and data credits",
		],
		roleTeam: [
			"Claude Code (Vue site and Python render pipeline)",
		],
		resultLead:
			"All ten chapters are live at hikari-atlas.com.",
		resultBody: [
			"Each chapter has a live animation, a gallery and a section on how it was made and from which sources. The wallpapers come to ninety PNG files, where every unlit pixel is exactly #000000.",
			"It also shows how I work with AI, with the agent writing the code quickly and me checking that the result is right, which is the harder part.",
		],
		outroLead:
			"As a freelancer, I'm also available for projects that start from raw data.",
		shotCaptions: [
			"the earthquakes chapter, live",
			"a wallpaper and its downloads",
		],
		shotAlts: [
			"The Earthquakes chapter of Hikari Atlas: the departure board of chapters on the left, a live animation of earthquakes since 1973 tracing Japan's plate boundaries, and the chapter's figures below.",
			"The Rivers wallpaper on Hikari Atlas: every river reach in Japan lit by its flow, shown as desktop and phone versions beside their download buttons.",
		],
		metaTitle:
			"Hikari Atlas",
		metaDescription:
			"Japan drawn only with light from real scientific data, in ten chapters and 45 free OLED wallpapers, directed by me and built with Claude Code.",
	},
	"the-obsidian-table": {
		tagline:
			"My restaurant review site. I designed it, built it, and still write the reviews.",
		stinger:
			"Each restaurant gets four separate scores, for quality, atmosphere, price and service.",
		goal: [
			"My friends called me picky about restaurants. Over the years the joke turned into a rating system, and I made a site to put it on. I also used the project to learn Vue and to try building with an AI agent.",
			"I work in React and Next.js and had never shipped anything in Vue. Living with its decisions for two months on a real project taught me things I wouldn't have learned by reading about it.",
			"As for the AI agent, every team is asking how far it can be trusted, and I wanted to form my own opinion by using one on a real project.",
		],
		role: [
			"I designed the site and wrote about 70% of the frontend by hand, in Vue and TypeScript. I built the database and the API by directing Claude Code, and I set up the server it runs on.",
			"I chose four scores instead of one because a single number never describes a meal fairly. The review is split the same way, so it's always clear where a low score comes from.",
			"I used an AI agent for the backend on purpose. Generating the code was only the start, because I then had to read code I hadn't written, decide where it was wrong, and stay responsible for something that has to keep running.",
			"I rented a server to put the site online and set it up from nothing, with Linux, user accounts, SSH access, the domain and DNS through Cloudflare, and Docker behind Traefik with automatic certificates. The admin login has a second factor and rate limiting on both steps, and photos are resized in the browser before they are uploaded.",
		],
		roleOwned: [
			"Product concept and the four-axis rating system",
			"Visual design, end to end",
			"Frontend in Vue 3 and TypeScript (~70% hand-written)",
			"Database and API, built by directing Claude Code",
			"Admin panel: login, TOTP 2FA, rate limiting",
			"Image pipeline, resized client-side before upload",
			"Linux server: users, SSH, dependencies, deploy",
			"Domain and DNS (Cloudflare), Docker, Traefik, TLS",
			"Every review on the site",
		],
		roleTeam: ["Claude Code (database and API)"],
		resultLead:
			"The site is live, and its server now runs this portfolio too.",
		resultBody: [
			"It has been online since July 2026. I came out of it with a second frontend framework, and with the opinion that the real work with an AI agent is reviewing its code and staying responsible for it.",
		],
		outroLead:
			"I work on other people's ideas too, as a freelancer, even when nothing is scoped yet.",
		shotCaptions: ["a review", "the g-scale breakdown"],
		shotAlts: [
			"A restaurant review on The Obsidian Table: the name in Japanese, a score out of ten, a photo carousel and the written impression.",
			"The G-Scale breakdown: quality, atmosphere, price and service each scored on their own segmented bar, beside the address and price level.",
		],
		metaTitle: "The Obsidian Table",
		metaDescription:
			"A restaurant review site in Vue and Express: my own design and frontend, an API built by directing Claude Code, and the server that now runs this portfolio.",
	},
	ax3: {
		tagline:
			"Manzanita's SaaS platform, which turns neuroscience research into marketing decisions.",
		stinger:
			"It is licensed by a major international consulting firm, and has had a single outage in five years of production.",
		goal: [
			"There is a lot of research on why people buy, but it sits in academic papers that few people outside a research team can reach. Manzanita's team went through hundreds of them to extract the calculations that turn a set of answers into a reliable personality profile. My goal was to understand all of it well enough to build a platform around it.",
			"From those profiles, ax3 groups an audience into clusters by personality. It shows a brand the psychological traits behind each cluster, and which of them can be used to trigger action.",
			"The harder problem was presenting the results. Psychometric data is dense and easy to misread, and a marketing team acting on a cluster it has misunderstood can do real damage. It took years of iteration to find a way to show it so that clients read their clusters correctly and could act on them with confidence.",
			"I also worked between three teams (data science, psychology/communication and marketing) that didn't naturally speak the same language. And since the platform holds personal, sensitive data, that data had to be handled responsibly.",
		],
		role: [
			"I took ax3 from its first prototype to production and led it for eight years, six of them solo and the last two with a junior developer I mentored. The neuroscience and psychometric research came from Manzanita's science team, and I was in charge of turning it into a product.",
			"I spent most of my days writing code, but I also had to learn enough data science, psychology and marketing to push back on each team, and to turn what they gave me into something software could do. The calculations had to be right first, since everything shown to clients depended on them.",
			"I designed the whole product in Figma, including the brand guidelines, the component system and the prototypes. I worked with the neuroscience team to understand what each metric meant before deciding how to show it, and I reworked the way results are presented many times.",
			"On the engineering side I was responsible for the whole architecture, with a Django and PostgreSQL backend, a Next.js and TypeScript frontend, and the data model behind the assessments and the clusters. I also handled the integrations, including Stripe for payments, AWS S3 for sensitive data, and OpenAI and Imagen for generated content.",
			"I ran the infrastructure too, a Linux server with NGINX, and Cloudflare for the DNS and SSL of several domains. Because of the sensitive data, I was also responsible for application security, the company's Information Security Policy and its disaster recovery plan.",
			"The rest of the job was with people. I managed the roadmap and the release scope, mentored a junior developer and a number of design and development interns, and met clients myself to explain how the platform works and understand what they needed from it.",
		],
		roleOwned: [
			"Product roadmap and release scope (Jira)",
			"UX/UI design, design system, prototyping (Figma)",
			"Psychometric output turned into product logic",
			"Frontend architecture (Next.js, TypeScript)",
			"Backend and database architecture (Django, PostgreSQL)",
			"Assessment and clustering data model",
			"Third-party integrations (Stripe, AWS S3, OpenAI, Imagen)",
			"Linux server, NGINX, DNS and SSL",
			"Sensitive data handling and application security",
			"Security policies (ISP, DRP)",
			"Mentoring: 1 junior developer, design and dev interns",
			"Client-facing technical discussions",
		],
		roleTeam: [
			"Neuroscience team",
			"Data science team",
			"1 junior developer (last 2 years)",
			"Design and developer interns",
			"Company management",
		],
		resultLead:
			"A global consulting firm now uses it with its own clients.",
		resultBody: [
			"ax3 started as a Django prototype and became a SaaS in production on its own infrastructure, used for brand work in English and Japanese. In total, around 200,000 user profiles have been processed across more than 95 psychological traits, and the platform has been used for 25 client analyses.",
		],
		outroLead:
			"I take on this kind of work as a freelancer, from a first prototype to a platform in production.",
		outroPartner:
			"For questions about ax3 itself, or a partnership around the platform:",
		shotCaptions: ["project analytics", "generated brief"],
		shotAlts: [
			"The analytics tab of an ax3 project: people and posts analysed, the source terms that drew the most engagement, how the audience splits into four clusters, and sentiment per term.",
			"A communication brief in ax3: the clusters a trait reaches, who those people are, how to trigger them, and three generated example ads.",
		],
		metaTitle: "ax3",
		metaDescription:
			"Manzanita's SaaS platform bridging neuroscience and marketing, taken from first prototype to production and led for eight years.",
	},
	manzanita: {
		tagline:
			"The public site of Manzanita, the Tokyo company behind ax3, in English and Japanese. It was built by a junior developer I mentored.",
		stinger:
			"It has been live in both languages since 2023, and it brings in the enquiries it was built for.",
		goal: [
			"Manzanita's old site no longer represented the company. The new one had to explain Gen3 marketing to someone who had never heard of it, clearly enough that they would write in at the end.",
			"It was also a way to train the junior developer on my team. Until then he had only built features inside ax3, in an architecture someone else had already decided, and he needed a project he could take from the first design to a running service. A public site was the right size for that, with a real deadline but a scope he could keep in his head.",
			"The hard part was having two languages. The site is one long page of marketing copy, and Japanese runs at a completely different length and density, so every section had to hold up in both.",
		],
		role: [
			"I was the tech lead and mentor on this project. The junior developer wrote most of the site. We designed it together, I reviewed his work, and we did the deployment together.",
			"Before building any page we went through what each section had to say and in what order. He got the copy from the marketing team and I reviewed the structure, then the details, like the spacing, some accessibility problems he hadn't run into before, and layouts that worked in English and fell apart in Japanese.",
			"The feedback came in rounds, first from me, then from the whole company, with marketing looking at the message and everyone looking at whether the site did its job. I think working through all of it was more useful to him than following my opinion.",
			"He had never deployed anything, so we went through it together on the Linux server, with the Next.js app, a small Django service for the contact form, and NGINX in front of both. He did the steps and I explained what each one was for.",
		],
		roleOwned: [
			"Section structure, hierarchy and order",
			"Design direction, in duo",
			"Design review: spacing, consistency, accessibility",
			"Code review",
			"Bilingual layout review (EN / JP)",
			"Linux server, service setup, NGINX",
			"First deployment, walked through together",
			"Mentoring and feedback rounds",
		],
		roleTeam: [
			"Junior developer (build)",
			"Marketing team (copy)",
			"Company-wide review",
		],
		resultLead:
			"The junior developer took a whole site from design to production.",
		resultBody: [
			"It's the page Manzanita sends people to. It explains Gen3 from nothing and ends in a contact form. Since the launch it has needed maintenance, but no further development.",
		],
		outroLead:
			"As a freelancer I can build a site like this one, or support the team building it.",
		shotCaptions: ["the gen3 case study, english", "the same section, japanese"],
		shotAlts: [
			"The Gen3 case study section of Manzanita's site in English: a national fitness chain, a 5x CTR increase across 3.3 million impressions.",
			"The same case study section in Japanese, the layout holding its shape against a different text length and density.",
		],
		metaTitle: "Manzanita",
		metaDescription:
			"Manzanita's bilingual company site, rebuilt in Next.js by the junior developer I mentored through his first end-to-end build and deployment.",
	},
	cominauv: {
		tagline:
			"A five-page site for an amethyst quarry, in French and English, built by hand from a brand guide made for print.",
		stinger:
			"All five pages are hand-written, and there is nothing in them to keep up to date.",
		goal: [
			"A design studio had already made the brand guide, with a display typeface, a green accent, diagonal section cuts and a geometric crystal mark. I had to turn it into a working website without changing anything they had decided, and without a designer to go back to.",
			"The client wanted as little JavaScript as possible, so I used no framework and no build step, and there isn't a single .js file on the site. The only scripts are a few inline blocks for the mobile menu, the size switcher on the product cards and the copyright year.",
			"The site had a sales job to do. Six sections explain the quarry, the products and the visits, and end on a page for investors. It is in French, with the front page and the visits page also in English.",
		],
		role: [
			"I designed the layout and wrote every page by hand, including the English versions of the front page and the visits page. The brand guide came from the studio, and the copy and photos came from the client.",
			"The interesting part was adapting a guide made for print to a screen. The diagonal edges had to hold at any width, the display typeface had to stay readable on a phone, and the product catalogue needed a design of its own for its size tabs and price tables.",
			"Without a framework there are no components to reuse and every page is written out, so keeping them consistent came down to the stylesheet and some discipline.",
			"The client didn't want AI on the project, so I didn't use any.",
		],
		roleOwned: [
			"Full web design from the supplied brand guide",
			"Every page, hand-written HTML and CSS",
			"Responsive layout, including the diagonal sections",
			"Product catalogue: size tabs, pricing tables",
			"Bilingual pages (FR / EN)",
			"Favicons, manifest, sitemap, SEO metadata",
		],
		roleTeam: [
			"Design studio (brand guide)",
			"Client (copy, photography, press links)",
		],
		resultLead:
			"The print brand guide became a working site in two languages.",
		resultBody: [
			"The venture never found its funding, and the company and its domain are both gone now. As the site is only static files, it still opens from a local folder exactly as it did in production.",
		],
		outroLead:
			"Constraints like these don't bother me, and I take on small sites as a freelancer too.",
		shotCaptions: ["the section system", "the product catalogue"],
		shotAlts: [
			"Two sections of the cominauv home page meeting on a diagonal cut, dark above and light below, with the product range and its photography underneath.",
			"The cominauv product catalogue: each amethyst grade as a card with size tabs, a photograph, a description and a price table.",
		],
		metaTitle: "cominauv",
		metaDescription:
			"A bilingual site for a French amethyst quarry, hand-built in HTML and CSS from a supplied brand guide, with no framework and no build step.",
	},
};

const FR_COPY: CopyBySlug = {
	guidance: {
		tagline:
			"Un plugin open source qui donne à Claude des règles de design et d'accessibilité publiées, avec leurs sources.",
		stinger:
			"Sur 12 projets de test où des problèmes connus ont été placés exprès, Claude en trouve et corrige 69 à 87% seul, et 97 à 100% avec GUIdance, avec le même modèle, les mêmes fichiers et les mêmes outils.",
		buildLead:
			"C'est du Markdown, sans script ni serveur. Claude lit les règles, le thème du projet et son CSS global avant de modifier quoi que ce soit.",
		goal: [
			"Je cherchais toujours les mêmes choses en travaillant sur des interfaces, comme l'espace à laisser entre deux sections ou le contraste d'un gris sur un bleu. Les réponses sont publiées, mais elles sont dispersées entre WCAG, Apple, Material 3, Baymard, GOV.UK et des années de recherche en ergonomie. Quand je demandais à Claude, j'obtenais un chiffre plausible qui changeait d'une session à l'autre, sans source.",
			"GUIdance rassemble ces règles au même endroit, classées selon la solidité des preuves. WCAG 2.2, la norme d'accessibilité du web, vient en premier, puis Apple, Material 3, Baymard, GOV.UK et les grandes études, puis Nielsen Norman Group et les sources plus modestes. Quand les sources se contredisent il tranche, chaque règle dit quand on peut l'enfreindre, et ce qui n'a pas de source est présenté comme un jugement.",
			"Ce n'est pas un kit UI, il n'y a donc ni composants, ni templates, ni couleurs dedans. La densité, les arrondis et la couleur de marque se choisissent pour chaque projet, et GUIdance écrit les design tokens correspondants pour la stack utilisée, du CSS pur et Tailwind à SwiftUI et Jetpack Compose. Ces choix sont enregistrés et respectés par la suite, y compris les règles qu'un projet décide d'enfreindre.",
		],
		role: [
			"Je l'ai conçu et construit seul, du périmètre et des règles sur 16 thèmes à la pondération des sources et à ce que chaque commande a le droit de modifier. J'ai aussi dû décider quand il doit s'arrêter et poser une question au lieu de deviner.",
			"L'essentiel du travail a été de tester. J'ai fait de petits projets en HTML, Next.js, MUI, shadcn/ui, Vue et Expo, j'y ai placé des problèmes avec un corrigé, puis j'ai noté plus de 200 exécutions. À chaque oubli, j'ai corrigé et relancé le test.",
			"Le benchmark est public, y compris ce qui est moins flatteur, comme les problèmes qu'il rate encore et un coût de 2 à 17 fois plus de tokens par tâche. Il couvre trois exécutions par côté, avec les scores les plus bas et les plus hauts. Le plugin est sous licence MIT, s'installe en une ligne dans Claude Code et fonctionne aussi dans les applications Claude de bureau et web.",
		],
		roleOwned: [
			"Concept et périmètre",
			"Jeu de règles : 16 thèmes, chaque règle avec ses sources",
			"Pondération des sources et arbitrage des désaccords",
			"Les commandes et ce que chacune peut modifier",
			"Design tokens dans 9 stacks, web et natives",
			"Banc d'essai, corrigés et notation",
			"Benchmark public, limites comprises",
			"Documentation, versioning et publication sous licence MIT",
		],
		roleTeam: ["Claude Code"],
		resultLead:
			"La même question de design obtient maintenant la même réponse, avec sa source.",
		resultBody: [
			"Je l'ai construit et publié en moins de deux semaines, et il en est à la version 1.15. Le gain principal est la constance, parce que sans lui les résultats de Claude dépendent des fichiers qu'il ouvre par hasard. La même revue de landing page a obtenu 19,5 ou 54 sur 55 selon qu'il avait lu ou non la feuille de style, donc GUIdance lit toujours d'abord le thème et le CSS global.",
			"Il s'utilise à côté d'autres outils plutôt qu'à leur place, comme Impeccable pour le goût visuel, et axe ou Lighthouse pour les vérifications automatiques en CI.",
		],
		outroLead:
			"Construire et évaluer des interfaces fait aussi partie de mon travail en freelance.",
		outroPartner:
			"GUIdance est gratuit et open source :",
		heroAlt:
			"Une page de réservation mobile avant et après correction par GUIdance, avec chaque problème et sa correction numérotés.",
		shotCaptions: [],
		shotAlts: [],
		metaTitle: "GUIdance",
		metaDescription:
			"Un plugin Claude open source de règles de design d'interface classées par niveau de preuve : design tokens, revues et contrôles WCAG 2.2, avec 97 à 100% aux tests où Claude seul obtient 69 à 87%.",
	},
	portkeep: {
		tagline:
			"Une application de bureau qui met tous les serveurs de dev d'une machine dans une seule liste, où un développeur ou un agent IA peut les lancer et les arrêter.",
		stinger:
			"Seul, un agent lance un serveur, attend, puis relit le log pour savoir s'il est prêt. Avec PortKeep, il demande une fois et reçoit une ligne par service quand tous sont prêts.",
		buildLead:
			"Le cœur est écrit en Rust et tourne dans une fenêtre native. L'application utilise le moteur web du système au lieu d'embarquer le sien, ce qui la garde à 6 Mo à télécharger et 13 Mo une fois installée sur un Mac Apple silicon. Les services sont dans un simple fichier TOML, modifiable dans l'application ou à la main.",
		goal: [
			"Un projet web, c'est souvent une base de données dans Docker, une API et un frontend, chacun dans son onglet de terminal. Avec quelques projets ouverts, je parcourais dix onglets pour savoir ce qui tournait, ce qui avait échoué et quel programme occupait le port.",
			"Les agents IA ont aggravé les choses, car ils lancent aussi des serveurs, dans des terminaux que je ne vois pas.",
			"Avec PortKeep, l'agent et moi utilisons la même liste : je vois ce que l'agent a lancé et il voit ce que j'ai lancé. Les services d'un projet démarrent dans l'ordre, l'API attend la base de données et le frontend attend l'API, et si l'un échoue l'erreur s'affiche juste sous son nom. Quand une limite de mémoire est fixée, les serveurs utilisés le moins récemment sont arrêtés pour ne pas la dépasser.",
		],
		role: [
			"J'ai dirigé ce projet et Claude Code l'a écrit, le Rust comme l'interface. J'ai décidé de ce que PortKeep fait, de ce qu'il refuse de faire et de son apparence.",
			"J'ai été le plus strict sur ce que l'agent peut faire. Il dispose de cinq outils (status, start, stop, restart et logs) qui n'atteignent que les services listés et ne peuvent exécuter aucune autre commande, et un service peut lui être caché. Les réponses sont courtes et en texte brut, car un agent paie chaque ligne qu'il lit.",
			"La fenêtre a demandé une trentaine de maquettes. Dans les premières, les groupes étaient séparés de la liste, et je voulais une seule liste où les serveurs d'un projet restent ensemble. J'ai fini par garder cette liste à gauche, ce qu'on y ouvre à droite, et des réglages qui se modifient sur place, en thème sombre et clair.",
			"Ensuite est venu tout ce qui entoure l'application. Les mises à jour se font sans en sortir, avec une signature vérifiée avant l'installation, et un seul tag produit les versions macOS, Windows et Linux. La fenêtre en haut du site de PortKeep est la vraie interface, qui tourne sur deux projets inventés. Il n'y a ni compte, ni statistiques, ni rapports de plantage.",
		],
		roleOwned: [
			"Concept, périmètre et priorités",
			"Ce qu'un agent IA peut faire ou non",
			"Direction de l'interface, thèmes sombre et clair",
			"Groupes, services épinglés, tout lancer ou arrêter",
			"Ajout de services : recherche ou choix de dossiers, puis validation",
			"Mises à jour intégrées et processus de publication",
			"Site web, hébergé sur mon propre serveur",
			"Publication open source sous licence Apache 2.0",
		],
		roleTeam: ["Claude Code (cœur Rust, interface et site web)"],
		resultLead:
			"Les serveurs de dev sont maintenant au même endroit, y compris ceux que l'agent lance.",
		resultBody: [
			"La version 0.1.0 a été taguée moins de cinq jours après le premier commit, avec plus de 200 tests automatisés. Sur mon Mac, l'application occupe environ 100 Mo de mémoire avec sa fenêtre, mesurés après 16 heures avec six services et sans compter ce que ces services utilisent.",
			"Le projet est encore jeune. Il est testé sur macOS, mais les versions Windows et Linux sont nouvelles et pas encore testées, et sous Windows la limite de mémoire ne compte pas encore les processus simples. Les manques connus sont listés dans le README.",
		],
		outroLead:
			"Je construis aussi des outils internes pour des entreprises, en freelance.",
		outroPartner:
			"PortKeep est gratuit et open source :",
		heroAlt:
			"La fenêtre de PortKeep : les serveurs de dev groupés par projet à gauche, les réglages et le log en direct du serveur sélectionné à droite.",
		shotCaptions: ["la recherche de projets", "sous la limite de mémoire"],
		shotAlts: [
			"L'écran Add services de PortKeep : les services trouvés dans deux dossiers de projet, chacun avec sa commande et son port, et un serveur qui tourne déjà en dehors de l'application.",
			"PortKeep après l'arrêt d'un service pour rester sous une limite de mémoire : un message indique lequel, combien de mémoire a été libérée et qu'il était le moins récemment utilisé.",
		],
		metaTitle: "PortKeep",
		metaDescription:
			"Une application de bureau gratuite et open source en Rust qui lance, arrête et surveille les serveurs de dev locaux, et laisse un agent IA faire de même via cinq outils MCP.",
	},
	"hikari-atlas": {
		tagline:
			"Un atlas du Japon dessiné uniquement avec de la lumière, à partir de vraies données scientifiques.",
		stinger:
			"Dix chapitres, du mont Fuji au pays de nuit, avec 45 fonds d'écran gratuits.",
		goal: [
			"Sur un écran OLED, un pixel noir est éteint. Hikari Atlas dessine le Japon uniquement avec de la lumière et laisse éteint tout ce qui n'est pas de la donnée. J'y ai vécu huit ans, et je voulais voir ce qu'on pouvait raconter du pays uniquement avec de vraies données.",
			"Le Japon s'y prête bien, avec ses séismes, ses éruptions, ses crues et ses cerisiers en fleurs, et des agences qui publient les données sur tout cela. Les séismes finissent par tracer les frontières des plaques sans qu'aucune côte soit dessinée, les rivières dessinent les îles, et les chemins de fer et les lumières de la nuit montrent où vivent les gens.",
			"Je voulais aussi voir jusqu'où je pouvais aller en dirigeant un agent IA sur quelque chose que je n'aurais pas pu construire seul. Je n'avais aucune formation en sismologie, en hydrologie ou en simulation de tsunami, et je voulais comprendre comment chaque image était faite.",
		],
		role: [
			"Claude Code a écrit l'essentiel du code, pour le site Vue comme pour le pipeline Python derrière les images, et je l'ai dirigé. Le périmètre et l'apparence du site étaient mes décisions, et j'ai vérifié que chaque image était fidèle à ses données.",
			"J'ai fixé le périmètre et la direction artistique, avec dix chapitres qui ont chacun un sujet et une couleur de lumière. La page d'accueil est un tableau des départs de gare où chaque ligne transforme les mêmes 36 000 points de lumière en la scène de son chapitre. L'essentiel du travail éditorial a été de choisir quels jeux de données méritaient un chapitre et lesquels non.",
			"Chaque chiffre du site est calculé à partir des données. Les erreurs à surveiller étaient celles qui semblaient correctes, comme le Fuji en 3D, qui a été 3,2 fois trop pentu pendant un moment. Il reste quelques approximations et le site le dit, par exemple la source simplifiée du tsunami de 2011 ou la profondeur doublée des plaques en 3D.",
			"Tout le site est en anglais et en japonais. Les animations se mettent en pause hors écran, respectent le réglage de réduction des animations et basculent sur des images fixes sans WebGL, et chaque fond d'écran existe en version bureau (3840×2160) et téléphone (1290×2796).",
			"Il tourne en build statique sur le même serveur que ce portfolio, sans base de données. Le code est sous licence non commerciale, les images sous CC BY-NC, et chaque fournisseur de données est crédité selon ses propres conditions.",
		],
		roleOwned: [
			"Concept, périmètre et les dix chapitres",
			"Direction artistique et système visuel",
			"Page d'accueil en tableau des départs animé",
			"Choix des données (USGS, JMA, NOAA, NASA, Smithsonian, HydroSHEDS)",
			"Revue de chaque rendu et de chaque chiffre",
			"Site bilingue (EN / JP)",
			"Déploiement sur mon propre serveur (Docker, nginx, Traefik)",
			"Licences et crédits des données",
		],
		roleTeam: [
			"Claude Code (site Vue et pipeline de rendu Python)",
		],
		resultLead:
			"Les dix chapitres sont en ligne sur hikari-atlas.com.",
		resultBody: [
			"Chaque chapitre a une animation en direct, une galerie et une section qui explique comment il a été fait et à partir de quelles sources. Les fonds d'écran font quatre-vingt-dix fichiers PNG, où chaque pixel non éclairé est exactement #000000.",
			"Il montre aussi comment je travaille avec l'IA : l'agent écrit le code vite et je vérifie que le résultat est juste, ce qui est le plus difficile.",
		],
		outroLead:
			"En freelance, je suis aussi disponible pour des projets qui partent de données brutes.",
		shotCaptions: [
			"le chapitre séismes, en direct",
			"un fond d'écran et ses téléchargements",
		],
		shotAlts: [
			"Le chapitre Séismes de Hikari Atlas : le tableau des chapitres à gauche, une animation des séismes depuis 1973 qui trace les frontières des plaques du Japon, et les chiffres du chapitre en dessous.",
			"Le fond d'écran Rivières sur Hikari Atlas : chaque tronçon de rivière du Japon éclairé selon son débit, en versions bureau et téléphone à côté des boutons de téléchargement.",
		],
		metaTitle:
			"Hikari Atlas",
		metaDescription:
			"Le Japon dessiné uniquement avec de la lumière à partir de vraies données scientifiques, en dix chapitres et 45 fonds d'écran OLED gratuits, dirigé par moi et construit avec Claude Code.",
	},
	"the-obsidian-table": {
		tagline:
			"Mon site de critiques de restaurants. Je l'ai conçu, construit, et j'écris toujours les critiques.",
		stinger:
			"Chaque restaurant reçoit quatre notes distinctes, pour la qualité, l'ambiance, le prix et le service.",
		goal: [
			"Mes amis me trouvaient difficile en matière de restaurants. Au fil des années la blague est devenue un système de notation, et j'ai fait un site pour le publier. J'ai aussi profité du projet pour apprendre Vue et essayer de construire avec un agent IA.",
			"Je travaille avec React et Next.js et je n'avais jamais rien mis en production en Vue. Vivre deux mois avec ses partis pris sur un vrai projet m'a appris des choses que je n'aurais pas apprises en lisant la documentation.",
			"Pour l'agent IA, toutes les équipes se demandent jusqu'où on peut lui faire confiance, et je voulais me faire ma propre opinion en l'utilisant sur un vrai projet.",
		],
		role: [
			"J'ai conçu le site et écrit à la main environ 70% du frontend, en Vue et TypeScript. J'ai construit la base de données et l'API en dirigeant Claude Code, et j'ai monté le serveur sur lequel il tourne.",
			"J'ai choisi quatre notes plutôt qu'une seule parce qu'un chiffre unique ne décrit jamais correctement un repas. La critique est découpée de la même façon, donc on voit toujours d'où vient une note basse.",
			"J'ai utilisé un agent IA pour le backend volontairement. Générer le code n'était que le début, parce qu'il a ensuite fallu lire du code que je n'avais pas écrit, décider où il était faux, et rester responsable de quelque chose qui doit continuer à tourner.",
			"J'ai loué un serveur pour mettre le site en ligne et je l'ai monté à partir de rien, avec Linux, les comptes utilisateurs, l'accès SSH, le domaine et le DNS via Cloudflare, et Docker derrière Traefik avec certificats automatiques. La connexion à l'administration a un second facteur et une limitation de débit sur les deux étapes, et les photos sont redimensionnées dans le navigateur avant d'être envoyées.",
		],
		roleOwned: [
			"Concept produit et système de notation à quatre axes",
			"Design visuel, de bout en bout",
			"Frontend en Vue 3 et TypeScript (~70% écrit à la main)",
			"Base de données et API, en dirigeant Claude Code",
			"Panneau d'administration : connexion, 2FA TOTP, rate limiting",
			"Pipeline d'images, redimensionnées côté navigateur",
			"Serveur Linux : utilisateurs, SSH, dépendances, déploiement",
			"Domaine et DNS (Cloudflare), Docker, Traefik, TLS",
			"Toutes les critiques du site",
		],
		roleTeam: ["Claude Code (base de données et API)"],
		resultLead:
			"Le site est en ligne, et son serveur fait maintenant tourner ce portfolio aussi.",
		resultBody: [
			"Il est en ligne depuis juillet 2026. J'en suis sorti avec un second framework frontend, et avec l'opinion que le vrai travail avec un agent IA consiste à relire son code et à en rester responsable.",
		],
		outroLead:
			"Je travaille aussi sur les idées des autres, en freelance, même quand rien n'est encore cadré.",
		shotCaptions: ["une critique", "le détail de la g-scale"],
		shotAlts: [
			"Une critique de restaurant sur The Obsidian Table : le nom en japonais, une note sur dix, un carrousel de photos et l'impression écrite.",
			"Le détail de la G-Scale : qualité, ambiance, prix et service notés chacun sur sa propre barre segmentée, à côté de l'adresse et du niveau de prix.",
		],
		metaTitle: "The Obsidian Table",
		metaDescription:
			"Un site de critiques de restaurants en Vue et Express : mon design et mon frontend, une API construite en dirigeant Claude Code, et le serveur qui héberge aujourd'hui ce portfolio.",
	},
	ax3: {
		tagline:
			"La plateforme SaaS de Manzanita, qui transforme la recherche en neurosciences en décisions marketing.",
		stinger:
			"Elle est exploitée sous licence par un grand cabinet de conseil international, et n'a connu qu'une seule panne en cinq ans de production.",
		goal: [
			"Il existe beaucoup de recherche sur les raisons pour lesquelles les gens achètent, mais elle se trouve dans des articles académiques auxquels peu de monde a accès en dehors d'une équipe de recherche. L'équipe de Manzanita en a dépouillé des centaines pour en extraire les calculs qui transforment une série de réponses en un profil de personnalité fiable. Mon objectif était de comprendre tout cela assez bien pour construire une plateforme autour.",
			"À partir de ces profils, ax3 regroupe une audience en clusters selon la personnalité. Il montre à une marque les traits psychologiques propres à chaque cluster, et lesquels peuvent servir à déclencher l'action.",
			"Le plus dur a été de présenter les résultats. La donnée psychométrique est dense et facile à mal interpréter, et une équipe marketing qui agit sur un cluster mal compris peut faire de vrais dégâts. Il a fallu des années d'itérations pour trouver comment la montrer, afin que les clients lisent correctement leurs clusters et s'en servent avec confiance.",
			"J'ai aussi travaillé entre trois équipes (data science, psychologie/communication et marketing) qui ne parlaient pas naturellement la même langue. Et comme la plateforme contient des données personnelles sensibles, il fallait les traiter de manière responsable.",
		],
		role: [
			"J'ai mené ax3 du premier prototype à la production et je l'ai piloté pendant huit ans, dont six en solo et les deux derniers avec un développeur junior que j'ai encadré. La recherche en neurosciences et en psychométrie venait de l'équipe scientifique de Manzanita, et j'étais chargé d'en faire un produit.",
			"Je passais l'essentiel de mes journées à coder, mais j'ai aussi dû apprendre assez de data science, de psychologie et de marketing pour pouvoir challenger chaque équipe, et pour transformer ce qu'elles me donnaient en quelque chose qu'un logiciel puisse faire. Les calculs devaient d'abord être justes, car tout ce que les clients voyaient en dépendait.",
			"J'ai conçu tout le produit sur Figma, avec la charte graphique, le système de composants et les prototypes. J'ai travaillé avec l'équipe neurosciences pour comprendre ce que signifiait chaque métrique avant de décider comment l'afficher, et j'ai repris de nombreuses fois la présentation des résultats.",
			"Côté ingénierie, j'étais responsable de toute l'architecture, avec un backend Django et PostgreSQL, un frontend Next.js et TypeScript, et le modèle de données derrière les évaluations et les clusters. Je me suis aussi occupé des intégrations, dont Stripe pour les paiements, AWS S3 pour les données sensibles, et OpenAI et Imagen pour la génération de contenu.",
			"J'ai aussi géré l'infrastructure, un serveur Linux avec NGINX, et Cloudflare pour les DNS et les certificats SSL de plusieurs domaines. À cause des données sensibles, j'étais également responsable de la sécurité applicative, de la politique de sécurité de l'information et du plan de reprise d'activité de l'entreprise.",
			"Il y avait aussi toute la partie humaine. J'ai géré la roadmap et le périmètre des versions, encadré un développeur junior et plusieurs stagiaires en design et en développement, et rencontré moi-même les clients pour leur expliquer la plateforme et comprendre ce dont ils avaient besoin.",
		],
		roleOwned: [
			"Roadmap produit et périmètre des versions (Jira)",
			"Design UX/UI, design system, prototypage (Figma)",
			"Traduction des résultats psychométriques en logique produit",
			"Architecture frontend (Next.js, TypeScript)",
			"Architecture backend et base de données (Django, PostgreSQL)",
			"Modèle de données des évaluations et des clusters",
			"Intégrations tierces (Stripe, AWS S3, OpenAI, Imagen)",
			"Serveur Linux, NGINX, DNS et SSL",
			"Traitement des données sensibles et sécurité applicative",
			"Politiques de sécurité (PSI, PRA)",
			"Encadrement : 1 développeur junior, stagiaires design et dev",
			"Échanges techniques avec les clients",
		],
		roleTeam: [
			"Équipe neurosciences",
			"Équipe data science",
			"1 développeur junior (2 dernières années)",
			"Stagiaires design et développement",
			"Direction de l'entreprise",
		],
		resultLead:
			"Un cabinet de conseil international l'utilise aujourd'hui avec ses propres clients.",
		resultBody: [
			"ax3 a commencé comme un prototype Django et est devenu un SaaS en production sur sa propre infrastructure, utilisé pour des marques en anglais et en japonais. Au total, environ 200 000 profils utilisateurs ont été traités sur plus de 95 traits psychologiques, et la plateforme a servi à 25 analyses clients.",
		],
		outroLead:
			"Je prends ce type de projet en freelance, du premier prototype à la plateforme en production.",
		outroPartner:
			"Pour des questions sur ax3 lui-même, ou un partenariat autour de la plateforme :",
		shotCaptions: ["analyse d'un projet", "brief généré"],
		shotAlts: [
			"L'onglet analytique d'un projet ax3 : personnes et publications analysées, les termes sources qui ont suscité le plus d'engagement, la répartition de l'audience en quatre clusters et le sentiment par terme.",
			"Un brief de communication dans ax3 : les clusters qu'un trait touche, qui sont ces personnes, comment les faire réagir, et trois exemples d'annonces générés.",
		],
		metaTitle: "ax3",
		metaDescription:
			"La plateforme SaaS de Manzanita entre neurosciences et marketing, menée du premier prototype à la production et pilotée pendant huit ans.",
	},
	manzanita: {
		tagline:
			"Le site public de Manzanita, l'entreprise de Tokyo derrière ax3, en anglais et en japonais. Il a été construit par un développeur junior que j'encadrais.",
		stinger:
			"Il est en ligne dans les deux langues depuis 2023, et génère les demandes pour lesquelles il a été construit.",
		goal: [
			"L'ancien site de Manzanita ne représentait plus l'entreprise. Le nouveau devait expliquer le marketing Gen3 à quelqu'un qui n'en avait jamais entendu parler, assez clairement pour qu'il écrive à la fin.",
			"C'était aussi une façon de former le développeur junior de mon équipe. Jusque-là, il n'avait construit que des fonctionnalités dans ax3, dans une architecture déjà décidée par quelqu'un d'autre, et il lui fallait un projet à mener de la première maquette au service en production. Un site vitrine avait la bonne taille pour ça, avec une vraie échéance mais un périmètre qu'il pouvait garder en tête.",
			"La difficulté, c'était d'avoir deux langues. Le site est une longue page de texte marketing, et le japonais n'a ni la même longueur ni la même densité, donc chaque section devait tenir dans les deux.",
		],
		role: [
			"J'étais lead technique et mentor sur ce projet. Le développeur junior a écrit l'essentiel du site. Nous l'avons conçu ensemble, j'ai relu son travail, et nous avons fait le déploiement ensemble.",
			"Avant de construire la moindre page, nous avons repris ce que chaque section devait dire et dans quel ordre. Il récupérait les textes de l'équipe marketing et je relisais la structure, puis les détails, comme les espacements, des problèmes d'accessibilité qu'il n'avait pas encore rencontrés, et des mises en page qui fonctionnaient en anglais et s'effondraient en japonais.",
			"Les retours se faisaient par tours, d'abord les miens, puis ceux de toute l'entreprise, le marketing sur le message et tout le monde sur la question de savoir si le site remplissait sa mission. Je pense que travailler à partir de tous ces retours lui a été plus utile que de suivre mon avis.",
			"Il n'avait jamais rien déployé, donc nous l'avons fait ensemble sur le serveur Linux, avec l'application Next.js, un petit service Django pour le formulaire de contact, et NGINX devant les deux. Il exécutait les étapes et je lui expliquais à quoi servait chacune.",
		],
		roleOwned: [
			"Structure, hiérarchie et ordre des sections",
			"Direction artistique, à deux",
			"Revue de design : espacements, cohérence, accessibilité",
			"Revue de code",
			"Revue des mises en page bilingues (EN / JP)",
			"Serveur Linux, mise en service, NGINX",
			"Premier déploiement, fait ensemble",
			"Encadrement et tours de relecture",
		],
		roleTeam: [
			"Développeur junior (réalisation)",
			"Équipe marketing (textes)",
			"Relecture par toute l'entreprise",
		],
		resultLead:
			"Le développeur junior a mené un site entier de la maquette à la mise en ligne.",
		resultBody: [
			"C'est la page vers laquelle Manzanita oriente les gens. Elle explique le Gen3 en partant de zéro et se termine par un formulaire de contact. Depuis la mise en ligne, elle a demandé de la maintenance, mais pas de développement supplémentaire.",
		],
		outroLead:
			"En freelance, je peux construire un site comme celui-ci, ou accompagner l'équipe qui le construit.",
		shotCaptions: ["l'étude de cas gen3, en anglais", "la même section, en japonais"],
		shotAlts: [
			"La section étude de cas Gen3 du site de Manzanita en anglais : une chaîne de fitness nationale, un CTR multiplié par 5 sur 3,3 millions d'impressions.",
			"La même section en japonais, la mise en page tenant face à une longueur et une densité de texte différentes.",
		],
		metaTitle: "Manzanita",
		metaDescription:
			"Le site bilingue de Manzanita, reconstruit en Next.js par le développeur junior que j'ai accompagné sur son premier projet mené de bout en bout.",
	},
	cominauv: {
		tagline:
			"Un site de cinq pages pour une carrière d'améthyste, en français et en anglais, construit à la main à partir d'une charte graphique pensée pour le papier.",
		stinger:
			"Les cinq pages sont écrites à la main, et il n'y a rien à y maintenir à jour.",
		goal: [
			"Un studio de design avait déjà fait la charte graphique, avec une police de titrage, un accent vert, des coupes de sections en diagonale et un logo cristal géométrique. Je devais en faire un site qui fonctionne sans rien changer à ce que le studio avait décidé, et sans designer vers qui me tourner.",
			"Le client voulait le moins de JavaScript possible, donc je n'ai utilisé ni framework ni étape de build, et il n'y a pas un seul fichier .js sur le site. Les seuls scripts sont quelques blocs en ligne pour le menu mobile, le sélecteur de calibre sur les fiches produits et l'année du copyright.",
			"Le site avait un rôle commercial. Six sections expliquent la carrière, les produits et les visites, et se terminent sur une page destinée aux investisseurs. Il est en français, avec la page d'accueil et la page visites également en anglais.",
		],
		role: [
			"J'ai conçu la mise en page et écrit chaque page à la main, y compris les versions anglaises de la page d'accueil et de la page visites. La charte venait du studio, et les textes et les photos du client.",
			"Le plus intéressant a été d'adapter à l'écran une charte pensée pour le papier. Les bords en diagonale devaient tenir à toutes les largeurs, la police de titrage devait rester lisible sur un téléphone, et le catalogue demandait un design à lui pour ses calibres et ses grilles tarifaires.",
			"Sans framework, il n'y a pas de composants à réutiliser et chaque page est écrite en entier, donc la cohérence tenait à la feuille de style et à un peu de discipline.",
			"Le client ne voulait pas d'IA sur le projet, donc je n'en ai pas utilisé.",
		],
		roleOwned: [
			"Tout le design web à partir de la charte fournie",
			"Chaque page, HTML et CSS écrits à la main",
			"Mise en page responsive, sections diagonales comprises",
			"Catalogue produits : calibres, grilles tarifaires",
			"Pages bilingues (FR / EN)",
			"Favicons, manifest, sitemap, métadonnées SEO",
		],
		roleTeam: [
			"Studio de design (charte graphique)",
			"Client (textes, photographies, revue de presse)",
		],
		resultLead:
			"La charte papier est devenue un site qui fonctionne, en deux langues.",
		resultBody: [
			"Le projet n'a jamais trouvé son financement, et l'entreprise comme son domaine ont disparu depuis. Comme le site n'est fait que de fichiers statiques, il s'ouvre encore depuis un dossier local exactement comme en production.",
		],
		outroLead:
			"Ce genre de contraintes ne me dérange pas, et je prends aussi de petits sites en freelance.",
		shotCaptions: ["le système de sections", "le catalogue produits"],
		shotAlts: [
			"Deux sections de la page d'accueil de cominauv se rejoignant sur une coupe en diagonale, sombre en haut et claire en bas, avec la gamme de produits et ses photographies en dessous.",
			"Le catalogue produits de cominauv : chaque qualité d'améthyste en fiche, avec calibres, photographie, description et grille tarifaire.",
		],
		metaTitle: "cominauv",
		metaDescription:
			"Un site bilingue pour une carrière d'améthyste française, construit à la main en HTML et CSS à partir d'une charte fournie, sans framework ni build.",
	},
};

export const PROJECT_COPY: Record<Locale, CopyBySlug> = {
	en: EN_COPY,
	fr: FR_COPY,
};

// Shared chrome for every detail page.
export interface ProjectUi {
	back: string;
	visitSite: string;
	repo: string;
	offline: string;
	goalHeading: string;
	roleHeading: string;
	buildHeading: string;
	resultHeading: string;
	outroHeading: string;
	owned: string;
	workedWith: string;
	clients: string;
	expand: string;
	collapse: string;
	shotPending: string;
	prev: string;
	next: string;
}

export const PROJECT_UI: Record<Locale, ProjectUi> = {
	en: {
		back: "back to projects",
		visitSite: "visit site",
		repo: "repo",
		offline: "site offline",
		goalHeading: "> the_goal",
		roleHeading: "> my_role",
		buildHeading: "> the_build",
		resultHeading: "> the_result",
		outroHeading: "> what_next",
		owned: "OWNED",
		workedWith: "WORKED WITH",
		clients: "PARTNERS",
		expand: "> read_more",
		collapse: "> show_less",
		shotPending: "screenshot pending",
		prev: "prev",
		next: "next",
	},
	fr: {
		back: "retour aux projets",
		visitSite: "voir le site",
		repo: "dépôt",
		offline: "site hors ligne",
		goalHeading: "> l_objectif",
		roleHeading: "> mon_role",
		buildHeading: "> la_stack",
		resultHeading: "> le_resultat",
		outroHeading: "> la_suite",
		owned: "PRIS EN CHARGE",
		workedWith: "EN COLLABORATION AVEC",
		clients: "PARTENAIRES",
		expand: "> lire_la_suite",
		collapse: "> reduire",
		shotPending: "capture à venir",
		prev: "précédent",
		next: "suivant",
	},
};

export function getProject(slug: string): ProjectMeta | undefined {
	return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectCopy(
	slug: string,
	locale: Locale,
): ProjectCopy | undefined {
	return PROJECT_COPY[locale][slug];
}

// A card only links to a detail page once that page has content to show.
export function hasCaseStudy(slug: string): boolean {
	return Boolean(getProject(slug) && PROJECT_COPY.en[slug] && PROJECT_COPY.fr[slug]);
}

/** Previous/next detail pages, for the footer pager. Wraps around. */
export function adjacentProjects(slug: string): {
	prev?: ProjectMeta;
	next?: ProjectMeta;
} {
	const withPages = PROJECTS.filter((project) => hasCaseStudy(project.slug));
	if (withPages.length < 2) return {};
	const index = withPages.findIndex((project) => project.slug === slug);
	if (index === -1) return {};
	const prev = withPages[(index - 1 + withPages.length) % withPages.length];
	const next = withPages[(index + 1) % withPages.length];
	// With only two case studies the wrap makes both ends the same page:
	// one link, not the same one pointed at twice.
	if (prev === next) return { next };
	return { prev, next };
}
