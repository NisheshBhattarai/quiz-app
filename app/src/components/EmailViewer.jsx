import React, { useMemo, useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

/**
 * Renders an email with inline clickable/hoverable red-flag markers.
 * Body segments support a marker syntax: [FLAG:id]text[/FLAG].
 *
 * Props:
 *   email: scenario.email
 *   mode: 'hunt' | 'view'  (hunt: click to reveal and count found; view: always shown)
 *   onFlagFound(id): callback when a flag is first clicked
 *   highlightSender: boolean — if true, mark the sender as a red flag too
 */
export default function EmailViewer({ email, mode = 'view', onFlagFound, highlightSender = false }) {
  const [found, setFound] = useState(new Set());

  const handleFlag = (id) => {
    if (mode !== 'hunt') return;
    if (found.has(id)) return;
    const next = new Set(found);
    next.add(id);
    setFound(next);
    onFlagFound?.(id, next);
  };

  const renderSegment = (text, i) => {
    const parts = splitFlags(text);
    return parts.map((p, j) => {
      if (p.type === 'text') return <span key={`${i}-${j}`}>{p.text}</span>;
      const meta = email.flags?.[p.id];
      const isFound = found.has(p.id);
      const showTooltip = mode === 'view' || isFound;
      return (
        <span
          key={`${i}-${j}`}
          className={`flag${isFound ? ' found' : ''}`}
          onClick={() => handleFlag(p.id)}
          tabIndex={0}
          role="button"
          aria-label={meta ? `Red flag: ${meta.title}` : 'Red flag'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFlag(p.id);
            }
          }}
        >
          {p.text}
          {meta && showTooltip && (
            <span className="flag__tooltip">
              <strong className="flag__tooltip-title"><ShieldAlert size={13} /> {meta.title}</strong>
              <div style={{ marginTop: 4 }}>{meta.detail}</div>
            </span>
          )}
        </span>
      );
    });
  };

  return (
    <div className="email">
      <div className="email__toolbar">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="title">Inbox — 1 message</span>
      </div>
      <div className="email__meta">
        <div className="email__subject">
          {email.subject}
          {highlightSender && email.sender && (
            <span className="email__sender-badge" style={{ background: '#fee2e2', color: '#b91c1c' }}>
              <ShieldAlert size={12} /> Suspicious
            </span>
          )}
          {!highlightSender && email.senderBadge && (
            <span className="email__sender-badge">
              {email.senderBadge === 'Verified' ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
              {email.senderBadge}
            </span>
          )}
        </div>
        <div className="email__row">
          <span className="k">From:</span>
          <span className="v">
            {email.from}{' '}
            {mode === 'view' && email.sender ? (
              <span className="flag found" style={{ marginLeft: 4 }}>
                &lt;{email.fromAddress}&gt;
                <span className="flag__tooltip">
                  <strong className="flag__tooltip-title"><ShieldAlert size={13} /> {email.sender.title}</strong>
                  <div style={{ marginTop: 4 }}>{email.sender.detail}</div>
                </span>
              </span>
            ) : mode === 'hunt' && email.sender ? (
              <span
                className={`flag${found.has('_sender') ? ' found' : ''}`}
                style={{ marginLeft: 4 }}
                onClick={() => handleFlag('_sender')}
                role="button"
                tabIndex={0}
              >
                &lt;{email.fromAddress}&gt;
                {found.has('_sender') && (
                  <span className="flag__tooltip">
                    <strong className="flag__tooltip-title"><ShieldAlert size={13} /> {email.sender.title}</strong>
                    <div style={{ marginTop: 4 }}>{email.sender.detail}</div>
                  </span>
                )}
              </span>
            ) : (
              <>&lt;{email.fromAddress}&gt;</>
            )}
          </span>
        </div>
        <div className="email__row">
          <span className="k">To:</span>
          <span className="v">{email.to}</span>
        </div>
        <div className="email__row">
          <span className="k">Date:</span>
          <span className="v">{email.date}</span>
        </div>
      </div>
      <div className="email__body">
        {email.body.map((seg, i) => {
          if (seg.style === 'button') {
            return (
              <p key={i} style={{ textAlign: 'center', margin: '18px 0' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '10px 20px',
                    background: 'linear-gradient(135deg, #1d4ed8, #1e40af)',
                    color: '#fff',
                    borderRadius: 8,
                    fontWeight: 700,
                  }}
                >
                  {renderSegment(seg.text, i)}
                </span>
              </p>
            );
          }
          if (seg.style === 'signature') {
            return <p key={i} className="signature" style={{ whiteSpace: 'pre-wrap' }}>{renderSegment(seg.text, i)}</p>;
          }
          return <p key={i} style={{ whiteSpace: 'pre-wrap' }}>{renderSegment(seg.text, i)}</p>;
        })}
      </div>
    </div>
  );
}

/**
 * Split a string containing [FLAG:id]text[/FLAG] markers into segments.
 */
function splitFlags(text) {
  const rx = /\[FLAG:([a-zA-Z0-9_-]+)\](.*?)\[\/FLAG\]/gs;
  const parts = [];
  let lastIndex = 0;
  let m;
  while ((m = rx.exec(text)) !== null) {
    if (m.index > lastIndex) parts.push({ type: 'text', text: text.slice(lastIndex, m.index) });
    parts.push({ type: 'flag', id: m[1], text: m[2] });
    lastIndex = rx.lastIndex;
  }
  if (lastIndex < text.length) parts.push({ type: 'text', text: text.slice(lastIndex) });
  return parts;
}

// Count flags in an email (used to compute completion for red-flag hunt).
export function countFlags(email) {
  let n = email.sender ? 1 : 0;
  for (const seg of email.body) {
    const matches = seg.text.matchAll(/\[FLAG:([a-zA-Z0-9_-]+)\]/g);
    for (const _ of matches) n++;
  }
  return n;
}
