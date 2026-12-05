import type { Metadata } from "next";
import { headers } from "next/headers";
import { JetBrains_Mono, Cinzel } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { asLocale, LOCALE_HEADER } from "./i18n/locale";
import { SITE_URL } from "./i18n/routes";
import { NONCE_HEADER } from "./nonce";
import { CF_ANALYTICS_TOKEN } from "./analytics";

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
	weight: ["400", "700"],
});

const cinzel = Cinzel({
	variable: "--font-cinzel",
	subsets: ["latin"],
	weight: ["700", "900"],
});

// Fallback only: each route's generateMetadata (en and fr trees) overrides
// this with the localized title/description.
const TITLE = "Moulin Guillaume · Freelance Full-Stack Engineer";
const DESCRIPTION =
	"Freelance full-stack engineer based in France: I build, secure and take over web products. Django, React and Next.js, eight years shipping end to end.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: TITLE,
	description: DESCRIPTION,
	icons: { icon: "/favicon.svg" },
	openGraph: {
		title: TITLE,
		description: DESCRIPTION,
		type: "website",
		images: [{ url: "/og-image.png", width: 1200, height: 630 }],
	},
	twitter: {
		card: "summary_large_image",
		title: TITLE,
		description: DESCRIPTION,
		images: ["/og-image.png"],
	},
};

// One layout above both the / and /fr trees, so it has no params to read
// the locale from: the proxy puts it on the request instead. Set here
// rather than only patched client-side, so the served HTML is already
// correct for crawlers and assistive tech. HomeClient still corrects it
// after a client-side language switch, which never re-renders this.
export default async function RootLayout({ children }: LayoutProps<"/">) {
	const requestHeaders = await headers();
	const locale = asLocale(requestHeaders.get(LOCALE_HEADER));
	const nonce = requestHeaders.get(NONCE_HEADER) ?? undefined;

	return (
		<html
			lang={locale}
			className={`${jetbrainsMono.variable} ${cinzel.variable}`}
		>
			<body>
				{children}
				{/* Production only, so local dev never shows up in the
				    stats. Needs the nonce: the CSP's strict-dynamic blocks
				    any script without one, which is also why Cloudflare's
				    automatic injection cannot be used here. */}
				{CF_ANALYTICS_TOKEN && process.env.NODE_ENV === "production" && (
					<Script
						src="https://static.cloudflareinsights.com/beacon.min.js"
						// As in the snippet Cloudflare's dashboard hands out.
						type="module"
						data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })}
						strategy="afterInteractive"
						nonce={nonce}
					/>
				)}
			</body>
		</html>
	);
}
