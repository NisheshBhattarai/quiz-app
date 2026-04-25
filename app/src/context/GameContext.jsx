import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { BADGES } from '../data/badges.js';

const GameContext = createContext(null);

const initialState = {
  lessonsCompleted: [], // array of scenario IDs
  redFlagPerfect: [],   // array of scenario IDs where all flags were found
  tipsRead: 0,          // count of distinct lessons whose tips have been viewed
  tipsViewed: [],       // ids
  quizPerfect: false,
  bestStreak: 0,
  speedCorrect: 0,
  urlPerfect: false,
  totalPlays: 0,
  highScore: 0,
  darkMode: true,
  unlockedBadges: [],
  playerName: '',
  soundOn: true,
};

const LEADERBOARD_KEY = 'sts.leaderboard';
const STATE_KEY = 'sts.state.v1';
const THEME_KEY = 'sts.theme';

export function GameProvider({ children }) {
  const [state, setStateRaw] = useLocalStorage(STATE_KEY, initialState);
  const [leaderboard, setLeaderboard] = useLocalStorage(LEADERBOARD_KEY, []);
  const [toasts, setToasts] = useState([]);

  // Ensure any saved state merges with new default fields (forward-compatible)
  const merged = useMemo(() => ({ ...initialState, ...state }), [state]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', merged.darkMode ? 'dark' : 'light');
  }, [merged.darkMode]);

  const setState = useCallback((updater) => {
    setStateRaw((prev) => {
      const next = typeof updater === 'function' ? updater({ ...initialState, ...prev }) : updater;
      return { ...initialState, ...prev, ...next };
    });
  }, [setStateRaw]);

  // -------- toasts --------
  const pushToast = useCallback((msg, kind = 'info', duration = 2600) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((ts) => [...ts, { id, msg, kind }]);
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), duration);
  }, []);

  // -------- badge checking --------
  const checkBadges = useCallback((stateForCheck) => {
    const s = {
      lessonsCompleted: new Set(stateForCheck.lessonsCompleted),
      redFlagPerfect: new Set(stateForCheck.redFlagPerfect),
      quizPerfect: stateForCheck.quizPerfect,
      bestStreak: stateForCheck.bestStreak,
      speedCorrect: stateForCheck.speedCorrect,
      urlPerfect: stateForCheck.urlPerfect,
      totalPlays: stateForCheck.totalPlays,
      highScore: stateForCheck.highScore,
      darkMode: stateForCheck.darkMode,
      tipsRead: stateForCheck.tipsRead,
    };

    const newly = [];
    for (const b of BADGES) {
      if (stateForCheck.unlockedBadges.includes(b.id)) continue;
      if (b.check(s)) newly.push(b);
    }
    if (newly.length) {
      setStateRaw((prev) => ({
        ...prev,
        unlockedBadges: Array.from(new Set([...(prev.unlockedBadges || []), ...newly.map((b) => b.id)])),
      }));
      for (const b of newly) {
        pushToast(`Badge unlocked: ${b.name}`, 'good', 3400);
      }
    }
  }, [pushToast, setStateRaw]);

  // -------- public actions --------
  const actions = useMemo(() => ({
    completeLesson(scenarioId, { allFlagsFound = false } = {}) {
      setStateRaw((prev) => {
        const p = { ...initialState, ...prev };
        const next = {
          ...p,
          lessonsCompleted: Array.from(new Set([...p.lessonsCompleted, scenarioId])),
          redFlagPerfect: allFlagsFound
            ? Array.from(new Set([...p.redFlagPerfect, scenarioId]))
            : p.redFlagPerfect,
          totalPlays: (p.totalPlays || 0) + 1,
        };
        checkBadges(next);
        return next;
      });
    },
    readTips(scenarioId) {
      setStateRaw((prev) => {
        const p = { ...initialState, ...prev };
        if (p.tipsViewed.includes(scenarioId)) return p;
        const next = {
          ...p,
          tipsViewed: [...p.tipsViewed, scenarioId],
          tipsRead: (p.tipsRead || 0) + 1,
        };
        checkBadges(next);
        return next;
      });
    },
    recordQuiz({ correct, total, bestStreak }) {
      const pct = Math.round((correct / total) * 100);
      const perfect = correct === total && total > 0;
      setStateRaw((prev) => {
        const p = { ...initialState, ...prev };
        const next = {
          ...p,
          quizPerfect: p.quizPerfect || perfect,
          bestStreak: Math.max(p.bestStreak || 0, bestStreak),
          totalPlays: (p.totalPlays || 0) + 1,
          highScore: Math.max(p.highScore || 0, correct * 10),
        };
        checkBadges(next);
        return next;
      });
      return { pct, perfect };
    },
    recordSpeed({ correct, bestStreak }) {
      setStateRaw((prev) => {
        const p = { ...initialState, ...prev };
        const next = {
          ...p,
          speedCorrect: Math.max(p.speedCorrect || 0, correct),
          bestStreak: Math.max(p.bestStreak || 0, bestStreak),
          totalPlays: (p.totalPlays || 0) + 1,
          highScore: Math.max(p.highScore || 0, correct * 15),
        };
        checkBadges(next);
        return next;
      });
    },
    recordUrl({ correct, total, bestStreak }) {
      const perfect = correct === total && total > 0;
      setStateRaw((prev) => {
        const p = { ...initialState, ...prev };
        const next = {
          ...p,
          urlPerfect: p.urlPerfect || perfect,
          bestStreak: Math.max(p.bestStreak || 0, bestStreak),
          totalPlays: (p.totalPlays || 0) + 1,
          highScore: Math.max(p.highScore || 0, correct * 12),
        };
        checkBadges(next);
        return next;
      });
      return { perfect };
    },
    addToLeaderboard({ name, mode, score, meta }) {
      const entry = {
        id: Math.random().toString(36).slice(2),
        name: (name || 'Player').slice(0, 24),
        mode,
        score,
        meta: meta || '',
        at: Date.now(),
      };
      setLeaderboard((lb) => {
        const next = [...(lb || []), entry].sort((a, b) => b.score - a.score).slice(0, 20);
        return next;
      });
    },
    clearLeaderboard() { setLeaderboard([]); },
    toggleDarkMode() {
      setStateRaw((prev) => {
        const next = { ...initialState, ...prev, darkMode: !(prev.darkMode ?? true) };
        checkBadges(next);
        return next;
      });
    },
    setPlayerName(name) {
      setStateRaw((prev) => ({ ...prev, playerName: name }));
    },
    toggleSound() {
      setStateRaw((prev) => ({ ...prev, soundOn: !(prev.soundOn ?? true) }));
    },
    resetAll() {
      setStateRaw(initialState);
      setLeaderboard([]);
      pushToast('Progress reset', 'info');
    },
    pushToast,
  }), [setStateRaw, setLeaderboard, checkBadges, pushToast]);

  const value = useMemo(
    () => ({ state: merged, actions, leaderboard, toasts }),
    [merged, actions, leaderboard, toasts]
  );
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
