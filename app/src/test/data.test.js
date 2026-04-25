import { describe, expect, it } from 'vitest';
import { PHISHING_SCENARIOS, SCENARIOS } from '../data/scenarios.js';
import { QUIZ_BANK, SPEED_EMAILS, URL_BANK } from '../data/quiz.js';
import { BADGES } from '../data/badges.js';

describe('assignment content', () => {
  it('contains exactly 10 phishing lessons as required', () => {
    expect(PHISHING_SCENARIOS).toHaveLength(10);
    expect(new Set(PHISHING_SCENARIOS.map((s) => s.id)).size).toBe(10);
  });

  it('gives every phishing lesson red flags, tips, and quiz-worthy detail', () => {
    for (const scenario of PHISHING_SCENARIOS) {
      expect(scenario.title).toBeTruthy();
      expect(scenario.tagline).toBeTruthy();
      expect(Object.keys(scenario.email.flags || {}).length).toBeGreaterThan(0);
      expect(scenario.tips.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('includes reference legitimate emails and enough game content', () => {
    expect(SCENARIOS.filter((s) => !s.isPhishing).length).toBeGreaterThanOrEqual(2);
    expect(QUIZ_BANK.length).toBeGreaterThanOrEqual(12);
    expect(SPEED_EMAILS.length).toBeGreaterThanOrEqual(10);
    expect(URL_BANK.length).toBeGreaterThanOrEqual(10);
    expect(BADGES.length).toBeGreaterThanOrEqual(10);
  });
});
