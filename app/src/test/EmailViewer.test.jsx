import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EmailViewer, { countFlags } from '../components/EmailViewer.jsx';
import { PHISHING_SCENARIOS } from '../data/scenarios.js';

describe('EmailViewer', () => {
  const scenario = PHISHING_SCENARIOS[0];

  it('counts sender and inline red flags', () => {
    expect(countFlags(scenario.email)).toBe(Object.keys(scenario.email.flags).length + 1);
  });

  it('reveals a clicked flag in hunt mode', () => {
    const onFlagFound = vi.fn();
    render(<EmailViewer email={scenario.email} mode="hunt" onFlagFound={onFlagFound} />);

    fireEvent.click(screen.getByRole('button', { name: /red flag: generic greeting/i }));

    expect(onFlagFound).toHaveBeenCalledWith('greeting', expect.any(Set));
    expect(screen.getByText('Generic Greeting')).toBeInTheDocument();
  });
});
