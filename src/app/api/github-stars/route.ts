import { connection } from "next/server";
import { PROJECTS } from "../../i18n/projects";

// Star and fork counts for the projects that show them, keyed by slug. Visitors
// call this each time they open the page, and the answer is computed at
// that moment rather than prerendered.
//
// GitHub is still asked at most once every five minutes: without a token
// it allows 60 calls an hour per server, and the changelog route spends
// up to ~41 of those on its hourly refresh. The cache lives in this
// server process. When the five minutes are up the next visitor waits for
// the fresh number instead of being served the old one, and if GitHub
// fails (rate limit, outage) the last good count is kept.
const GITHUB_REPO = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/;
const FRESH_FOR_MS = 5 * 60 * 1000;

type RepoStats = { stars: number; forks: number };

let cached: { repos: Record<string, RepoStats>; at: number } | null = null;
let refreshing: Promise<Record<string, RepoStats>> | null = null;

async function statsFor(repository: string): Promise<RepoStats | null> {
	const match = GITHUB_REPO.exec(repository);
	if (!match) return null;
	try {
		const res = await fetch(`https://api.github.com/repos/${match[1]}`, {
			headers: {
				Accept: "application/vnd.github+json",
				"User-Agent": "moulin-portfolio",
			},
			cache: "no-store",
		});
		if (!res.ok) return null;
		const repo = (await res.json()) as {
			stargazers_count?: unknown;
			forks_count?: unknown;
		};
		return typeof repo.stargazers_count === "number" &&
			typeof repo.forks_count === "number"
			? { stars: repo.stargazers_count, forks: repo.forks_count }
			: null;
	} catch {
		return null;
	}
}

async function refresh(): Promise<Record<string, RepoStats>> {
	// Start from the last good counts, so a repo GitHub fails on this time
	// keeps its previous numbers.
	const repos: Record<string, RepoStats> = { ...cached?.repos };
	await Promise.all(
		PROJECTS.filter((project) => project.showStars && project.repository).map(
			async (project) => {
				const stats = await statsFor(project.repository as string);
				if (stats !== null) repos[project.slug] = stats;
			},
		),
	);
	cached = { repos, at: Date.now() };
	return repos;
}

export async function GET() {
	await connection();

	let repos = cached?.repos;
	if (!cached || Date.now() - cached.at > FRESH_FOR_MS) {
		// Visitors arriving together share one refresh.
		refreshing ??= refresh().finally(() => {
			refreshing = null;
		});
		repos = await refreshing;
	}

	return Response.json(
		{ repos: repos ?? {} },
		// Live data: no browser or proxy should keep a copy.
		{ headers: { "Cache-Control": "no-store" } },
	);
}
