/*
 * Sabi Cash home page in the Sabi Ride design (from sabiride/src/pages/SabiCash.jsx).
 * Differences from the sabiride version: the dashboard buttons use this app's own login/dashboard flow,
 * the hero has the real Solana wallet button, and the token address comes from web3Config.
 * Left out on purpose (as on sabiride): user/ride counts, TVL, fixed APY/APR figures and "audited" claims.
 */
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import PageHero from './PageHero.jsx';
import TopCar from './TopCar.jsx';
import {
  ArrowIcon, BoltIcon, CarSimpleIcon, ChartIcon, CheckIcon, ShieldIcon, SparkIcon, StarIcon, UsersIcon, WalletIcon,
} from './Icons.jsx';
import { Faq } from './Faq.jsx';
import { animateNumber, useInView, useLoop } from './motion.js';
import LoginModal from '../components/Login/LoginModal';
import { useWeb3 } from '../hooks/useWeb3';
import { SABI_CASH_CONTRACT_ADDRESS, SOLANA_EXPLORER_MINT_URL, SOLSCAN_MINT_URL } from '../config/web3Config';

const SABI_RIDE_URL = 'https://www.sabiride.net';
const DISCORD_URL = 'https://discord.gg/ZvpTZXBC';
const X_URL = 'https://x.com/SabiRide';
const TOKEN_ADDRESS = SABI_CASH_CONTRACT_ADDRESS;

const EARN_STEPS = [
  { title: 'Ride or drive', text: 'Complete a trip on Sabi Ride as a passenger or a driver.' },
  { title: 'Earn $SBC', text: 'Trip rewards land in your wallet, based on the distance you travel.' },
  { title: 'Spend or stake', text: 'Pay for rides at a discount, or stake your tokens in a plan.' },
  { title: 'Have a say', text: 'Use your tokens to vote on how the platform grows.' },
];

const UTILITIES = [
  { icon: CarSimpleIcon, title: 'Ride-to-earn', text: 'Earn $SBC for every completed ride, as a passenger or a driver. The more you ride, the more you earn.' },
  { icon: ChartIcon, title: 'Staking rewards', text: 'Stake your tokens for passive rewards, with flexible plans to suit your strategy.' },
  { icon: UsersIcon, title: 'Referral program', text: 'Invite friends and earn bonus tokens when they complete their first ride or make their first stake.' },
  { icon: WalletIcon, title: 'Instant payments', text: 'Pay for rides with $SBC at discounted rates, with fast, low-cost transactions.' },
  { icon: StarIcon, title: 'Governance', text: 'Take part in decisions about the platform and help shape what Sabi builds next.' },
  { icon: ShieldIcon, title: 'Your keys, your tokens', text: 'Built on Solana and held in your own wallet, so your assets stay under your control.' },
];

const PLANS = [
  { name: 'Free', min: 'No minimum', points: ['Start with any amount', 'Good for getting started', 'Withdraw any time'] },
  { name: 'Standard', min: '100 SBC minimum', points: ['Higher reward rate', 'For regular riders', 'Flexible terms'], featured: true },
  { name: 'Premium', min: '1,000 SBC minimum', points: ['Highest reward rate', 'Auto-compounding', 'For long-term holders'] },
];

const TOKENOMICS = [
  { label: 'Community rewards', pct: 40, color: 'var(--blue)' },
  { label: 'Liquidity', pct: 20, color: 'var(--cyan)' },
  { label: 'Development', pct: 25, color: '#5B8DB8' },
  { label: 'Team and advisors', pct: 15, color: 'var(--green)' },
];

const SOLANA = [
  { icon: BoltIcon, title: 'Fast', text: 'Transactions confirm in under a second.' },
  { icon: WalletIcon, title: 'Low cost', text: 'Fees are a fraction of a cent, so small rewards still make sense.' },
  { icon: SparkIcon, title: 'Energy efficient', text: 'Proof of stake uses far less energy than proof of work.' },
];

const PARTNERS = ['SabiRide', 'Sabi Drivers', 'Millihub', 'Aeko'];

const CASH_FAQ = [
  { q: 'What is Sabi Cash ($SBC)?', a: 'Sabi Cash is the utility token of the Sabi Ride ecosystem, built on the Solana blockchain. It powers a ride-to-earn model where passengers and drivers earn rewards for completed trips, and it can be used for payments, staking and governance.' },
  { q: 'How do I earn $SBC?', a: 'Complete rides as a passenger or driver to earn trip rewards based on distance. You can also earn referral bonuses when people you invite take their first ride or make their first stake, and take part in promotional tasks.' },
  { q: 'What can I do with my tokens?', a: 'Pay for rides at discounted rates in the Sabi Ride app, stake tokens to earn rewards, take part in governance votes, and get access to community drops.' },
  { q: 'How do I connect my wallet?', a: 'Use the Connect wallet button and pick a Solana wallet such as Phantom or Solflare. Approve the connection in your wallet, then open the dashboard to see your balance and options.' },
  { q: 'What staking plans are there?', a: 'There are three plans: Free with no minimum, Standard with a 100 SBC minimum, and Premium with a 1,000 SBC minimum and auto-compounding. Current reward rates are shown in the dashboard and can change.' },
  { q: 'Where can I check the token?', a: `$SBC is on Solana at ${TOKEN_ADDRESS}. You can look it up on Solana Explorer or Solscan.` },
];

/* The wallet adapter renders its own button; style it like the page's outline button. */
const walletLineStyle = {
  background: 'transparent',
  border: '1.5px solid rgba(255,255,255,.55)',
  borderRadius: '999px',
  height: '52px',
  padding: '0 26px',
  fontFamily: 'Lato, system-ui, sans-serif',
  fontWeight: 900,
  fontSize: '15.5px',
};

/* ---------- visuals ---------- */

function TokenHero() {
  return (
    <div className="hm hm-token" aria-hidden="true">
      <div className="token-glow" />
      <div className="token-orbit"><span /><span /><span /></div>
      <div className="token-coin">
        <div className="token-face"><b>$</b><small>SBC</small></div>
      </div>
      <div className="hm-chip token-chip-a"><CarSimpleIcon /> Ride rewards</div>
      <div className="hm-chip token-chip-b"><ChartIcon /> Staking</div>
      <div className="hm-chip token-chip-c"><StarIcon /> Governance</div>
    </div>
  );
}

const TRIPS = [
  { route: 'Wuse 2 to Jabi', reward: 12.5 },
  { route: 'Garki to Maitama', reward: 8.4 },
  { route: 'Gwarinpa to Central Area', reward: 15.2 },
];

function EarnDemo() {
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.35 });
  const [trip, setTrip] = useState(0);
  const [earned, setEarned] = useState(0);
  const [balance, setBalance] = useState(120);
  const [pop, setPop] = useState(false);

  useLoop(visible, async (wait, signal) => {
    let bal = 120;
    setBalance(bal);
    for (let i = 0; i < TRIPS.length; i++) {
      setTrip(i); setEarned(0); setPop(false);
      await wait(1400);
      setPop(true);
      await animateNumber(0, TRIPS[i].reward, 900, setEarned, signal);
      const from = bal; bal += TRIPS[i].reward;
      await animateNumber(from, bal, 700, setBalance, signal);
      await wait(1300);
    }
  });

  const t = TRIPS[trip];
  return (
    <div className="earn-demo" ref={ref} aria-hidden="true">
      <span className="ev-badge">Illustration</span>
      <div className="earn-road">
        <TopCar className="earn-car" color="var(--blue)" lights />
        <span className={`earn-coin${pop ? ' pop' : ''}`}>$</span>
      </div>
      <div className="earn-card">
        <small>Trip completed</small>
        <b className="earn-route">{t.route}</b>
        <div className="earn-reward">+{earned.toFixed(1)} <span>SBC</span></div>
        <div className="earn-balance"><span>Wallet balance</span><b>{balance.toFixed(1)} SBC</b></div>
      </div>
    </div>
  );
}

const C = 2 * Math.PI * 60;

function TokenDonut() {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.4, once: true });
  let offset = 0;
  return (
    <div className="donut" ref={ref}>
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="60" className="donut-track" />
        {TOKENOMICS.map((s) => {
          const len = (s.pct / 100) * C;
          const el = (
            <circle
              key={s.label} cx="80" cy="80" r="60" className="donut-seg"
              stroke={s.color}
              strokeDasharray={seen ? `${len - 3} ${C}` : `0 ${C}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="donut-center"><b>$SBC</b><small>distribution</small></div>
    </div>
  );
}

function CopyAddress() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TOKEN_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label="Copy token address">
      {copied ? <><CheckIcon /> Copied</> : 'Copy'}
    </button>
  );
}

function Status({ tone, children }) {
  return <span className={`status status-${tone}`}>{children}</span>;
}

/* ---------- page ---------- */

export default function SabiCashHome() {
  const [openLoginModal, setOpenLoginModal] = useState(false);
  const { isLoggedIn } = useWeb3();
  const navigate = useNavigate();

  /** Same behaviour as the menu's Dashboard button: log in first if needed. */
  const openDashboard = () => {
    if (isLoggedIn) navigate('/dashboard');
    else setOpenLoginModal(true);
  };

  return (
    <>
      <LoginModal openLoginModal={openLoginModal} setOpenLoginModal={setOpenLoginModal} />

      <PageHero
        tone="night"
        kicker="Sabi Cash · $SBC on Solana"
        title={<>Ride. Earn.<br />Repeat.</>}
        lede="Sabi Cash ($SBC) is the utility token of the Sabi Ride ecosystem. Earn rewards for every ride, pay for trips at a discount, stake your tokens and help shape the platform."
        media={<TokenHero />}
      >
        <div className="hero-actions static">
          <button type="button" onClick={openDashboard} className="btn btn-light">Open dashboard <ArrowIcon /></button>
          <WalletMultiButton style={walletLineStyle} />
        </div>
        <div className="token-tags">
          <span><i className="live-dot" />Live on Solana</span>
          <span>Instant rewards</span>
          <span>Self-custody</span>
        </div>
      </PageHero>

      <section className="token-bar">
        <div className="wrap">
          <div className="token-bar-in">
            <div className="tb-item"><small>Token</small><b>Sabi Cash ($SBC)</b></div>
            <div className="tb-item"><small>Network</small><b>Solana</b></div>
            <div className="tb-item tb-address">
              <small>Token address</small>
              <div><code>{TOKEN_ADDRESS}</code><CopyAddress /></div>
            </div>
            <div className="tb-links">
              <a href={SOLANA_EXPLORER_MINT_URL} target="_blank" rel="noopener noreferrer" className="text-link">Solana Explorer <ArrowIcon /></a>
              <a href={SOLSCAN_MINT_URL} target="_blank" rel="noopener noreferrer" className="text-link">Solscan <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="earn">
        <div className="wrap ev-grid">
          <div>
            <span className="kicker">Ride-to-earn</span>
            <h2 className="h2">Every trip pays you back.</h2>
            <p className="lede lede-gap">Sabi Cash links the ride you take to a reward you keep. Passengers and drivers both earn $SBC when a trip is completed.</p>
            <ol className="earn-steps">
              {EARN_STEPS.map((s, i) => (
                <li key={s.title}><span className="earn-n">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>
              ))}
            </ol>
          </div>
          <EarnDemo />
        </div>
      </section>

      <section className="section section-night" id="features">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <span className="kicker kicker-cyan">Why Sabi Cash</span>
              <h2 className="h2">One token, many uses.</h2>
            </div>
            <p className="lede ai-lede">Built to bridge everyday transport with decentralised finance, so the value you create on the road stays with you.</p>
          </div>
          <div className="ai-cards">
            {UTILITIES.map(({ icon: Icon, title, text }) => (
              <article className="ai-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="staking">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <span className="kicker">Staking</span>
              <h2 className="h2">Put your tokens to work.</h2>
            </div>
            <p className="lede">Pick the plan that fits how you hold $SBC. Current reward rates are shown in the dashboard and can change over time.</p>
          </div>
          <div className="plan-grid">
            {PLANS.map((p) => (
              <article key={p.name} className={`plan-card${p.featured ? ' featured' : ''}`}>
                {p.featured && <span className="plan-flag">Most popular</span>}
                <h3>{p.name}</h3>
                <b className="plan-min">{p.min}</b>
                <ul className="audience-list">{p.points.map((pt) => <li key={pt}><span className="tick"><CheckIcon /></span>{pt}</li>)}</ul>
                <button type="button" onClick={openDashboard} className={`btn ${p.featured ? 'btn-blue' : 'btn-outline'}`}>Stake in the dashboard</button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper" id="tokenomics">
        <div className="wrap tokenomics">
          <TokenDonut />
          <div>
            <span className="kicker">Tokenomics</span>
            <h2 className="h2">Built for the long run.</h2>
            <p className="lede lede-gap">A token distribution designed for long-term sustainability and community growth, with the largest share going back to the people who ride and drive.</p>
            <ul className="tk-legend">
              {TOKENOMICS.map((s) => (
                <li key={s.label}><i style={{ background: s.color }} /><span>{s.label}</span><b>{s.pct}%</b></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap split">
          <div>
            <span className="kicker">Powered by Solana</span>
            <h2 className="h2">Fast, cheap and built to scale.</h2>
            <p className="lede lede-gap">Ride rewards only work if moving small amounts is quick and nearly free. That's why $SBC runs on Solana.</p>
          </div>
          <div className="sol-list">
            {SOLANA.map(({ icon: Icon, title, text }) => (
              <div key={title}><span className="icon-chip"><Icon /></span><div><h3>{title}</h3><p>{text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper" id="ecosystem">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Part of the Sabi ecosystem</span>
            <h2 className="h2">Ride, pay and invest in one place.</h2>
          </div>
          <div className="prod-grid">
            <a href={`${SABI_RIDE_URL}/services`} target="_blank" rel="noopener noreferrer" className="prod-card">
              <div className="svc-top"><span className="icon-chip"><CarSimpleIcon /></span><Status tone="live">Live</Status></div>
              <h3>Sabi Ride</h3><p>Where you earn $SBC: rides, ride sharing, group rides and dispatch.</p>
              <span className="text-link">Explore services <ArrowIcon /></span>
            </a>
            <div className="prod-card prod-live">
              <div className="svc-top"><span className="icon-chip"><WalletIcon /></span><Status tone="live">Token live</Status></div>
              <h3>Sabi Cash</h3><p>The token and wallet layer for payments, rewards and settlements across the ecosystem.</p>
              <button type="button" onClick={openDashboard} className="text-link">Open dashboard <ArrowIcon /></button>
            </div>
            <a href={`${SABI_RIDE_URL}/products#invest`} target="_blank" rel="noopener noreferrer" className="prod-card">
              <div className="svc-top"><span className="icon-chip"><ChartIcon /></span><Status tone="soon">Coming soon</Status></div>
              <h3>Sabi Invest</h3><p>Invest in mobility assets like EVs and charging stations, launching as part of Sabi Cash.</p>
              <span className="text-link">Learn more <ArrowIcon /></span>
            </a>
          </div>
          <div className="partners">
            <small>Partners</small>
            {PARTNERS.map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </section>

      <Faq items={CASH_FAQ} title={<>Sabi Cash<br />questions.</>} id="faq" white />

      <section className="section section-night risk">
        <div className="wrap">
          <div className="risk-box">
            <ShieldIcon />
            <div>
              <h3>Know the risks</h3>
              <p>Digital tokens can go up and down in value, and you could lose some or all of what you put in. Rewards, reward rates and features can change. Nothing on this page is financial advice or an offer to invest. Only use money you can afford to lose, and check the rules that apply where you live.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Start earning on every ride.</h2>
            <p>Connect your wallet and open the dashboard, or join the community to learn more.</p>
          </div>
          <div className="band-actions">
            <button type="button" onClick={openDashboard} className="btn btn-light">Open dashboard <ArrowIcon /></button>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Join the community</a>
            <a href={X_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Follow on X</a>
          </div>
        </div>
      </section>
    </>
  );
}
