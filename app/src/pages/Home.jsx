import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen, Zap, Trophy, Award, ShieldAlert, ShieldCheck, Sparkles, ArrowRight
} from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import { PHISHING_SCENARIOS } from '../data/scenarios.js';
import { BADGES } from '../data/badges.js';
import { ScenarioIcon, StatIcon } from '../components/IconBadge.jsx';

export default function Home() {
  const { state } = useGame();

  const lessonsCompleted = state.lessonsCompleted?.length || 0;
  const badgesUnlocked = state.unlockedBadges?.length || 0;
  const highScore = state.highScore || 0;
  const bestStreak = state.bestStreak || 0;

  return (
    <div className="page">
      {/* ------------ HERO ------------ */}
      <section className="hero panel--glow">
        <div className="hero__bg-matrix" />
        <div className="hero__grid">
          <div>
            <motion.div
              className="hero__eyebrow"
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            >
              <Sparkles size={14} /> INTERACTIVE PHISHING AWARENESS ACADEMY
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
            >
              Can you <span className="gradient-text">Spot the Scam</span>?
            </motion.h1>
            <motion.p
              className="sub"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }}
            >
              Train your eye against real-world phishing and scam emails through
              <b> 10 interactive lessons</b>, multiple quiz modes, and time-pressured
              games. Earn badges, climb the leaderboard, stay safe online.
            </motion.p>
            <motion.div
              className="hero__cta"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
            >
              <Link to="/lessons" className="btn btn--primary btn--lg">
                <BookOpen size={18} /> Start Learning
              </Link>
              <Link to="/speed" className="btn btn--ghost btn--lg">
                <Zap size={18} /> Play Speed Round
              </Link>
            </motion.div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <FloatingEmails />
          </div>
        </div>
      </section>

      {/* ------------ STATS ------------ */}
      <section className="stats-row">
        <StatCard icon={<StatIcon type="lessons" />} n={`${lessonsCompleted}/10`} l="Lessons done" />
        <StatCard icon={<StatIcon type="badges" />} n={`${badgesUnlocked}/${BADGES.length}`} l="Badges earned" />
        <StatCard icon={<StatIcon type="score" />} n={highScore} l="High score" />
        <StatCard icon={<StatIcon type="streak" />} n={bestStreak} l="Best streak" />
      </section>

      {/* ------------ MODE CARDS ------------ */}
      <div className="section-head">
        <h2>Pick your training mode</h2>
        <span className="sub">Mix it up — every mode trains a different skill.</span>
      </div>

      <div className="cards-grid mode-grid">
        <ModeCard
          to="/lessons"
          variant="learn"
          title="Lessons"
          blurb="10 real-world phishing scenarios. Hover to reveal red flags and learn why each detail is a trap."
          tag="Learn"
          tagClass="pill"
        />
        <ModeCard
          to="/quiz"
          variant="quiz"
          title="Quiz Mode"
          blurb="Multiple choice, true/false, and drag-and-drop. Score points and earn the Quiz Whiz badge."
          tag="Classic"
          tagClass="pill pill--accent"
        />
        <ModeCard
          to="/speed"
          variant="speed"
          title="Phish or Legit?"
          blurb="A 60-second speed round. Classify emails as fast as you can. Build streaks for bonus points."
          tag="Fast"
          tagClass="pill pill--warn"
        />
        <ModeCard
          to="/url-sleuth"
          variant="url"
          title="URL Sleuth"
          blurb="Real domain or look-alike trap? Learn to spot typosquatting, homographs, and subdomain tricks."
          tag="Sharp eye"
          tagClass="pill"
        />
        <ModeCard
          to="/leaderboard"
          variant="leaderboard"
          title="Leaderboard"
          blurb="Your top scores across all modes. Challenge yourself or your friends on the same device."
          tag="Compete"
          tagClass="pill pill--accent"
        />
        <ModeCard
          to="/achievements"
          variant="badges"
          title="Achievements"
          blurb={`${badgesUnlocked} of ${BADGES.length} unlocked. From First Steps to Cyber Detective — collect them all.`}
          tag="Collect"
          tagClass="pill"
        />
      </div>

      {/* ------------ FEATURED SCENARIOS ------------ */}
      <div className="section-head">
        <h2>Featured phishing scenarios</h2>
        <span className="sub">A preview of the traps you'll learn to spot.</span>
      </div>
      <div className="cards-grid featured-grid">
        {PHISHING_SCENARIOS.slice(0, 6).map((s) => (
          <Link key={s.id} to={`/lessons/${s.id}`} className="card featured-card">
            <div className="featured-card__icon">
              <ScenarioIcon scenario={s} size={76} />
            </div>
            <div className="featured-card__pills">
              <span className="pill pill--danger">{s.category}</span>
              <span className="pill pill--muted">{s.difficulty}</span>
            </div>
            <h4 className="display featured-card__title">{s.title}</h4>
            <p className="text-muted featured-card__text">{s.tagline}</p>
            <div className="featured-card__action">
              Open lesson <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>

      {/* ------------ HOW IT WORKS ------------ */}
      <div className="section-head"><h2>How it works</h2></div>
      <div className="grid-12" style={{ gap: 16 }}>
        <div className="panel col-4 info-card">
          <div className="pill">STEP 1</div>
          <h3 className="display info-card__title">Study the tricks</h3>
          <p className="text-muted">Open a lesson, hover on highlighted phrases, and see exactly <em>why</em> each one is a red flag.</p>
        </div>
        <div className="panel col-4 info-card">
          <div className="pill pill--accent">STEP 2</div>
          <h3 className="display info-card__title">Practice under pressure</h3>
          <p className="text-muted">Speed-classify emails, drag-match red flags, and stress-test your instincts with quizzes.</p>
        </div>
        <div className="panel col-4 info-card">
          <div className="pill pill--warn">STEP 3</div>
          <h3 className="display info-card__title">Level up</h3>
          <p className="text-muted">Earn badges, climb the leaderboard, and become the person scammers don't want to meet.</p>
        </div>
      </div>

      {/* ------------ FACTS STRIP ------------ */}
      <div className="section-head"><h2>Why this matters</h2></div>
      <div className="grid-12" style={{ gap: 16 }}>
        <FactCard n="3.4B" label="phishing emails sent daily worldwide" />
        <FactCard n="$10B+" label="lost annually to phishing in the US alone" />
        <FactCard n="83%" label="of organizations faced phishing attacks in 2023" />
        <FactCard n="1-in-4" label="employees click at least one phishing link per year" />
      </div>
    </div>
  );
}

// ---------------- Subcomponents ----------------

function StatCard({ icon, n, l }) {
  return (
    <div className="stat-card">
      <div className="icon">{icon}</div>
      <div>
        <div className="n">{n}</div>
        <div className="l">{l}</div>
      </div>
    </div>
  );
}

function ModeCard({ to, variant, title, blurb, tag, tagClass }) {
  return (
    <Link to={to} className={`card mode-card mode-card--${variant}`}>
      <ModeIllustration variant={variant} />
      <span className={tagClass}>{tag}</span>
      <h3 className="display">{title}</h3>
      <p className="text-muted">{blurb}</p>
      <div className="mode-card__action">
        Enter <ArrowRight size={14} />
      </div>
    </Link>
  );
}

function ModeIllustration({ variant }) {
  const common = {
    className: `mode-illustration mode-illustration--${variant}`,
    viewBox: '0 0 72 72',
    role: 'img',
    'aria-hidden': 'true',
  };

  if (variant === 'learn') {
    return (
      <svg {...common}>
        <rect x="10" y="13" width="24" height="45" rx="5" fill="#7dd3fc" stroke="#0f172a" strokeWidth="3" />
        <rect x="34" y="13" width="28" height="45" rx="5" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
        <path d="M34 16v41" stroke="#0f172a" strokeWidth="3" />
        <path d="M17 25h11M17 34h11M40 25h15M40 34h12M40 43h15" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="55" cy="18" r="7" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'quiz') {
    return (
      <svg {...common}>
        <path d="M22 18c-7 0-12 5-12 12 0 6 4 10 10 11v9c0 4 4 7 8 7h16c4 0 8-3 8-7v-9c6-1 10-5 10-11 0-7-5-12-12-12-3-6-9-9-14-7-5-2-11 1-14 7Z" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" />
        <path d="M28 31c0-5 4-8 8-8s8 3 8 7c0 7-8 7-8 13" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="36" cy="52" r="3" fill="#0f172a" />
        <circle cx="52" cy="21" r="7" fill="#34d399" stroke="#0f172a" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'speed') {
    return (
      <svg {...common}>
        <circle cx="36" cy="36" r="25" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
        <path d="M36 15v8M57 36h-8M36 57v-8M15 36h8" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <path d="M39 10h-6" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
        <path d="M39 28 28 43h10l-4 12 13-18H36l3-9Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === 'url') {
    return (
      <svg {...common}>
        <rect x="9" y="16" width="54" height="40" rx="9" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" />
        <path d="M9 27h54" stroke="#0f172a" strokeWidth="3" />
        <circle cx="18" cy="22" r="2.5" fill="#fb7185" />
        <circle cx="27" cy="22" r="2.5" fill="#fbbf24" />
        <circle cx="36" cy="22" r="2.5" fill="#34d399" />
        <path d="M23 42c3-5 6-8 10-8M49 42c-3 5-6 8-10 8M32 42h8" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="51" cy="49" r="8" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
        <path d="m57 55 6 6" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === 'leaderboard') {
    return (
      <svg {...common}>
        <rect x="12" y="39" width="14" height="20" rx="4" fill="#93c5fd" stroke="#0f172a" strokeWidth="3" />
        <rect x="29" y="25" width="14" height="34" rx="4" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
        <rect x="46" y="33" width="14" height="26" rx="4" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" />
        <path d="M36 12 40 20l9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1 4-8Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M36 10 49 17v14c0 12-5 20-13 29-8-9-13-17-13-29V17l13-7Z" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
      <circle cx="36" cy="31" r="12" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
      <path d="M31 31h10M36 26v10" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 48 20 61l12-4 4 8 5-14" fill="#fb7185" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M45 48 52 61l-12-4-4 8-5-14" fill="#60a5fa" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function FactCard({ n, label }) {
  return (
    <div className="panel col-3" style={{ textAlign: 'center' }}>
      <div className="fact-card__number">{n}</div>
      <div className="fact-card__label">{label}</div>
    </div>
  );
}

function FloatingEmails() {
  const cards = [
    { bad: true, subject: 'Verify Now', from: 'alert@chase-verify.co', top: 10, left: 0, delay: 0 },
    { bad: true, subject: 'Prize Claim Notice', from: 'lottery@prize-claim.info', top: 130, left: 180, delay: 0.2 },
    { good: true, subject: 'Your order shipped', from: 'auto-confirm@amazon.com', top: 230, left: 30, delay: 0.4 },
  ];
  return (
    <div style={{ width: '100%', height: 320, position: 'relative', maxWidth: 360 }}>
      {cards.map((c, i) => (
        <motion.div
          key={i}
          className={`float-card ${c.bad ? 'bad' : c.good ? 'good' : ''}`}
          style={{ top: c.top, left: c.left }}
          initial={{ opacity: 0, y: 20, rotate: -4 }}
          animate={{
            opacity: 1,
            y: [0, -10, 0],
            rotate: [-4 + i * 3, -2 + i * 3, -4 + i * 3],
          }}
          transition={{
            opacity: { duration: 0.4, delay: c.delay },
            y: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: c.delay },
            rotate: { duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: c.delay },
          }}
        >
          <div className="subject">
            {c.bad ? <ShieldAlert size={14} /> : <ShieldCheck size={14} />}
            {c.subject}
          </div>
          <div className="mono" style={{ fontSize: 11, opacity: 0.8 }}>{c.from}</div>
        </motion.div>
      ))}
    </div>
  );
}
