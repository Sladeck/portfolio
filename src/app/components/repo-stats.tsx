"use client";

import type { ReactNode } from "react";
import { useLocale } from "../hooks/useLocale";
import { formatCount, useRepoStats } from "../hooks/useRepoStats";
import { useTranslations } from "../hooks/useTranslations";
import "./repo-stats.css";

interface RepoStatsProps {
	slug: string;
	enabled: boolean;
	className?: string;
	/** Rendered just before the counts, only once there are some to show
	 *  (a separator dot, say), so nothing dangles while they load. */
	before?: ReactNode;
}

// Below this, a star count reads as a weakness rather than a credential.
const MIN_STARS_SHOWN = 50;

// Live GitHub star and fork counts: "GitHub: 52 stars, 4 forks". Renders
// nothing until it has numbers, nothing if GitHub could not be reached,
// and nothing below MIN_STARS_SHOWN stars. Forks are left out at zero.
export default function RepoStats({ slug, enabled, className, before }: RepoStatsProps) {
	const dict = useTranslations();
	const locale = useLocale();
	const stats = useRepoStats(slug, enabled);

	if (stats === null || stats.stars < MIN_STARS_SHOWN) return null;

	const { githubPrefix, starLabel, starsLabel, forkLabel, forksLabel } = dict.projects;
	// French takes the singular for 0 and 1, English only for 1.
	const singular = (n: number) => n === 1 || (locale === "fr" && n === 0);
	const starWord = singular(stats.stars) ? starLabel : starsLabel;
	const forkWord = singular(stats.forks) ? forkLabel : forksLabel;
	const exact = (n: number) => n.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB");
	const showForks = stats.forks > 0;

	return (
		<>
			{before}
			<span className={className}>
				{/* Sighted visitors get icons and the "1.5k" form, screen
				    readers the exact numbers in words. Each count stays on
				    one line, so a narrow card wraps only between them. */}
				<span aria-hidden="true">
					{githubPrefix}{" "}
					<span className="repo-stats-count">
						<StarIcon />
						{formatCount(stats.stars, locale)} {starWord}
					</span>
					{showForks && (
						<>
							{", "}
							<span className="repo-stats-count">
								<ForkIcon />
								{formatCount(stats.forks, locale)} {forkWord}
							</span>
						</>
					)}
				</span>
				<span className="sr-only">
					{githubPrefix} {exact(stats.stars)} {starWord}
					{showForks && `, ${exact(stats.forks)} ${forkWord}`}
				</span>
			</span>
		</>
	);
}

function StarIcon() {
	return (
		<svg className="repo-stats-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
			<path d="M8 1.5l1.9 4.1 4.6.5-3.4 3.1.9 4.5L8 11.4l-4 2.3.9-4.5-3.4-3.1 4.6-.5z" />
		</svg>
	);
}

function ForkIcon() {
	return (
		<svg
			className="repo-stats-icon"
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			aria-hidden="true"
		>
			<circle cx="4" cy="3" r="1.75" />
			<circle cx="12" cy="3" r="1.75" />
			<circle cx="8" cy="13" r="1.75" />
			<path d="M4 4.75v1.5c0 1.5 1 2.5 2.5 2.5h3c1.5 0 2.5-1 2.5-2.5v-1.5M8 8.75v2.5" />
		</svg>
	);
}
