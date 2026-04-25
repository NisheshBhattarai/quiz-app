import React, { useEffect, useRef, useState } from 'react';

/**
 * Countdown timer with a ring UI. Calls onExpire when reaches 0.
 * Key change = reset. Use a `runId` prop as key to restart.
 */
export default function Timer({ seconds = 20, onExpire, paused = false }) {
  const [remaining, setRemaining] = useState(seconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    setRemaining(seconds);
    expiredRef.current = false;
  }, [seconds]);

  useEffect(() => {
    if (paused || expiredRef.current) return;
    if (remaining <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true;
        onExpire?.();
      }
      return;
    }
    const t = setTimeout(() => setRemaining((r) => Math.max(0, r - 0.1)), 100);
    return () => clearTimeout(t);
  }, [remaining, paused, onExpire]);

  const pct = Math.max(0, Math.min(100, (remaining / seconds) * 100));
  const cls = remaining / seconds < 0.25 ? 'danger' : remaining / seconds < 0.5 ? 'warn' : '';

  return (
    <div className={`timer-ring ${cls}`} style={{ '--p': pct }}>
      <span>{Math.ceil(remaining)}s</span>
    </div>
  );
}
