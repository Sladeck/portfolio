import { getProject } from "../i18n/projects";

interface ProjectLogoProps {
	slug: string;
	/** Empty where the name is already written next to it. */
	alt: string;
	/** Multiplies the size set in projects.ts, which is the card's. */
	scale?: number;
}

export default function ProjectLogo({ slug, alt, scale = 1 }: ProjectLogoProps) {
	const logo = getProject(slug)?.logo;

	if (!logo) {
		return null;
	}

	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={logo.src}
			width={Math.round(logo.width * scale)}
			height={Math.round(logo.height * scale)}
			alt={alt}
		/>
	);
}
