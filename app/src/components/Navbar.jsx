import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Trophy, BookOpen, HelpCircle, Zap, Link2, Award, Home, RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import { AppLogo } from './IconBadge.jsx';

const LINKS = [
  { to: '/',              label: 'Home',         Icon: Home },
  { to: '/lessons',       label: 'Lessons',      Icon: BookOpen },
  { to: '/quiz',          label: 'Quiz',         Icon: HelpCircle },
  { to: '/speed',         label: 'Speed',        Icon: Zap },
  { to: '/url-sleuth',    label: 'URL Sleuth',   Icon: Link2 },
  { to: '/leaderboard',   label: 'Leaderboard',  Icon: Trophy },
  { to: '/achievements',  label: 'Badges',       Icon: Award },
];

export default function Navbar() {
  const { state, actions } = useGame();
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__logo"><AppLogo size={19} /></span>
          <span>Spot the Scam!</span>
        </Link>

        <div className="navlinks">
          {LINKS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => 'navlink' + (isActive ? ' navlink--active' : '')}
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label="Toggle theme"
            title="Toggle theme"
            onClick={actions.toggleDarkMode}
          >
            {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="icon-btn burger"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
            >
              {LINKS.map(({ to, label, Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => 'navlink' + (isActive ? ' navlink--active' : '')}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </NavLink>
              ))}
              <button
                className="navlink"
                onClick={() => { actions.resetAll(); setOpen(false); }}
              >
                <RotateCcw size={16} />
                <span>Reset Progress</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
