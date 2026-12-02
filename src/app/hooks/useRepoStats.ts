"use client";

import { useEffect, useState } from "react";
import type { Locale } from "../i18n/locale";

export type RepoStats = { stars: number; forks: number };

/** The project's GitHub star and fork counts, or null until (or unless)
 *  they load. Fetched each time the card or page mounts, so every visit
 *  is fresh. */
export function useRepoStats(slug: string, enabled: boolean): RepoStats | null {
	// Keyed by slug, so counts can never be shown against another project.
	const [loaded, setLoaded] = useState<{ slug: string; stats: RepoStats } | null>(null);

	useEffect(() => {
		if (!enabled) return;
		const controller = new AbortController();
		fetch("/api/github-stars", { signal: controller.signal, cache: "no-store" })
			.then((res) => (res.ok ? res.json() : null))
			.then((data: { repos?: Record<string, Partial<RepoStats>> } | null) => {
				const stats = data?.repos?.[slug];
				if (typeof stats?.stars === "number" && typeof stats.forks === "number")
					setLoaded({ slug, stats: { stars: stats.stars, forks: stats.forks } });
			})
			.catch(() => {});
		return () => controller.abort();
	}, [slug, enabled]);

	return enabled && loaded?.slug === slug ? loaded.stats : null;
}

/** 999, 1k, 1.5k, 10k, 12k, 1.2M. Rounded down, so it never overstates. */
export function formatCount(count: number, locale: Locale): string {
	const decimal = locale === "fr" ? "," : ".";
	const scale = (value: number, suffix: string) => {
		// One decimal below 10 (1.5k), none from 10 up (12k).
		const shown =
			value < 10 ? Math.floor(value * 10) / 10 : Math.floor(value);
		return `${String(shown).replace(".", decimal)}${suffix}`;
	};
	if (count >= 1_000_000) return scale(count / 1_000_000, "M");
	if (count >= 1_000) return scale(count / 1_000, "k");
	return String(count);
}
