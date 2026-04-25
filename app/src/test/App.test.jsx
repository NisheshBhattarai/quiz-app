import React from 'react';
import { HashRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';
import { GameProvider } from '../context/GameContext.jsx';

function renderApp(route = '/') {
  window.location.hash = `#${route}`;
  return render(
    <HashRouter>
      <GameProvider>
        <App />
      </GameProvider>
    </HashRouter>
  );
}

describe('App routes', () => {
  it('renders the home page training sections', () => {
    renderApp('/');

    expect(screen.getByRole('heading', { name: /spot the scam/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /pick your training mode/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /featured phishing scenarios/i })).toBeInTheDocument();
  });

  it('requires a player name before quiz mode', () => {
    renderApp('/quiz');

    expect(screen.getByRole('heading', { name: /add your name before playing/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter player name/i)).toBeInTheDocument();
  });

  it('renders quiz content when a player name is already saved', () => {
    localStorage.setItem('sts.state.v1', JSON.stringify({ playerName: 'Nishesh', darkMode: true }));
    renderApp('/quiz');

    expect(screen.getByRole('heading', { name: /mixed scam knowledge quiz/i })).toBeInTheDocument();
    expect(screen.getByText(/question 1\/12/i)).toBeInTheDocument();
  });
});
