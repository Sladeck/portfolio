import { connection } from "next/server";
import { PROJECTS } from "../../i18n/projects";

// Star and fork counts for the projects that show them, keyed by slug. Visitors
// call this each time they open the page, and the answer is computed at
// that moment rather than prerendered.
//
// GitHub is still asked at most once every five minutes: without a token
// it allows 60 calls an hour per server, and the changelog route spends
// up to ~41 of those on its hourly refresh. One call lists every public
// repository of the account, so another project showing its stars costs
// nothing more. The cache lives in this server process. When the five
// minutes are up the next visitor waits for the fresh number instead of
// being served the old one, and if GitHub fails (rate limit, outage) the
// last good count is kept.
const REPOS_URL = "https://api.github.com/users/Sladeck/repos?per_page=100";
const FRESH_FOR_MS = 5 * 60 * 1000;

type RepoStats = { stars: number; forks: number };

let cached: { repos: Record<string, RepoStats>; at: number } | null = null;
let refreshing: Promise<Record<string, RepoStats>> | null = null;

/** Counts for every repository of the account, keyed by lowercase URL.
 *  Empty if GitHub could not answer. */
async function fetchStats(): Promise<Map<string, RepoStats>> {
	const stats = new Map<string, RepoStats>();
	try {
		const res = await fetch(REPOS_URL, {
			headers: {
				Accept: "application/vnd.github+json",
				"User-Agent": "moulin-portfolio",
			},
			cache: "no-store",
		});
		if (!res.ok) return stats;
		const repos = (await res.json()) as {
			html_url?: unknown;
			stargazers_count?: unknown;
			forks_count?: unknown;
		}[];
		for (const repo of repos) {
			if (
				typeof repo.html_url === "string" &&
				typeof repo.stargazers_count === "number" &&
				typeof repo.forks_count === "number"
			) {
				stats.set(repo.html_url.toLowerCase(), {
					stars: repo.stargazers_count,
					forks: repo.forks_count,
				});
			}
		}
	} catch {
		// Network failure or an unexpected answer: keep what was read.
	}
	return stats;
}

async function refresh(): Promise<Record<string, RepoStats>> {
	// Start from the last good counts, so a repo GitHub fails on this time
	// keeps its previous numbers.
	const repos: Record<string, RepoStats> = { ...cached?.repos };
	const stats = await fetchStats();
	for (const project of PROJECTS) {
		if (!project.showStars || !project.repository) continue;
		const found = stats.get(project.repository.toLowerCase());
		if (found) repos[project.slug] = found;
	}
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
