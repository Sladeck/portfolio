export interface MetaDictionary {
	titles: Record<"" | "about" | "projects" | "changelog" | "contact" | "inspiration", string>;
	descriptions: Record<"" | "about" | "projects" | "changelog" | "contact" | "inspiration", string>;
}

export interface LabelValue {
	label: string;
	value: string;
}

export interface Dictionary {
	meta: MetaDictionary;
	nav: {
		role: string;
		cta: string;
		menuOpen: string;
		menuClose: string;
		links: {
			home: string;
			about: string;
			projects: string;
		};
	};
	langSwitch: {
		english: string;
		french: string;
	};
	home: {
		metaNode: string;
		metaAvailable: string;
		subtitle: string;
		tagline: string;
		hireMe: string;
		viewWork: string;
		servicesTitle: string;
		servicesBadge: string;
		services: LabelValue[];
		toolsetTitle: string;
		toolsetBadge: string;
		toolset: LabelValue[];
		languagesTitle: string;
		languagesBadge: string;
		languages: LabelValue[];
		inspirationLinkLabel: string;
		/** Recommendation from LinkedIn, shown under the actions. */
		quote: {
			text: string;
			author: string;
			role: string;
			/** Link text pointing at the original on LinkedIn. */
			source: string;
			/** Set when the text is a translation of the original. */
			note?: string;
		};
	};
	about: {
		paragraphs: string[];
		toolbeltTitle: string;
		adjacentFieldsTitle: string;
		adjacentFields: string[];
		outsideWorkTitle: string;
		hobbies: string[];
	};
	projects: {
		changelogLink: string;
		repoLabel: string;
		offlineLabel: string;
		/** Card link to a case study. The "> " prompt in front of it is
		    markup, not part of the string. */
		readMore: string;
		/** GitHub counts line: "GitHub: 52 stars, 4 forks". The prefix
		    carries its own colon so French can put a space before it. */
		githubPrefix: string;
		starLabel: string;
		starsLabel: string;
		forkLabel: string;
		forksLabel: string;
		badges: {
			personal: string;
			platform: string;
			companySite: string;
			clientWork: string;
			openSource: string;
		};
		descriptions: {
			guidance: string;
			portkeep: string;
			hikari: string;
			obsidian: string;
			ax3: string;
			manzanita: string;
			cominauv: string;
		};
	};
	contact: {
		heading: string;
		intro: string;
		/** Each field: the terminal flag, a plain-words hint shown beside
		    it (part of the label, so it stays visible while typing), and an
		    example as the placeholder. */
		fromLabel: string;
		fromHint: string;
		fromPlaceholder: string;
		replyToLabel: string;
		replyToHint: string;
		replyToPlaceholder: string;
		bodyLabel: string;
		bodyHint: string;
		bodyPlaceholder: string;
		submit: string;
		statusSending: string;
		statusSent: string;
		statusError: string;
		/** Rate-limited. The address is appended by the component. */
		statusLimited: string;
		directLabel: string;
		channelsLabel: string;
	};
	inspiration: {
		heading: string;
		paragraphs: string[];
		captions: {
			terminal: string;
			warhammer: string;
			oldTv: string;
		};
		alts: {
			terminal: string;
			warhammer: string;
			oldTv: string;
		};
	};
	changelog: {
		introPrefix: string;
		introSuffix: string;
		errorState: string;
		loadingState: string;
		emptyState: string;
		commitTag: string;
	};
}

const SITE_NAME = "Moulin Guillaume";

const en: Dictionary = {
	meta: {
		titles: {
			"": `${SITE_NAME} · Freelance Full-Stack Engineer`,
			about: `About · ${SITE_NAME}`,
			projects: `Projects · ${SITE_NAME}`,
			changelog: `Changelog · ${SITE_NAME}`,
			contact: `Contact · ${SITE_NAME}`,
			inspiration: `Inspiration · ${SITE_NAME}`,
		},
		descriptions: {
			"": "Freelance full-stack engineer based in France: I build, secure and take over web products. Django, React and Next.js, eight years shipping end to end.",
			about: "Eight years on a SaaS platform in Japan, from intern to leading a small team, and now freelance in France.",
			projects: "Selected projects and my role in each: ax3.io, GUIdance, PortKeep, Hikari Atlas, Manzanita, The Obsidian Table and cominauv.",
			changelog: "Latest public commits from github.com/Sladeck.",
			contact: "Contact details and form for freelance work. Replies within 24 hours on weekdays.",
			inspiration: "The references behind this site's terminal look.",
		},
	},
	nav: {
		role: "/ full-stack engineer",
		cta: "> initiate_contact",
		menuOpen: "MENU",
		menuClose: "CLOSE",
		links: {
			home: "~/home",
			about: "~/about",
			projects: "~/projects",
		},
	},
	langSwitch: {
		english: "EN",
		french: "FR",
	},
	home: {
		metaNode: "NODE: REMOTE · STATUS:",
		metaAvailable: "AVAILABLE",
		subtitle: "Freelance full-stack engineer",
		tagline:
			"I build, secure and take over web products for startups and growing teams, on my own or alongside the developers already there. Eight years shipping a SaaS end to end, now freelance from France.",
		hireMe: "> hire_me",
		viewWork: "> view_work",
		servicesTitle: "SERVICES",
		servicesBadge: "FREELANCE",
		services: [
			{ label: "BUILD", value: "MVPs, SaaS platforms and internal tools, from the first design to a running service." },
			{ label: "HARDEN", value: "Security, sessions, rate limiting and infrastructure on an existing Python or JavaScript app." },
			{ label: "TAKE OVER", value: "Pick up a product someone else built, keep it running, and keep shipping features." },
		],
		toolsetTitle: "TOOLSET",
		toolsetBadge: "8 YRS",
		toolset: [
			{ label: "LANGUAGES", value: "Python · TypeScript · JavaScript" },
			{ label: "FRAMEWORKS", value: "Django · DRF · FastAPI · Node.js · React · Next.js · Vue.js" },
			{ label: "DATA", value: "PostgreSQL · MySQL · Redis" },
			{ label: "INFRASTRUCTURE", value: "Docker · AWS · Cloudflare · NGINX · Linux · Sentry" },
			{ label: "INTEGRATIONS", value: "Stripe · OpenAI · Google Imagen" },
			{ label: "SECURITY", value: "Security policy · Disaster recovery · Personal data" },
			{ label: "DESIGN", value: "UX/UI · Figma" },
			{ label: "LEADERSHIP", value: "Team Lead · Mentoring" },
		],
		languagesTitle: "LANGUAGES",
		languagesBadge: "3",
		languages: [
			{ label: "FRENCH", value: "Native" },
			{ label: "ENGLISH", value: "Fluent" },
			{ label: "JAPANESE", value: "Lower intermediate" },
		],
		inspirationLinkLabel: "Where the design came from",
		quote: {
			text: "Hard working and engaged, Guillaume showed good capabilities in learning new technologies at every layer of the stack […] Given the chance, I'd work with Guillaume again.",
			author: "Ryan McGrath",
			role: "my direct manager at Manzanita",
			source: "on LinkedIn",
		},
	},
	about: {
		paragraphs: [
			"At the end of my third year of a Bachelor's in Paris, I moved to Japan alone, left family and friends behind, and joined a small startup called Manzanita to build ax3.io, a SaaS platform mixing real neuroscience research with marketing. I stayed eight years.",
			"I started as an intern, became the sole full-time developer with a junior's title and a lead's responsibilities, then grew into a platform engineer leading a small team. The company was small, so I did a bit of everything. I designed and developed the product, ran the office's IT, mentored junior developers and designers, acted as security officer, wrote documentation and privacy policies, and met clients to explain the tech myself. That tech is now used by a major international consulting company.",
			"All of it was in a foreign country and a foreign language, which is why an unfamiliar codebase or a tight brief doesn't worry me. I'm now back in France and work as a freelancer, building, securing and taking over web products.",
		],
		toolbeltTitle: "TOOLBELT",
		adjacentFieldsTitle: "ADJACENT FIELDS",
		adjacentFields: [
			"NEUROSCIENCE",
			"PSYCHOLOGY",
			"MARKETING",
			"DATA SCIENCE",
			"MENTORING",
			"PRIVACY & SECURITY",
			"PROJECT MANAGEMENT",
			"TEAM MANAGEMENT",
			"TEACHING",
		],
		outsideWorkTitle: "OUTSIDE WORK",
		hobbies: [
			"MOVIES",
			"FANTASY",
			"SCI-FI",
			"NATURE",
			"PRIVACY & SECURITY",
			"GAMING",
			"METAL/ROCK",
			"HIKING",
			"FOOD & CUISINE",
		],
	},
	projects: {
		changelogLink: "> See latest changelogs...",
		repoLabel: "repo",
		offlineLabel: "OFFLINE",
		readMore: "read_case_study",
		githubPrefix: "GitHub:",
		starLabel: "star",
		starsLabel: "stars",
		forkLabel: "fork",
		forksLabel: "forks",
		badges: {
			personal: "PERSONAL",
			platform: "PLATFORM",
			companySite: "COMPANY SITE",
			clientWork: "CLIENT WORK",
			openSource: "OPEN SOURCE",
		},
		descriptions: {
			guidance:
				"An open-source Claude plugin with design rules and their sources. On 12 test projects, Claude fixes 97 to 100% of the problems with it, and 69 to 87% on its own.",
			portkeep:
				"A free, open-source desktop app to manage local dev servers from one list, by hand or through an AI agent. I decided what it does and how it looks, and Claude Code wrote the code.",
			hikari:
				"Japan drawn with light from real scientific data, with ten chapters and 45 free wallpapers. I directed the project and checked the data, and Claude Code wrote most of the code.",
			obsidian:
				"My reviews of the restaurants I love around the world. I designed the site and wrote most of the frontend, built the API by directing Claude Code, and set up the server.",
			ax3:
				"A marketing platform based on neuroscience, licensed by a major consulting firm. I led product, design and engineering for eight years, with one outage in five years.",
			manzanita:
				"The site of the company behind ax3, in English and Japanese. A junior developer built it with me as tech lead, and I reviewed his work and went through the deployment with him.",
			cominauv:
				"A site for an amethyst quarry, in French and English. I wrote it by hand in HTML and CSS from a print brand guide, because the client wanted as little JavaScript as possible.",
		},
	},
	contact: {
		heading: "> initiate_contact",
		intro:
			"Freelance and currently available for new projects. Tell me what's broken or what needs building, and I'll reply within 24 hours on weekdays.",
		fromLabel: "--from",
		fromHint: "your name and company",
		fromPlaceholder: "Jane Smith, Acme",
		replyToLabel: "--reply-to",
		replyToHint: "the email I should reply to",
		replyToPlaceholder: "jane@acme.com",
		bodyLabel: "--body",
		bodyHint: "what you need, by when, budget range",
		bodyPlaceholder: "Hi Guillaume, \u2026",
		submit: "> send --now",
		statusSending: "sending...",
		statusSent: "sent, I'll reply within 24 hours on weekdays",
		statusError: "failed to send, email me directly instead",
		statusLimited: "too many attempts, email me directly at",
		directLabel: "DIRECT",
		channelsLabel: "CHANNELS",
	},
	inspiration: {
		heading: "> inspiration",
		paragraphs: [
			"This portfolio draws its look from three things: the computer terminals I work in every day, Warhammer 40k, one of my favorite fantasy universes, and old cathode-ray TVs, with their scanlines and that faint green sweep rolling down the screen.",
			"I wanted to push the effects and animations further, but pulled back. This is still a page professionals will look at, and I didn't want anyone waiting on an animation or getting annoyed by one.",
			"I hope you enjoy the result as much as I do. And if it's not your taste, don't worry, I can do plenty of more conventional work too.",
		],
		captions: {
			terminal: "TERMINAL",
			warhammer: "WARHAMMER 40K",
			oldTv: "CATHODE-RAY TV",
		},
		alts: {
			terminal: "A computer terminal",
			warhammer: "Warhammer 40k artwork",
			oldTv: "An old cathode-ray TV",
		},
	},
	changelog: {
		introPrefix: "Live from",
		introSuffix: ": latest 20 commits.",
		errorState: "Could not reach GitHub right now.",
		loadingState: "Fetching activity…",
		emptyState: "No recent public commits found.",
		commitTag: "COMMIT",
	},
};

const fr: Dictionary = {
	meta: {
		titles: {
			"": `${SITE_NAME} · Ingénieur Full-Stack Freelance`,
			about: `À propos · ${SITE_NAME}`,
			projects: `Projets · ${SITE_NAME}`,
			changelog: `Changelog · ${SITE_NAME}`,
			contact: `Contact · ${SITE_NAME}`,
			inspiration: `Inspiration · ${SITE_NAME}`,
		},
		descriptions: {
			"": "Ingénieur full-stack freelance basé en France : je construis, sécurise et reprends des produits web. Django, React et Next.js, huit ans à livrer de bout en bout.",
			about: "Huit ans sur une plateforme SaaS au Japon, de stagiaire à responsable d'une petite équipe, et aujourd'hui freelance en France.",
			projects: "Une sélection de projets et mon rôle dans chacun : ax3.io, GUIdance, PortKeep, Hikari Atlas, Manzanita, The Obsidian Table et cominauv.",
			changelog: "Derniers commits publics depuis github.com/Sladeck.",
			contact: "Coordonnées et formulaire pour une mission freelance. Réponse sous 24 heures en semaine.",
			inspiration: "Les références derrière le style terminal de ce site.",
		},
	},
	nav: {
		role: "/ ingénieur full-stack",
		cta: "> initier_contact",
		menuOpen: "MENU",
		menuClose: "FERMER",
		links: {
			home: "~/home",
			about: "~/à-propos",
			projects: "~/projets",
		},
	},
	langSwitch: {
		english: "EN",
		french: "FR",
	},
	home: {
		metaNode: "NODE: DISTANT · STATUT:",
		metaAvailable: "DISPONIBLE",
		subtitle: "Ingénieur full-stack freelance",
		tagline:
			"Je construis, sécurise et reprends des produits web pour des startups et des équipes en croissance, seul ou avec les développeurs déjà en place. Huit ans à livrer un SaaS de bout en bout, désormais freelance depuis la France.",
		hireMe: "> me_recruter",
		viewWork: "> voir_projets",
		servicesTitle: "SERVICES",
		servicesBadge: "FREELANCE",
		services: [
			{ label: "CONSTRUIRE", value: "MVP, plateformes SaaS et outils internes, du premier écran de design au service en ligne." },
			{ label: "SÉCURISER", value: "Sécurité, sessions, limitation de débit et infrastructure sur une application Python ou JavaScript existante." },
			{ label: "REPRENDRE", value: "Reprendre un produit construit par d'autres, le maintenir en ligne et continuer à livrer des fonctionnalités." },
		],
		toolsetTitle: "OUTILS",
		toolsetBadge: "8 ANS",
		toolset: [
			{ label: "LANGAGES", value: "Python · TypeScript · JavaScript" },
			{ label: "FRAMEWORKS", value: "Django · DRF · FastAPI · Node.js · React · Next.js · Vue.js" },
			{ label: "DONNÉES", value: "PostgreSQL · MySQL · Redis" },
			{ label: "INFRASTRUCTURE", value: "Docker · AWS · Cloudflare · NGINX · Linux · Sentry" },
			{ label: "INTÉGRATIONS", value: "Stripe · OpenAI · Google Imagen" },
			{ label: "SÉCURITÉ", value: "Politique de sécurité · Plan de reprise · Données personnelles" },
			{ label: "DESIGN", value: "UX/UI · Figma" },
			{ label: "LEADERSHIP", value: "Lead d'équipe · Mentorat" },
		],
		languagesTitle: "LANGUES",
		languagesBadge: "3",
		languages: [
			{ label: "FRANÇAIS", value: "Natif" },
			{ label: "ANGLAIS", value: "Courant" },
			{ label: "JAPONAIS", value: "Pré-intermédiaire" },
		],
		inspirationLinkLabel: "D'où vient ce design",
		quote: {
			text: "Travailleur et impliqué, Guillaume a montré de bonnes capacités à apprendre de nouvelles technologies à tous les niveaux de la stack […] Si l'occasion se présentait, je retravaillerais avec Guillaume.",
			author: "Ryan McGrath",
			role: "mon responsable direct chez Manzanita",
			source: "sur LinkedIn",
			note: "traduit de l'anglais",
		},
	},
	about: {
		paragraphs: [
			"À la fin de ma troisième année de licence à Paris, je suis parti seul au Japon, laissant famille et amis derrière moi, pour rejoindre une petite startup appelée Manzanita et construire ax3.io, une plateforme SaaS mêlant recherche en neurosciences et marketing. J'y suis resté huit ans.",
			"J'ai commencé comme stagiaire, je suis devenu l'unique développeur à temps plein, avec un titre de junior et des responsabilités de lead, puis j'ai évolué vers un rôle d'ingénieur plateforme à la tête d'une petite équipe. L'entreprise était petite, donc j'ai fait un peu de tout. J'ai conçu et développé le produit, géré l'informatique du bureau, encadré développeurs et designers juniors, joué le rôle de responsable sécurité, rédigé documentation et politiques de confidentialité, et rencontré les clients pour leur expliquer la technique moi-même. ax3.io est aujourd'hui utilisé par un grand cabinet de conseil international.",
			"Tout cela s'est passé dans un pays étranger et dans une langue étrangère, et c'est pourquoi un code inconnu ou un cahier des charges serré ne m'inquiète pas. Je suis maintenant de retour en France, où je construis, sécurise et reprends des produits web en freelance.",
		],
		toolbeltTitle: "BOÎTE À OUTILS",
		adjacentFieldsTitle: "DOMAINES CONNEXES",
		adjacentFields: [
			"NEUROSCIENCES",
			"PSYCHOLOGIE",
			"MARKETING",
			"SCIENCE DES DONNÉES",
			"MENTORAT",
			"CONFIDENTIALITÉ & SÉCURITÉ",
			"GESTION DE PROJET",
			"GESTION D'ÉQUIPE",
			"ENSEIGNEMENT",
		],
		outsideWorkTitle: "EN DEHORS DU TRAVAIL",
		hobbies: [
			"FILMS",
			"FANTASY",
			"SCIENCE-FICTION",
			"NATURE",
			"CONFIDENTIALITÉ & SÉCURITÉ",
			"JEUX VIDÉO",
			"METAL/ROCK",
			"RANDONNÉE",
			"CUISINE & GASTRONOMIE",
		],
	},
	projects: {
		changelogLink: "> Voir les derniers changelogs...",
		repoLabel: "dépôt",
		offlineLabel: "HORS LIGNE",
		readMore: "lire_l_etude",
		githubPrefix: "GitHub\u00a0:",
		starLabel: "étoile",
		starsLabel: "étoiles",
		forkLabel: "fork",
		forksLabel: "forks",
		badges: {
			personal: "PERSONNEL",
			platform: "PLATEFORME",
			companySite: "SITE D'ENTREPRISE",
			clientWork: "TRAVAIL CLIENT",
			openSource: "OPEN SOURCE",
		},
		descriptions: {
			guidance:
				"Un plugin Claude gratuit et open source, avec des règles de design d'interface et leurs sources. Sur 12 projets de test, Claude corrige 97 à 100% des problèmes avec lui, et 69 à 87% tout seul.",
			portkeep:
				"Une application de bureau gratuite et open source pour gérer ses serveurs de dev locaux dans une seule liste, à la main ou via un agent IA. J'ai décidé de ce qu'elle fait, Claude Code a écrit le code.",
			hikari:
				"Le Japon dessiné avec de la lumière à partir de vraies données, en dix chapitres et 45 fonds d'écran gratuits. J'ai dirigé le projet et vérifié les données, Claude Code a écrit l'essentiel du code.",
			obsidian:
				"Mes critiques des restaurants que j'aime à travers le monde. J'ai conçu le site, écrit la plus grande partie du frontend, construit l'API en dirigeant Claude Code, et monté le serveur.",
			ax3:
				"Une plateforme marketing fondée sur les neurosciences, sous licence chez un grand cabinet de conseil. J'ai mené produit, design et ingénierie pendant huit ans, avec ~200 000 profils et une seule panne en cinq ans.",
			manzanita:
				"Le site de l'entreprise derrière ax3, en anglais et en japonais. Un développeur junior que j'encadrais l'a construit, et j'ai participé au design, relu son travail et fait le premier déploiement avec lui.",
			cominauv:
				"Un site pour une carrière d'améthyste, en français et en anglais. Je l'ai écrit à la main en HTML et CSS à partir d'une charte papier, parce que le client voulait le moins de JavaScript possible.",
		},
	},
	contact: {
		heading: "> initier_contact",
		intro:
			"Freelance et actuellement disponible pour de nouveaux projets. Dites-moi ce qui est cassé ou ce qu'il faut construire, je vous réponds sous 24 heures en semaine.",
		fromLabel: "--de",
		fromHint: "votre nom et votre société",
		fromPlaceholder: "Camille Martin, Acme",
		replyToLabel: "--reponse-a",
		replyToHint: "l'email où vous répondre",
		replyToPlaceholder: "camille@acme.fr",
		bodyLabel: "--message",
		bodyHint: "votre besoin, vos délais, votre budget",
		bodyPlaceholder: "Bonjour Guillaume, \u2026",
		submit: "> envoyer --maintenant",
		statusSending: "envoi en cours...",
		statusSent: "envoyé, je vous réponds sous 24 heures en semaine",
		statusError: "échec de l'envoi, écrivez-moi directement",
		statusLimited: "trop de tentatives, écrivez-moi directement à",
		directLabel: "DIRECT",
		channelsLabel: "CANAUX",
	},
	inspiration: {
		heading: "> inspiration",
		paragraphs: [
			"Ce portfolio tire son style de trois choses : les terminaux informatiques dans lesquels je travaille chaque jour, Warhammer 40k, l'un de mes univers fantastiques préférés, et les vieilles télés à tube cathodique, avec leurs lignes de balayage et ce léger filet vert qui descend l'écran.",
			"J'ai voulu pousser les effets et les animations plus loin, mais je me suis retenu. Cette page reste quelque chose que des professionnels vont consulter, et je ne voulais pas qu'on attende une animation ou qu'on s'en agace.",
			"J'espère que vous apprécierez le résultat autant que moi. Et si ce n'est pas votre style, pas de souci, je sais aussi faire beaucoup plus conventionnel.",
		],
		captions: {
			terminal: "TERMINAL",
			warhammer: "WARHAMMER 40K",
			oldTv: "TÉLÉ À TUBE CATHODIQUE",
		},
		alts: {
			terminal: "Un terminal informatique",
			warhammer: "Illustration Warhammer 40k",
			oldTv: "Une vieille télé à tube cathodique",
		},
	},
	changelog: {
		introPrefix: "En direct de",
		introSuffix: " : les 20 derniers commits.",
		errorState: "Impossible de joindre GitHub pour le moment.",
		loadingState: "Récupération de l'activité…",
		emptyState: "Aucun commit public récent trouvé.",
		commitTag: "COMMIT",
	},
};

export const dictionaries = { en, fr } as const;
