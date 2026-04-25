import React, { useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ExternalLink,
  Eye,
  Flag,
  Heart,
  HelpCircle,
  Link2,
  ListChecks,
  Medal,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import ToastHost from './components/ToastHost.jsx';
import Confetti from './components/Confetti.jsx';
import EmailViewer, { countFlags } from './components/EmailViewer.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import Timer from './components/Timer.jsx';
import Home from './pages/Home.jsx';
import { BadgeIcon, ScenarioIcon, StatIcon } from './components/IconBadge.jsx';
import { useGame } from './context/GameContext.jsx';
import { BADGES, getResultTitle } from './data/badges.js';
import { PHISHING_SCENARIOS, SCENARIOS, getScenario } from './data/scenarios.js';
import { QUIZ_BANK, SPEED_EMAILS, URL_BANK } from './data/quiz.js';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lessons" element={<LessonsPage />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/speed" element={<SpeedRound />} />
          <Route path="/url-sleuth" element={<UrlSleuth />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <ToastHost />
      <footer className="footer">
        <span>Made with <Heart className="footer__heart" size={14} fill="currentColor" /> by Nishesh</span>
        <span className="footer__dot" />
        <span>Spot the Scam interactive HCI project</span>
      </footer>
    </div>
  );
}

function LessonsPage() {
  const { state } = useGame();
  const completed = new Set(state.lessonsCompleted || []);
  const perfect = new Set(state.redFlagPerfect || []);

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="pill"><BookOpen size={13} /> 10 required lessons</span>
          <h2>Phishing Scenario Lab</h2>
        </div>
        <span className="sub">{completed.size}/10 completed</span>
      </div>
      <ProgressBar value={completed.size} max={10} />
      <div className="cards-grid mt-24">
        {PHISHING_SCENARIOS.map((scenario) => (
          <Link key={scenario.id} to={`/lessons/${scenario.id}`} className="card lesson-card">
            <div className="lesson-card__top">
              <ScenarioIcon scenario={scenario} size={30} />
              <div className="flex gap-8" style={{ flexWrap: 'wrap' }}>
                {completed.has(scenario.id) && <span className="pill"><CheckCircle2 size={12} /> Done</span>}
                {perfect.has(scenario.id) && <span className="pill pill--accent"><Target size={12} /> Perfect</span>}
              </div>
            </div>
            <span className="pill pill--danger">{scenario.category}</span>
            <h3 className="display">{scenario.title}</h3>
            <p className="text-muted">{scenario.tagline}</p>
            <div className="lesson-card__meta">
              <span>{scenario.difficulty}</span>
              <span>{countFlags(scenario.email)} red flags</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="section-head"><h2>Reference examples</h2></div>
      <div className="reference-grid">
        {SCENARIOS.filter((s) => !s.isPhishing).map((scenario) => (
          <div key={scenario.id} className="card reference-card">
            <ScenarioIcon scenario={scenario} size={30} />
            <span className="pill">{scenario.category}</span>
            <h3 className="display">{scenario.title}</h3>
            <p className="text-muted">{scenario.tagline}</p>
            <div className="mt-16">
              <EmailViewer email={scenario.email} mode="view" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LessonDetail() {
  const { id } = useParams();
  const scenario = getScenario(id);
  const { state, actions } = useGame();
  const [found, setFound] = useState(new Set());
  const [showTips, setShowTips] = useState(false);
  const [fire, setFire] = useState(false);

  if (!scenario || !scenario.isPhishing) return <Navigate to="/lessons" replace />;

  const totalFlags = countFlags(scenario.email);
  const allFound = found.size >= totalFlags;
  const completed = state.lessonsCompleted?.includes(scenario.id);

  const complete = () => {
    actions.completeLesson(scenario.id, { allFlagsFound: allFound });
    actions.pushToast(allFound ? 'Perfect red-flag hunt completed' : 'Lesson completed', allFound ? 'good' : 'info');
    if (allFound) setFire((v) => !v);
  };

  return (
    <div className="page">
      <Confetti fire={fire} />
      <Link to="/lessons" className="btn btn--ghost btn--sm"><ChevronLeft size={16} /> Back to lessons</Link>
      <div className="lesson-hero panel mt-16">
        <div>
          <span className="pill pill--danger">{scenario.category}</span>
          <div className="lesson-title-row">
            <ScenarioIcon scenario={scenario} size={32} />
            <h1 className="display">{scenario.title}</h1>
          </div>
          <p className="text-muted">{scenario.tagline}</p>
        </div>
        <div className="lesson-score">
          <div className="display">{found.size}/{totalFlags}</div>
          <span className="text-muted">red flags found</span>
        </div>
      </div>

      <div className="lesson-detail-grid mt-24">
        <section className="lesson-email-col">
          <EmailViewer
            email={scenario.email}
            mode="hunt"
            highlightSender
            onFlagFound={(flagId, next) => {
              setFound(new Set(next));
              actions.pushToast(flagId === '_sender' ? 'Sender domain inspected' : 'Red flag found', 'good', 1600);
            }}
          />
        </section>
        <aside className="lesson-side-col">
          <div className="panel">
            <span className="pill"><Flag size={13} /> Hunt mode</span>
            <h3 className="display">Find every warning sign</h3>
            <p className="text-muted">Click highlighted suspicious text and the sender address to reveal the HCI feedback behind each scam cue.</p>
            <ProgressBar value={found.size} max={totalFlags} />
            <div className="mt-16 flex gap-8" style={{ flexWrap: 'wrap' }}>
              <button className="btn btn--primary" onClick={complete} disabled={found.size === 0}>
                {completed ? 'Update Completion' : 'Complete Lesson'}
              </button>
              <button className="btn btn--ghost" onClick={() => setFound(new Set())}>
                <RotateCcw size={16} /> Restart
              </button>
            </div>
          </div>

          <div className="panel mt-16">
            <span className="pill pill--accent"><Eye size={13} /> Safety tips</span>
            <h3 className="display">Before you move on</h3>
            <button
              className="btn btn--ghost w-full"
              onClick={() => {
                setShowTips((v) => !v);
                actions.readTips(scenario.id);
              }}
            >
              {showTips ? 'Hide Tips' : 'Read Tips'}
            </button>
            {showTips && (
              <ul className="tips-list">
                {scenario.tips.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function QuizPage() {
  const { state, actions } = useGame();
  const questions = useMemo(() => QUIZ_BANK.slice(0, 12), []);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [dragBins, setDragBins] = useState({});
  const [done, setDone] = useState(false);
  const [fire, setFire] = useState(false);
  const q = questions[index];

  if (!state.playerName?.trim()) {
    return <PlayerNameGate mode="Quiz Mode" />;
  }

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setStreak(0);
    setBestStreak(0);
    setDragBins({});
    setDone(false);
  };

  const answerCurrent = (value) => {
    if (selected !== null) return;
    const correct = q.type === 'tf' ? value === q.answer : value === q.answer;
    setSelected(value);
    setAnswers((prev) => [...prev, correct]);
    setStreak((prev) => {
      const next = correct ? prev + 1 : 0;
      setBestStreak((b) => Math.max(b, next));
      return next;
    });
  };

  const submitDnd = () => {
    if (selected !== null) return;
    const correct = q.items.every((item) => dragBins[item.id] === item.bin);
    setSelected(correct ? 'correct' : 'wrong');
    setAnswers((prev) => [...prev, correct]);
    setStreak((prev) => {
      const next = correct ? prev + 1 : 0;
      setBestStreak((b) => Math.max(b, next));
      return next;
    });
  };

  const next = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setDragBins({});
      return;
    }
    const correct = answers.filter(Boolean).length;
    const result = actions.recordQuiz({ correct, total: questions.length, bestStreak });
    actions.addToLeaderboard({
      name: state.playerName,
      mode: 'Quiz',
      score: correct * 10,
      meta: `${correct}/${questions.length} (${result.pct}%)`,
    });
    if (result.perfect) setFire((v) => !v);
    setDone(true);
  };

  if (done) {
    const correct = answers.filter(Boolean).length;
    const pct = Math.round((correct / questions.length) * 100);
    const title = getResultTitle(pct);
    return (
      <ResultPanel
        fire={fire}
        title={title.title}
        subtitle={title.blurb}
        score={`${correct}/${questions.length}`}
        meta={`${pct}% accuracy, best streak ${bestStreak}`}
        onRetry={reset}
        nextTo="/speed"
        nextLabel="Play Speed Round"
      />
    );
  }

  return (
    <div className="page page--narrow">
      <Confetti fire={fire} />
      <div className="section-head">
        <div>
          <span className="pill"><HelpCircle size={13} /> Quiz mode</span>
          <h2>Mixed Scam Knowledge Quiz</h2>
        </div>
        <span className="streak">Streak {streak}</span>
      </div>
      <ProgressBar value={index + 1} max={questions.length} />
      <div className="panel mt-24">
        <div className="flex justify-between gap-16" style={{ flexWrap: 'wrap' }}>
          <span className="pill pill--muted">Question {index + 1}/{questions.length}</span>
          <span className="pill pill--accent">{q.topic}</span>
        </div>
        <h2 className="display quiz-question">{q.q}</h2>
        {q.type === 'mcq' && (
          <div className="flex-col gap-12">
            {q.options.map((option, i) => (
              <button
                key={option}
                className={`option-btn ${selected === i ? 'selected' : ''} ${selected !== null && i === q.answer ? 'correct' : ''} ${selected === i && i !== q.answer ? 'wrong' : ''}`}
                onClick={() => answerCurrent(i)}
                disabled={selected !== null}
              >
                <span className="flex items-center gap-12"><span className="letter">{String.fromCharCode(65 + i)}</span>{option}</span>
                {selected !== null && i === q.answer && <CheckCircle2 size={18} />}
                {selected === i && i !== q.answer && <XCircle size={18} />}
              </button>
            ))}
          </div>
        )}
        {q.type === 'tf' && (
          <div className="grid-12">
            <button className={`option-btn col-6 ${selected === true ? 'selected' : ''} ${selected !== null && q.answer === true ? 'correct' : ''} ${selected === true && q.answer !== true ? 'wrong' : ''}`} onClick={() => answerCurrent(true)} disabled={selected !== null}>True</button>
            <button className={`option-btn col-6 ${selected === false ? 'selected' : ''} ${selected !== null && q.answer === false ? 'correct' : ''} ${selected === false && q.answer !== false ? 'wrong' : ''}`} onClick={() => answerCurrent(false)} disabled={selected !== null}>False</button>
          </div>
        )}
        {q.type === 'dnd' && (
          <DndQuestion q={q} dragBins={dragBins} setDragBins={setDragBins} selected={selected} onSubmit={submitDnd} />
        )}
        {selected !== null && (
          <>
            <div className={`explain ${answers[answers.length - 1] ? '' : 'bad'}`}>{q.explain}</div>
            <button className="btn btn--primary mt-16" onClick={next}>
              {index === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function DndQuestion({ q, dragBins, setDragBins, selected, onSubmit }) {
  return (
    <>
      <div className="dnd-bay">
        {q.items.map((item) => (
          <div key={item.id} className="dnd-item">
            <div>{item.label}</div>
            <select
              value={dragBins[item.id] || ''}
              onChange={(e) => setDragBins((prev) => ({ ...prev, [item.id]: e.target.value }))}
              disabled={selected !== null}
              aria-label={`Choose category for ${item.label}`}
            >
              <option value="">Choose category</option>
              {q.bins.map((bin) => <option key={bin} value={bin}>{bin}</option>)}
            </select>
          </div>
        ))}
      </div>
      <button
        className="btn btn--primary mt-16"
        onClick={onSubmit}
        disabled={selected !== null || q.items.some((item) => !dragBins[item.id])}
      >
        Submit Matches
      </button>
    </>
  );
}

function PlayerNameGate({ mode }) {
  const { state, actions } = useGame();
  const [name, setName] = useState(state.playerName || '');
  const cleanName = name.trim();

  return (
    <div className="page page--narrow">
      <div className="panel player-gate">
        <span className="pill pill--accent"><Trophy size={13} /> Player setup</span>
        <h1 className="display">Add your name before playing</h1>
        <p className="text-muted">
          Your score for {mode} will be saved to the leaderboard under this name.
        </p>
        <div className="player-gate__form">
          <input
            className="text-input"
            value={name}
            maxLength={24}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter player name"
            autoFocus
          />
          <button
            className="btn btn--primary"
            disabled={!cleanName}
            onClick={() => actions.setPlayerName(cleanName)}
          >
            Save and Start
          </button>
        </div>
      </div>
    </div>
  );
}

function SpeedRound() {
  const { state, actions } = useGame();
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [fire, setFire] = useState(false);
  const item = SPEED_EMAILS[cursor % SPEED_EMAILS.length];

  if (!state.playerName?.trim()) {
    return <PlayerNameGate mode="Speed Round" />;
  }

  const reset = () => {
    setStarted(false);
    setFinished(false);
    setCursor(0);
    setCorrect(0);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
  };

  const finish = () => {
    if (finished) return;
    setFinished(true);
    actions.recordSpeed({ correct, bestStreak });
    actions.addToLeaderboard({
      name: state.playerName,
      mode: 'Speed',
      score: correct * 15,
      meta: `${correct} correct, streak ${bestStreak}`,
    });
    if (correct >= 10) setFire((v) => !v);
  };

  const classify = (isPhish) => {
    const ok = isPhish === item.isPhish;
    setCorrect((v) => v + (ok ? 1 : 0));
    setStreak((prev) => {
      const next = ok ? prev + 1 : 0;
      setBestStreak((b) => Math.max(b, next));
      return next;
    });
    setFeedback({ ok, explain: item.explain });
    setTimeout(() => {
      setFeedback(null);
      setCursor((i) => i + 1);
    }, 2650);
  };

  if (finished) {
    return (
      <ResultPanel
        fire={fire}
        title="Speed Round Complete"
        subtitle="Fast classification builds the instinct to pause before clicking."
        score={`${correct} correct`}
        meta={`Best streak ${bestStreak}, score ${correct * 15}`}
        onRetry={reset}
        nextTo="/url-sleuth"
        nextLabel="Try URL Sleuth"
      />
    );
  }

  return (
    <div className="page page--narrow">
      <Confetti fire={fire} />
      <div className="section-head">
        <div>
          <span className="pill pill--warn"><Zap size={13} /> 60 second game</span>
          <h2>Phish or Legit?</h2>
        </div>
        {started && <Timer seconds={60} onExpire={finish} paused={finished} />}
      </div>
      {!started ? (
        <div className="panel game-start">
          <Zap size={42} className="text-primary" />
          <h1 className="display">Classify as many emails as you can.</h1>
          <p className="text-muted">Look at the sender and subject. Decide fast, but do not ignore tiny domain tricks.</p>
          <button className="btn btn--primary btn--lg" onClick={() => setStarted(true)}>Start Round</button>
        </div>
      ) : (
        <div className="panel">
          <div className="flex justify-between gap-16" style={{ flexWrap: 'wrap' }}>
            <span className="pill">Correct {correct}</span>
            <span className="streak">Streak {streak}</span>
          </div>
          <div className="speed-card mt-24">
            <div className="speed-card__subject">{item.subject}</div>
            <div className="mono text-muted">{item.from}</div>
          </div>
          {feedback && <div className={`explain ${feedback.ok ? '' : 'bad'}`}>{feedback.ok ? 'Correct. ' : 'Not quite. '}{feedback.explain}</div>}
          <div className="grid-12 mt-24">
            <button className="btn btn--danger btn--lg col-6" onClick={() => classify(true)} disabled={!!feedback}><ShieldAlert size={18} /> Phishing</button>
            <button className="btn btn--primary btn--lg col-6" onClick={() => classify(false)} disabled={!!feedback}><ShieldCheck size={18} /> Legit</button>
          </div>
        </div>
      )}
    </div>
  );
}

function UrlSleuth() {
  const { state, actions } = useGame();
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);
  const [fire, setFire] = useState(false);
  const item = URL_BANK[index];

  if (!state.playerName?.trim()) {
    return <PlayerNameGate mode="URL Sleuth" />;
  }

  const reset = () => {
    setIndex(0);
    setCorrect(0);
    setStreak(0);
    setBestStreak(0);
    setFeedback(null);
    setDone(false);
  };

  const choose = (legit) => {
    const ok = legit === item.legit;
    setCorrect((v) => v + (ok ? 1 : 0));
    setStreak((prev) => {
      const next = ok ? prev + 1 : 0;
      setBestStreak((b) => Math.max(b, next));
      return next;
    });
    setFeedback({ ok, note: item.note });
  };

  const next = () => {
    if (index < URL_BANK.length - 1) {
      setIndex((i) => i + 1);
      setFeedback(null);
      return;
    }
    const finalCorrect = correct;
    const result = actions.recordUrl({ correct: finalCorrect, total: URL_BANK.length, bestStreak });
    actions.addToLeaderboard({
      name: state.playerName,
      mode: 'URL Sleuth',
      score: finalCorrect * 12,
      meta: `${finalCorrect}/${URL_BANK.length}`,
    });
    if (result.perfect) setFire((v) => !v);
    setDone(true);
  };

  if (done) {
    return (
      <ResultPanel
        fire={fire}
        title="URL Sleuth Complete"
        subtitle="The registered domain is the truth. Everything before it can be decoration."
        score={`${correct}/${URL_BANK.length}`}
        meta={`Score ${correct * 12}, best streak ${bestStreak}`}
        onRetry={reset}
        nextTo="/leaderboard"
        nextLabel="View Leaderboard"
      />
    );
  }

  return (
    <div className="page page--narrow">
      <Confetti fire={fire} />
      <div className="section-head">
        <div>
          <span className="pill"><Link2 size={13} /> Domain game</span>
          <h2>URL Sleuth</h2>
        </div>
        <span className="sub">{index + 1}/{URL_BANK.length}</span>
      </div>
      <ProgressBar value={index + 1} max={URL_BANK.length} />
      <div className="panel mt-24">
        <div className="url-card">{item.url}</div>
        {feedback && <div className={`explain ${feedback.ok ? '' : 'bad'}`}>{feedback.ok ? 'Correct. ' : 'Incorrect. '}{feedback.note}</div>}
        <div className="grid-12 mt-24">
          <button className="btn btn--primary btn--lg col-6" onClick={() => choose(true)} disabled={!!feedback}><ShieldCheck size={18} /> Legit</button>
          <button className="btn btn--danger btn--lg col-6" onClick={() => choose(false)} disabled={!!feedback}><ShieldAlert size={18} /> Scam</button>
        </div>
        {feedback && <button className="btn btn--ghost mt-16" onClick={next}>{index === URL_BANK.length - 1 ? 'Finish' : 'Next URL'}</button>}
      </div>
    </div>
  );
}

function LeaderboardPage() {
  const { actions, leaderboard } = useGame();

  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="pill pill--accent"><Trophy size={13} /> Local scores</span>
          <h2>Leaderboard</h2>
        </div>
        <button className="btn btn--ghost btn--sm" onClick={actions.clearLeaderboard}>Clear Scores</button>
      </div>
      <div className="leaderboard-layout leaderboard-layout--single">
        <div className="panel leaderboard-board">
          <div className="score-list">
            {(leaderboard || []).length === 0 && <p className="text-muted">No scores yet. Play Quiz, Speed, or URL Sleuth to populate the board.</p>}
            {(leaderboard || []).map((entry, i) => (
              <div key={entry.id} className="score-row">
                <div className="rank">{i + 1}</div>
                <div>
                  <strong>{entry.name}</strong>
                  <div className="text-muted">{entry.mode} · {entry.meta}</div>
                </div>
                <div className="display">{entry.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AchievementsPage() {
  const { state, actions } = useGame();
  const unlocked = new Set(state.unlockedBadges || []);
  return (
    <div className="page">
      <div className="section-head">
        <div>
          <span className="pill"><Award size={13} /> Progress rewards</span>
          <h2>Achievements</h2>
        </div>
        <button className="btn btn--ghost btn--sm" onClick={actions.resetAll}><RotateCcw size={16} /> Reset Progress</button>
      </div>
      <div className="stats-row">
        <MiniStat icon={<StatIcon type="lessons" />} value={`${state.lessonsCompleted?.length || 0}/10`} label="Lessons" />
        <MiniStat icon={<StatIcon type="badges" />} value={`${unlocked.size}/${BADGES.length}`} label="Badges" />
        <MiniStat icon={<StatIcon type="streak" />} value={state.bestStreak || 0} label="Best streak" />
        <MiniStat icon={<StatIcon type="score" />} value={state.highScore || 0} label="High score" />
      </div>
      <div className="cards-grid mt-24">
        {BADGES.map((badge) => (
          <div key={badge.id} className={`badge-card ${unlocked.has(badge.id) ? '' : 'locked'}`}>
            <BadgeIcon badge={badge} locked={!unlocked.has(badge.id)} />
            <h4>{badge.name}</h4>
            <div className="desc">{badge.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniStat({ icon, value, label }) {
  return (
    <div className="stat-card">
      <div className="icon">{icon}</div>
      <div>
        <div className="n">{value}</div>
        <div className="l">{label}</div>
      </div>
    </div>
  );
}

function ResultPanel({ fire, title, subtitle, score, meta, onRetry, nextTo, nextLabel }) {
  return (
    <div className="page page--narrow">
      <Confetti fire={fire} />
      <div className="panel result-panel">
        <Trophy size={52} className="text-primary" />
        <h1 className="display">{title}</h1>
        <p className="text-muted">{subtitle}</p>
        <div className="result-score">{score}</div>
        <div className="text-muted">{meta}</div>
        <div className="flex gap-12 mt-24" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn--ghost" onClick={onRetry}><RotateCcw size={16} /> Try Again</button>
          <Link className="btn btn--primary" to={nextTo}>{nextLabel} <ExternalLink size={16} /></Link>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page page--narrow">
      <div className="panel result-panel">
        <ListChecks size={46} className="text-primary" />
        <h1 className="display">Page not found</h1>
        <p className="text-muted">Use the navigation to return to the training modes.</p>
        <Link to="/" className="btn btn--primary">Go Home</Link>
      </div>
    </div>
  );
}
