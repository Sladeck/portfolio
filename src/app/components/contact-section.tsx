"use client";

import "./contact-section.css";
import {
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type SubmitEvent,
} from "react";
import { useTranslations } from "../hooks/useTranslations";

// hello@gmmoulin.com, base64-encoded so the bundle never holds the address
// as a string a scraper can grep for. Not ["hello", "gmmoulin.com"].join(),
// which the minifier folds straight back into the literal: it can't
// evaluate atob() at build time.
const CONTACT_EMAIL = atob("aGVsbG9AZ21tb3VsaW4uY29t");
// What the server-rendered HTML shows instead. It has no "@" and no
// mailto:, so scrapers reading the raw HTML get nothing usable, and
// Cloudflare's Email Obfuscation (whose decoder script the CSP in
// src/proxy.ts would block) finds nothing to rewrite.
const CONTACT_EMAIL_FALLBACK = "hello [at] gmmoulin.com";

// The address only exists once the page is running in a browser: the
// server snapshot is null, so hydration matches the fallback, then React
// swaps in the real link. Nothing to subscribe to, it never changes.
const subscribeNever = () => () => {};
function useClientEmail(): string | null {
	return useSyncExternalStore(
		subscribeNever,
		() => CONTACT_EMAIL,
		() => null,
	);
}

// Honeypot. Named after a field bots want to fill, positioned off-screen
// rather than display:none (which the better scrapers skip), and hidden
// from assistive tech and the tab order so no real visitor can reach it.
const HONEYPOT_FIELD = "website";

type Status = "idle" | "sending" | "sent" | "error" | "limited";

// Contact page: form (POSTs to /api/contact, which sends via Resend) plus
// direct email/GitHub/LinkedIn links.
export default function ContactSection() {
	const dict = useTranslations();
	const [status, setStatus] = useState<Status>("idle");
	const email = useClientEmail();

	// Set on mount, not during render, so it's always the visitor's own
	// clock and never a server timestamp carried through hydration.
	const mountedAt = useRef(0);
	useEffect(() => {
		mountedAt.current = Date.now();
	}, []);

	const statusMessages: Record<Status, string> = {
		idle: "",
		sending: dict.contact.statusSending,
		sent: dict.contact.statusSent,
		error: dict.contact.statusError,
		// The address lives in one place; the dictionary supplies the
		// sentence it gets appended to.
		limited: `${dict.contact.statusLimited} ${CONTACT_EMAIL}`,
	};

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);

		setStatus("sending");

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					from: data.get("from"),
					replyTo: data.get("replyTo"),
					body: data.get("body"),
					[HONEYPOT_FIELD]: data.get(HONEYPOT_FIELD),
					// How long the form was on screen. Omitted rather than
					// sent as 0 if the mount effect somehow hasn't run, so a
					// missing value can never read as "submitted instantly".
					elapsedMs: mountedAt.current
						? Date.now() - mountedAt.current
						: undefined,
				}),
			});

			// Rate-limited: not a failure the visitor can fix by retrying,
			// so point them at the address that still works instead of
			// showing the generic "try again" error.
			if (res.status === 429) {
				setStatus("limited");
				return;
			}

			if (!res.ok) throw new Error("send failed");

			setStatus("sent");
			form.reset();
		} catch {
			setStatus("error");
		}
	}

	return (
		<section className="contact-section">
			<h1 className="contact-heading">{dict.contact.heading}</h1>

			<p className="contact-intro">{dict.contact.intro}</p>

			<div className="contact-grid">
				<form className="contact-form" onSubmit={handleSubmit}>
					{/* Not display:none on purpose, see HONEYPOT_FIELD. */}
					<div className="contact-honeypot" aria-hidden="true">
						<input
							type="text"
							name={HONEYPOT_FIELD}
							tabIndex={-1}
							autoComplete="off"
						/>
					</div>

					<label className="contact-field">
						<span className="contact-label">
							<span className="contact-flag">{dict.contact.fromLabel}</span>{" "}
							<span className="contact-hint">{dict.contact.fromHint}</span>
						</span>
						<div className="contact-input-row">
							<span className="contact-prompt" aria-hidden="true">$</span>
							<input
								type="text"
								name="from"
								placeholder={dict.contact.fromPlaceholder}
								required
							/>
						</div>
					</label>

					<label className="contact-field">
						<span className="contact-label">
							<span className="contact-flag">{dict.contact.replyToLabel}</span>{" "}
							<span className="contact-hint">{dict.contact.replyToHint}</span>
						</span>
						<div className="contact-input-row">
							<span className="contact-prompt" aria-hidden="true">$</span>
							<input
								type="email"
								name="replyTo"
								placeholder={dict.contact.replyToPlaceholder}
								required
							/>
						</div>
					</label>

					<label className="contact-field">
						<span className="contact-label">
							<span className="contact-flag">{dict.contact.bodyLabel}</span>{" "}
							<span className="contact-hint">{dict.contact.bodyHint}</span>
						</span>
						<div className="contact-input-row contact-input-row--area">
							<span className="contact-prompt" aria-hidden="true">$</span>
							<textarea
								name="body"
								rows={9}
								placeholder={dict.contact.bodyPlaceholder}
								required
							/>
						</div>
					</label>

					<div className="contact-submit-row">
						<button
							type="submit"
							className="contact-submit"
							disabled={status === "sending"}
						>
							{dict.contact.submit}
						</button>
						<span
							className={`contact-status contact-status--${status}`}
							role="status"
							aria-live="polite"
						>
							{statusMessages[status]}
						</span>
					</div>
				</form>

				<div className="contact-side">
					<div className="contact-card">
						<span className="contact-card-label">{dict.contact.directLabel}</span>
						{email ? (
							<a href={`mailto:${email}`} className="contact-card-link">
								{email}
							</a>
						) : (
							<span className="contact-card-link">{CONTACT_EMAIL_FALLBACK}</span>
						)}
					</div>

					<div className="contact-card">
						<span className="contact-card-label">{dict.contact.channelsLabel}</span>
						<a
							href="https://github.com/Sladeck?tab=repositories"
							target="_blank"
							rel="noopener noreferrer"
							className="contact-card-link"
						>
							github.com/Sladeck
						</a>
						<a
							href="https://linkedin.com/in/gmmoulin"
							target="_blank"
							rel="noopener noreferrer"
							className="contact-card-link"
						>
							linkedin.com/in/gmmoulin
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
