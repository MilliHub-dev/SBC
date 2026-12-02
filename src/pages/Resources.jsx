import React from "react";
import PageHero from "../sabiride/PageHero.jsx";
import { ArrowIcon, CheckIcon } from "../sabiride/Icons.jsx";
import Footer from "../components/Footer/Footer";
import "../sabiride/sr.css";
import "../sabiride/sr-extra.css";

/* Same content as before, in the Sabi Ride design. */
const DOC_LINKS = ["Getting Started", "API Reference", "Integration Guide"];

const TOKEN_FACTS = [
	{ label: "Ticker", value: "SBC" },
	{ label: "Supply", value: "500,000,000,000" },
	{ label: "Decimals", value: "6" },
];

const DISTRIBUTION = [
	{ title: "Community Rewards", text: "Ongoing mining and task rewards" },
	{ title: "Ecosystem Growth", text: "Partnerships and integrations" },
	{ title: "Treasury", text: "Liquidity and reserves" },
	{ title: "Team & Operations", text: "Vested allocation" },
];

const ROADMAP = [
	{ title: "Token Distribution Start", text: "Commences January next year", status: "Scheduled", tone: "live" },
	{ title: "Wallet Integrations", text: "Broader wallet support and listings", status: "Planned", tone: "soon" },
	{ title: "DEX Listings", text: "Liquidity initiatives and routing", status: "Planned", tone: "soon" },
];

const TOC = [
	{ id: "documentation", label: "Documentation" },
	{ id: "whitepaper", label: "Whitepaper" },
	{ id: "tokenomics", label: "Tokenomics" },
	{ id: "roadmap", label: "Roadmap" },
];

const Resources = () => {
	return (
		<>
			<div className="sr">
				<PageHero
					compact
					tone="night"
					kicker="Resources"
					title="Everything about $SBC."
					lede="Documentation, whitepaper, tokenomics and roadmap in one place."
				/>

				<section className="section">
					<div className="wrap legal">
						<nav className="legal-toc" aria-label="On this page">
							<b>On this page</b>
							{TOC.map((t) => (
								<a key={t.id} href={`#${t.id}`}>{t.label}</a>
							))}
						</nav>

						<div className="res-body">
							<section id="documentation" className="res-block">
								<h2 className="h2 h2-sm">Documentation</h2>
								<p className="lede">
									Learn how Sabi Cash works, wallet setup, conversions, mining, and admin features. This guide helps
									developers and users interact safely on Solana.
								</p>
								<div className="res-links">
									{DOC_LINKS.map((l) => (
										<a key={l} href="#" className="btn btn-outline">{l} <ArrowIcon /></a>
									))}
								</div>
							</section>

							<section id="whitepaper" className="res-block">
								<h2 className="h2 h2-sm">Whitepaper</h2>
								<p className="lede">
									The Sabi Cash whitepaper outlines the mobility rewards vision, protocol design, token utility, and governance
									approach.
								</p>
								<article className="more-card res-paper">
									<img src="/sabi-cash-wordmark.png" alt="Sabi Cash" className="res-logo" />
									<div>
										<h3>Sabi Cash Whitepaper</h3>
										<p>PDF available on request; web version coming soon.</p>
									</div>
									<div className="res-links">
										<button type="button" className="btn btn-blue">View Summary</button>
										<button type="button" className="btn btn-outline" disabled>Download (Soon)</button>
									</div>
								</article>
							</section>

							<section id="tokenomics" className="res-block">
								<h2 className="h2 h2-sm">Tokenomics</h2>
								<p className="lede">Token supply, decimals, and distribution plan for Sabi Cash on Solana.</p>
								<div className="res-facts">
									{TOKEN_FACTS.map((f) => (
										<div key={f.label}><small>{f.label}</small><b>{f.value}</b></div>
									))}
								</div>
								<p className="res-note">Distribution (illustrative):</p>
								<div className="value-grid res-grid-2">
									{DISTRIBUTION.map((d) => (
										<article className="value-card" key={d.title}>
											<span className="icon-chip"><CheckIcon /></span>
											<h3>{d.title}</h3>
											<p>{d.text}</p>
										</article>
									))}
								</div>
							</section>

							<section id="roadmap" className="res-block">
								<h2 className="h2 h2-sm">Roadmap</h2>
								<p className="lede">Key milestones and token distribution timeline.</p>
								<ul className="req-list">
									{ROADMAP.map((r) => (
										<li key={r.title} className="res-milestone">
											<div><b>{r.title}</b><small>{r.text}</small></div>
											<span className={`status status-${r.tone}`}>{r.status}</span>
										</li>
									))}
								</ul>
							</section>
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</>
	);
};

export default Resources;
