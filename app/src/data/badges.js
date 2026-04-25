// Achievement definitions. Each badge exposes a `check(state)` predicate.
// state shape: {
//   lessonsCompleted: Set<number>,
//   highScore: number,
//   bestStreak: number,
//   speedCorrect: number,
//   urlPerfect: boolean,
//   redFlagPerfect: Set<number>,   // scenario IDs where all flags were found
//   quizPerfect: boolean,
//   totalPlays: number,
//   darkMode: boolean,
// }

export const BADGES = [
  {
    id: 'first-steps',
    emoji: '👣',
    name: 'First Steps',
    desc: 'Complete your first lesson.',
    check: (s) => s.lessonsCompleted.size >= 1,
  },
  {
    id: 'eagle-eye',
    emoji: '🦅',
    name: 'Eagle Eye',
    desc: 'Find every red flag in a lesson.',
    check: (s) => s.redFlagPerfect.size >= 1,
  },
  {
    id: 'detective',
    emoji: '🕵️',
    name: 'Cyber Detective',
    desc: 'Complete all 10 phishing scenarios.',
    check: (s) => s.lessonsCompleted.size >= 10,
  },
  {
    id: 'quiz-whiz',
    emoji: '🧠',
    name: 'Quiz Whiz',
    desc: 'Score 100% on a full quiz.',
    check: (s) => s.quizPerfect,
  },
  {
    id: 'speed-demon',
    emoji: '⚡',
    name: 'Speed Demon',
    desc: 'Correctly classify 10 emails in a single speed round.',
    check: (s) => s.speedCorrect >= 10,
  },
  {
    id: 'url-master',
    emoji: '🔗',
    name: 'URL Master',
    desc: 'Perfect score on URL Sleuth.',
    check: (s) => s.urlPerfect,
  },
  {
    id: 'untouchable',
    emoji: '🔥',
    name: 'Untouchable',
    desc: 'Build a streak of 10+ correct answers.',
    check: (s) => s.bestStreak >= 10,
  },
  {
    id: 'scholar',
    emoji: '📚',
    name: 'Scholar',
    desc: 'Read every lesson\'s tips section.',
    check: (s) => s.tipsRead >= 10,
  },
  {
    id: 'centurion',
    emoji: '🏆',
    name: 'Centurion',
    desc: 'Reach 100 total points on the leaderboard.',
    check: (s) => s.highScore >= 100,
  },
  {
    id: 'night-owl',
    emoji: '🌙',
    name: 'Night Owl',
    desc: 'Switch to dark mode at least once.',
    check: (s) => s.darkMode === true,
  },
  {
    id: 'devoted',
    emoji: '💎',
    name: 'Devoted',
    desc: 'Play 20 rounds of any mode.',
    check: (s) => s.totalPlays >= 20,
  },
  {
    id: 'red-flag-hunter',
    emoji: '🎯',
    name: 'Red-Flag Hunter',
    desc: 'Achieve a perfect red-flag hunt on 5 lessons.',
    check: (s) => s.redFlagPerfect.size >= 5,
  },
];

export const RESULT_TITLES = [
  { min: 100, title: 'Cyber Detective',    emoji: '🕵️‍♀️', blurb: 'Flawless. Scammers should be afraid.' },
  { min: 85,  title: 'Security Pro',       emoji: '🛡️',   blurb: 'Sharp eye — you spot most scams on instinct.' },
  { min: 70,  title: 'Informed Citizen',   emoji: '🧭',   blurb: 'Solid foundation — keep practicing on the trickier ones.' },
  { min: 50,  title: 'Learning Fast',      emoji: '📈',   blurb: 'Good progress. A few tricks still get past you — review and retry!' },
  { min: 30,  title: 'Cautious Rookie',    emoji: '🌱',   blurb: 'You\'ll get there. Study the lessons and try again.' },
  { min: 0,   title: 'Phish Food',         emoji: '🐟',   blurb: 'Yikes — scammers would have a field day. Time to train up!' },
];

export const getResultTitle = (percent) =>
  RESULT_TITLES.find((r) => percent >= r.min) || RESULT_TITLES[RESULT_TITLES.length - 1];
