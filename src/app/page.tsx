'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Bitcoin, Bot, CalendarDays, Check,
  Crown, Flame, Globe2, Handshake, Menu, Mic, Radio, Send,
  Trophy, Users, X, Zap, BarChart3, MapPin, Youtube, Rocket, ChevronRight
} from 'lucide-react';

const services = [
  { icon: Rocket, title: 'Organic Marketing & Shilling', body: 'Create hype with memes, simplify crypto, and run contests.' },
  { icon: Users, title: 'Team Raiding & Upvoting', body: 'Push rankings and grow communities together.' },
  { icon: Mic, title: 'Space Hosting (KOL / Ambassador)', body: 'Host & join X Spaces for maximum visibility.' },
  { icon: Handshake, title: 'Community Management & Moderation', body: 'Build, moderate and grow active communities.' },
  { icon: Bot, title: 'Bot Setup & Buybot Voting', body: 'Run buybot campaigns and trend tokens.' },
];

const projects = [
  { ticker: '$FRED', name: 'The Kitty CTO', role: 'Moderator', metric: '$105,497 MC', detail: '6.0 SOL recorded buy', image: '/images/fred.webp', color: 'green' },
  { ticker: '$FIRA', name: 'The Fire Movement', role: 'Shiller / Promoter', metric: '92% Bonding', detail: '$40,678 MC alert', image: '/images/fira.webp', color: 'red' },
  { ticker: '$HODL', name: 'HODL the Movement', role: 'Featured token', metric: 'HODL', detail: 'Gold community artwork', image: '/images/hodl.webp', color: 'gold' },
  { ticker: '$BALLING', name: 'Balling Together', role: 'Shiller', metric: '$10K MC', detail: 'Basketball campaign', image: '/images/balling.webp', color: 'purple' },
];

const highlights = [
  { icon: '₿', title: 'Purple Bitcoin', text: '#1 on CoinRanker (286 votes)', date: 'Jan 2025', color: 'purple' },
  { icon: '↗', title: '$TENEX Buybot Alert', text: '$10 / 0.1 SOL — $40.6K MC', date: 'Dec 2025', color: 'green' },
  { icon: '🤝', title: 'NinjaRPS.com', text: '2-Week Trial Approved!', date: 'Dec 2025', color: 'gold' },
];

const allProjects = [
  ['Purple Bitcoin', 'Community voter → Raider & Upvoter', '#1 CoinRanker · 286 votes · $14M MC ATH'],
  ['$HOG', 'Community Manager & Shiller', 'Community grew from 0 to 120 members'],
  ['$NBNN', 'Shiller & Raider', 'Community grew from 2 to 93 real members'],
  ['$SUNABOZU', 'Lead Raider & Shiller', 'Promoted around $12K MC'],
  ['Mansion War Room', 'Vanguard', 'Community with a 100K MC coin'],
  ['AGAMA COIN', 'Marketer & Space Host', 'Token marketing and X Space hosting'],
  ['Sol Surfer Coin', 'KOL', 'Project visibility and promotion'],
  ['Bullix', 'Shiller', 'Promoted around $5K MC'],
  ['$CHILLPILL', 'Community Builder', 'Community building and Space with the dev'],
  ['Snake AI', 'Shiller', 'Shilling and raid campaign'],
];

function SectionLabel({ children }: { children: React.ReactNode }) { return <span className="section-label">{children}</span>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();
  const reveal = { hidden: { opacity: 0, y: reduceMotion ? 0 : 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
  const nav = [['Home', '#home'], ['Services', '#services'], ['Projects', '#projects'], ['Stats', '#stats'], ['About', '#about'], ['Contact', '#contact']];

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Donny Crypt home">
          <span className="brand-avatar"><Image src="/images/donny-avatar.webp" alt="Donny character avatar" fill sizes="56px" /></span>
          <span className="brand-name">DONNY <b>CRYPT</b></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href], i) => <a className={i === 0 ? 'active' : ''} key={label} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="https://t.me/donnycryptx" target="_blank" rel="noreferrer"><Send size={14} /> Join Channel <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15}/></a>)}<a className="mobile-join" href="https://t.me/donnycryptx" target="_blank" rel="noreferrer">Join Channel <Send size={15}/></a></nav>}

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <SectionLabel>The Crypto Sage</SectionLabel>
          <div className="hero-title-wrap"><h1><span>DONNY</span> <em>CRYPT</em></h1><Crown className="hero-crown" /></div>
          <p className="hero-description">The crypto sage who preaches the gospel<br className="desktop-break"/> of <strong>engagement</strong> and <strong>networking</strong> in the <strong>Web3</strong> world.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="https://t.me/donnycryptx" target="_blank" rel="noreferrer"><Send size={17} fill="currentColor"/> Join Channel</a>
            <a className="btn btn-outline" href="https://x.com/Crypto_Rexa" target="_blank" rel="noreferrer"><X size={17}/> Follow on X</a>
            <a className="btn btn-outline" href="#projects">Explore Projects <ArrowRight size={16}/></a>
          </div>
          <div className="hero-tags"><span><MapPin/> South Africa</span><span><CalendarDays/> 1+ Year in Web3</span><span><Flame/> 251+ Subscribers</span></div>
        </div>
        <div className="hero-art" aria-label="Donny Crypt character artwork">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-btc btc-one"><Bitcoin/></div><div className="hero-btc btc-two"><Bitcoin/></div>
          <Image src="/images/donny-avatar.webp" alt="Donny wearing green and orange cap and sunglasses" fill priority sizes="(max-width: 760px) 85vw, 48vw" className="hero-character" />
        </div>
        <div className="hero-lightning" />
      </section>

      <section className="services section-wrap" id="services">
        <div className="services-intro"><SectionLabel>My Services</SectionLabel><h2>What I <em>Offer</em></h2><p>Driven by engagement.<br/>Built for growth.</p><span className="mini-line"/></div>
        <div className="service-grid">{services.map((service, i) => { const Icon = service.icon; return <motion.article className="service-card" key={service.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.05 }}><Icon className="service-icon"/><h3>{service.title}</h3><p>{service.body}</p><span className="round-arrow"><ArrowRight size={15}/></span></motion.article>; })}</div>
      </section>

      <section className="projects section-wrap" id="projects">
        <div className="projects-heading"><div className="projects-title"><Crown/><div><h2>Proven <em>Results</em></h2><p>REAL PROJECTS. REAL IMPACT.</p></div></div><button className="btn btn-outline view-all" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show Featured' : 'View All Projects'} <ArrowRight size={16}/></button></div>
        <div className="project-grid">{projects.map((project, i) => <motion.article className={`project-card ${project.color}`} key={project.ticker} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} transition={{ delay: i * 0.07 }}><div className="project-top"><Crown/><h3>{project.ticker}</h3></div><div className="project-image"><Image src={project.image} alt={`${project.ticker} project artwork`} fill sizes="(max-width: 640px) 45vw, 23vw"/></div><h4>{project.name}</h4><div className="project-metric"><BarChart3/><strong>{project.metric}</strong></div><p>{project.detail}</p><span className="project-role">♟ {project.role}</span></motion.article>)}</div>
        {showAll && <div className="all-projects-grid">{allProjects.map(([name, role, details]) => <article className="mini-project" key={name}><span className="mini-project-icon"><Zap size={17}/></span><div><h3>{name}</h3><p>{role}</p><small>{details}</small></div><ChevronRight size={17}/></article>)}</div>}
      </section>

      <section className="stats section-wrap" id="stats">
        <div className="stat-item"><Users/><div><strong>251+</strong><span>Subscribers</span></div></div>
        <div className="stat-item"><BarChart3/><div><strong>1+ Year</strong><span>In Web3</span></div></div>
        <div className="stat-item"><Trophy/><div><strong>Top 15</strong><span>Cherry Raid Leaderboard</span></div></div>
        <div className="stat-item"><Zap/><div><strong>Community Growth</strong><span>Organic engagement</span></div></div>
        <div className="stat-item"><Globe2/><div><strong>Global Impact</strong><span>Web3 & Beyond</span></div></div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="about-portrait"><Image src="/images/donny-avatar.webp" alt="Donny Crypt illustrated portrait" fill sizes="(max-width: 760px) 80vw, 28vw"/></div>
        <div className="philosophy"><SectionLabel>About Donny</SectionLabel><h2>My <em>Philosophy</em></h2><p className="philosophy-intro">Engagement first. We not shilling with bots, we changing communities through commitments.</p><ul><li><Check/> Build engagement, then connect.</li><li><Check/> Organic growth, no bots.</li><li><Check/> Mentorship & culture. LFG!</li></ul><div className="signature">— Donny Crypt <Crown size={19}/></div></div>
        <div className="quote-highlights"><div className="quote-card"><span className="quote-mark">“</span><blockquote>Full Time Trader!!<br/>Space Host!! KOL //<br/>I ape what I tweet (DYOR)</blockquote><a href="https://x.com/Crypto_Rexa" target="_blank" rel="noreferrer">— @Crypto_Rexa</a><span className="quote-end">”</span></div><div className="social-row"><a href="https://x.com/Crypto_Rexa" aria-label="X" target="_blank" rel="noreferrer"><X/></a><a href="https://t.me/donnycryptx" aria-label="Telegram" target="_blank" rel="noreferrer"><Send/></a><a href="https://www.tiktok.com/@investor_rexxie" aria-label="TikTok" target="_blank" rel="noreferrer"><Radio/></a><a href="#contact" aria-label="YouTube"><Youtube/></a></div></div>
        <aside className="highlights"><div className="highlights-head"><h3><Zap/> Recent <em>Highlights</em></h3><a href="https://t.me/donnycryptx" target="_blank" rel="noreferrer">View More <ArrowUpRight size={12}/></a></div>{highlights.map((item) => <div className="highlight-row" key={item.title}><span className={`highlight-icon ${item.color}`}>{item.icon}</span><div><strong>{item.title}</strong><p>{item.text}</p></div><small>{item.date}</small></div>)}</aside>
      </section>

      <footer className="footer" id="contact"><div className="footer-city"/><div className="footer-inner section-wrap"><a className="footer-brand" href="#home"><Crown/><span><strong>DONNY <em>CRYPT</em></strong><small>Engage. Grow. Win.</small></span></a><div className="footer-links"><a href="https://t.me/donnycryptx" target="_blank" rel="noreferrer">Telegram</a><i/> <a href="https://x.com/Crypto_Rexa" target="_blank" rel="noreferrer">X (Twitter)</a><i/> <a href="https://www.tiktok.com/@investor_rexxie" target="_blank" rel="noreferrer">TikTok</a><i/> <a href="#contact">YouTube</a></div><a className="btn btn-primary footer-cta" href="https://t.me/donnycryptx" target="_blank" rel="noreferrer"><Send size={16}/> Join the Movement <ArrowUpRight size={16}/></a></div></footer>
    </main>
  );
}
