import React from 'react';

export default function ProgressBar({ value, max = 100 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="progress" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} role="progressbar">
      <div style={{ width: `${pct}%` }} />
    </div>
  );
}
