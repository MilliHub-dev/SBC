import React from "react";
import PageHero from "../sabiride/PageHero.jsx";
import Footer from "../components/Footer/Footer";
import "../sabiride/sr.css";
import "../sabiride/sr-extra.css";

/* Same policy text as before, in the Sabi Ride legal-page layout. */
const SECTIONS = [
	{
		id: "privacy",
		h: "Privacy Policy",
		p: [
			"We respect your privacy. Data collected is used to provide and improve services, secure accounts, and comply with regulations. We do not sell personal data. You may request deletion or correction of your information.",
		],
		note: "Key points: account data, analytics, third-party integrations (wallets), security measures, user rights, and contact information.",
	},
	{
		id: "terms",
		h: "Terms of Service",
		p: [
			"By using Sabi Cash, you agree to act lawfully, respect intellectual property, and accept risks associated with blockchain. We provide services “as is,” with no guarantee of uninterrupted availability. Misuse may result in suspension.",
		],
		note: "Includes: eligibility, acceptable use, limitations of liability, dispute resolution, and modifications to terms.",
	},
	{
		id: "cookies",
		h: "Cookie Policy",
		p: [
			"Cookies help personalize your experience and analyze traffic. You can manage preferences via your browser. Essential cookies are required for login and security.",
		],
		note: "Types: essential, analytics, and performance. Opt-out options are available.",
	},
];

const Legal = () => {
	return (
		<>
			<div className="sr">
				<PageHero
					compact
					tone="night"
					kicker="Legal"
					title="Legal"
					lede="Policies and terms governing the Sabi Cash platform."
				/>
				<section className="section">
					<div className="wrap legal">
						<nav className="legal-toc" aria-label="On this page">
							<b>On this page</b>
							{SECTIONS.map((s) => (
								<a key={s.id} href={`#${s.id}`}>{s.h}</a>
							))}
						</nav>
						<div className="prose">
							{SECTIONS.map((s) => (
								<section key={s.id} id={s.id}>
									<h2>{s.h}</h2>
									{s.p.map((t) => <p key={t}>{t}</p>)}
									<p className="legal-note">{s.note}</p>
								</section>
							))}
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</>
	);
};

export default Legal;
