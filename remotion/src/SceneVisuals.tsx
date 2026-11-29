import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { StoryBeat } from './beats';

export const SceneVisual: React.FC<{ visual: StoryBeat['visual'] }> = ({ visual }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = (delay = 0) =>
    spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14, stiffness: 120 } });

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  if (visual === 'paradox') {
    const profitH = interpolate(pop(6), [0, 1], [0, 320]);
    const cashH = interpolate(pop(28), [0, 1], [190, 44]);
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <rect x="60" y="390" width="700" height="4" rx="2" fill="#263B32" />
        {/* Tall green Profit bar */}
        <rect x="170" y={390 - profitH} width="160" height={profitH} rx="14" fill="#10B981" />
        <text x="250" y={365 - profitH} textAnchor="middle" fill="#34D399" fontSize="34" fontWeight="800">
          $184,000
        </text>
        <text x="250" y="432" textAnchor="middle" fill="#9CA3AF" fontSize="22" fontWeight="700">
          P&amp;L PROFIT
        </text>

        {/* Draining red Cash bar */}
        <rect x="490" y={390 - cashH} width="160" height={cashH} rx="14" fill="#EF4444" />
        <text x="570" y={365 - cashH} textAnchor="middle" fill="#FCA5A5" fontSize="34" fontWeight="800">
          $4,200
        </text>
        <text x="570" y="432" textAnchor="middle" fill="#9CA3AF" fontSize="22" fontWeight="700">
          BANK CASH
        </text>

        {/* Warning pulse */}
        <circle cx="570" cy="210" r={36 + pulse * 10} fill="rgba(239,68,68,0.18)" />
        <circle cx="570" cy="210" r="28" fill="#EF4444" />
        <text x="570" y="221" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="900">
          !
        </text>
      </svg>
    );
  }

  if (visual === 'consulting') {
    const s1 = pop(5);
    const s2 = pop(35);
    const angle = interpolate(frame, [20, 120], [0, 360], { extrapolateRight: 'clamp' });
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <g transform={`translate(70, 90) scale(${0.8 + 0.2 * s1})`} opacity={s1}>
          <rect width="310" height="250" rx="20" fill="#102920" stroke="#10B981" strokeWidth="3" />
          <text x="30" y="55" fill="#9CA3AF" fontSize="20" fontWeight="700">INVOICE SENT</text>
          <text x="30" y="120" fill="#34D399" fontSize="54" fontWeight="900">+$20,000</text>
          <rect x="30" y="155" width="170" height="44" rx="10" fill="#1B3B2F" />
          <text x="115" y="185" textAnchor="middle" fill="#F59E0B" fontSize="22" fontWeight="800">NET-60 DAYS</text>
        </g>

        {/* Spinning clock */}
        <g transform="translate(410, 215)">
          <circle r="44" fill="#16221D" stroke="#F59E0B" strokeWidth="3" />
          <line
            x1="0"
            y1="0"
            x2={Math.sin((angle * Math.PI) / 180) * 28}
            y2={-Math.cos((angle * Math.PI) / 180) * 28}
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        <g transform={`translate(475, 90) scale(${0.8 + 0.2 * s2})`} opacity={s2}>
          <rect width="290" height="250" rx="20" fill="#2A1215" stroke="#EF4444" strokeWidth="3" />
          <text x="30" y="55" fill="#FCA5A5" fontSize="20" fontWeight="700">PAYROLL NEXT WEEK</text>
          <text x="30" y="120" fill="#EF4444" fontSize="54" fontWeight="900">-$6,000</text>
          <text x="30" y="185" fill="#E5E7EB" fontSize="22" fontWeight="600">Due in 7 days</text>
        </g>
      </svg>
    );
  }

  if (visual === 'tax_vault') {
    const lockBounce = pop(30);
    const barOp = interpolate(pop(8), [0, 1], [0, 420]);
    const barTax = interpolate(pop(20), [0, 1], [0, 210]);
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <text x="80" y="95" fill="#9CA3AF" fontSize="22" fontWeight="700">OPERATING ACCOUNT (70%)</text>
        <rect x="80" y="115" width="660" height="58" rx="14" fill="#13251E" />
        <rect x="80" y="115" width={barOp} height="58" rx="14" fill="#10B981" />

        <text x="80" y="245" fill="#F59E0B" fontSize="22" fontWeight="700">SEPARATE TAX VAULT (30% · LOCKED)</text>
        <rect x="80" y="265" width="660" height="58" rx="14" fill="#1E1A10" />
        <rect x="80" y="265" width={barTax} height="58" rx="14" fill="#F59E0B" />

        <g transform={`translate(640, 294) scale(${lockBounce})`}>
          <circle r="48" fill="#F59E0B" />
          <rect x="-18" y="-4" width="36" height="28" rx="6" fill="#090D0B" />
          <path d="M -11 -4 V -14 A 11 11 0 0 1 11 -14 V -4" fill="none" stroke="#090D0B" strokeWidth="5" />
        </g>
      </svg>
    );
  }

  if (visual === 'forecast') {
    const drawProgress = interpolate(frame, [8, 90], [0, 1], { extrapolateRight: 'clamp' });
    const pts = [
      [80, 180], [140, 165], [200, 190], [260, 170], [320, 210],
      [380, 250], [440, 310], [500, 355], [560, 295], [620, 240],
      [680, 195], [740, 160],
    ];
    const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
    const dashLen = 1100;
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <line x1="60" y1="330" x2="760" y2="330" stroke="#EF4444" strokeDasharray="8 8" strokeWidth="2" />
        <text x="755" y="320" textAnchor="end" fill="#FCA5A5" fontSize="18" fontWeight="700">DANGER FLOOR</text>
        <path
          d={pathD}
          fill="none"
          stroke="#10B981"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={dashLen}
          strokeDashoffset={dashLen * (1 - drawProgress)}
        />
        {drawProgress > 0.65 && (
          <g>
            <circle cx="500" cy="355" r={18 + pulse * 14} fill="rgba(245,158,11,0.28)" />
            <circle cx="500" cy="355" r="10" fill="#F59E0B" />
            <text x="500" y="410" textAnchor="middle" fill="#F59E0B" fontSize="22" fontWeight="800">
              WEEK 8 DIP SPOTTED EARLY
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (visual === 'leaks') {
    const level = interpolate(frame, [0, 160], [250, 110], { extrapolateRight: 'clamp' });
    const dropY = (offset: number) => 310 + ((frame * 4 + offset) % 95);
    const labels = ['Unused SaaS', 'Overtime Creep', 'Delivery Fees'];
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <rect x="170" y="50" width="480" height="250" rx="22" fill="#0F1D17" stroke="#2D4A3E" strokeWidth="4" />
        <rect x="174" y={300 - level} width="472" height={level - 4} rx="18" fill="rgba(16,185,129,0.35)" />
        <text x="410" y="180" textAnchor="middle" fill="#F6F2E9" fontSize="34" fontWeight="800">
          BANK BALANCE
        </text>
        {[260, 410, 560].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={dropY(i * 35)} r="9" fill="#EF4444" />
            <text x={cx} y="435" textAnchor="middle" fill="#FCA5A5" fontSize="20" fontWeight="700">
              {labels[i]}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (visual === 'triage') {
    const cols = [
      { title: 'ESSENTIAL', color: '#10B981', sub: 'Keep', x: 60, delay: 5 },
      { title: 'PRODUCTIVE', color: '#38BDF8', sub: 'Measure ROI', x: 300, delay: 20 },
      { title: 'QUESTIONABLE', color: '#EF4444', sub: 'Cut Today', x: 540, delay: 35 },
    ];
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        {cols.map((c) => {
          const s = pop(c.delay);
          return (
            <g key={c.title} transform={`translate(${c.x}, ${130 - s * 40})`} opacity={s}>
              <rect width="220" height="270" rx="18" fill="#101B16" stroke={c.color} strokeWidth="3" />
              <text x="110" y="65" textAnchor="middle" fill={c.color} fontSize="22" fontWeight="800">
                {c.title}
              </text>
              <text x="110" y="160" textAnchor="middle" fill="#F6F2E9" fontSize="26" fontWeight="700">
                {c.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (visual === 'timing') {
    const shrink = interpolate(pop(25), [0, 1], [620, 160]);
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <text x="90" y="110" fill="#FCA5A5" fontSize="24" fontWeight="700">OLD CYCLE: 60-DAY CLIENT WAIT</text>
        <rect x="90" y="130" width="620" height="54" rx="12" fill="rgba(239,68,68,0.28)" stroke="#EF4444" strokeWidth="2" />

        <text x="90" y="260" fill="#34D399" fontSize="24" fontWeight="700">NEW CYCLE: 50% UPFRONT + NET-7</text>
        <rect x="90" y="280" width={shrink} height="54" rx="12" fill="#10B981" />
        <text x={110 + shrink} y="315" fill="#F6F2E9" fontSize="24" fontWeight="800">
          53 DAYS FASTER
        </text>
      </svg>
    );
  }

  if (visual === 'agency') {
    const items = [
      { label: 'Taxes', val: '-$24K', w: 180, color: '#F59E0B', d: 15 },
      { label: 'Payroll', val: '-$35K', w: 260, color: '#EF4444', d: 30 },
      { label: 'Insurance', val: '-$12K', w: 100, color: '#FB7185', d: 45 },
      { label: 'TRUE FREE CASH', val: '$9K', w: 80, color: '#10B981', d: 65 },
    ];
    let x = 90;
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <text x="410" y="105" textAnchor="middle" fill="#F6F2E9" fontSize="56" fontWeight="900">
          $80,000 IN BANK
        </text>
        {items.map((it) => {
          const curX = x;
          x += it.w + 8;
          const s = pop(it.d);
          return (
            <g key={it.label} opacity={s}>
              <rect x={curX} y="185" width={it.w * s} height="96" rx="12" fill={it.color} />
              <text x={curX + it.w / 2} y="320" textAnchor="middle" fill="#F6F2E9" fontSize="20" fontWeight="800">
                {it.val}
              </text>
              <text x={curX + it.w / 2} y="350" textAnchor="middle" fill="#9CA3AF" fontSize="16" fontWeight="600">
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (visual === 'owner_pay') {
    const p = pop(15);
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        <text x="90" y="105" fill="#9CA3AF" fontSize="22" fontWeight="700">STEADY BI-WEEKLY OWNER SALARY</text>
        <line x1="90" y1="180" x2={90 + 640 * p} y2="180" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
        {[170, 330, 490, 650].map((cx, i) => (
          <circle key={cx} cx={cx} cy="180" r={12 * pop(10 + i * 10)} fill="#34D399" />
        ))}
        <g transform={`translate(240, 260) scale(${pop(40)})`}>
          <rect width="340" height="104" rx="18" fill="#1C1910" stroke="#F59E0B" strokeWidth="3" />
          <text x="170" y="45" textAnchor="middle" fill="#F59E0B" fontSize="20" fontWeight="700">QUARTERLY BONUS</text>
          <text x="170" y="82" textAnchor="middle" fill="#F6F2E9" fontSize="28" fontWeight="900">SURPLUS PROFIT ONLY</text>
        </g>
      </svg>
    );
  }

  if (visual === 'firewall') {
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        {['MONTH 1', 'MONTH 2', 'MONTH 3'].map((m, i) => {
          const s = pop(10 + i * 16);
          return (
            <g key={m} transform={`translate(${120 + i * 200}, ${140 + (1 - s) * 60})`} opacity={s}>
              <rect width="175" height="190" rx="18" fill="#0F2A21" stroke="#10B981" strokeWidth="3" />
              <text x="87" y="105" textAnchor="middle" fill="#34D399" fontSize="26" fontWeight="900">
                {m}
              </text>
            </g>
          );
        })}
        <text x="410" y="395" textAnchor="middle" fill="#F6F2E9" fontSize="26" fontWeight="800">
          90-DAY CASH FIREWALL = DECISION TIME
        </text>
      </svg>
    );
  }

  if (visual === 'friday_audit') {
    const boxes = [
      '1. Operating Cash',
      '2. Tax Vault Balance',
      '3. Overdue Invoices',
      '4. Next 4 Weeks Bills',
    ];
    return (
      <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
        {boxes.map((b, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const s = pop(8 + i * 14);
          return (
            <g key={b} transform={`translate(${90 + col * 330}, ${85 + row * 155}) scale(${0.85 + 0.15 * s})`} opacity={s}>
              <rect width="300" height="125" rx="18" fill="#10251D" stroke="#10B981" strokeWidth="2.5" />
              <circle cx="44" cy="62" r="18" fill="#10B981" />
              <text x="44" y="69" textAnchor="middle" fill="#090D0B" fontSize="22" fontWeight="900">✓</text>
              <text x="78" y="69" fill="#F6F2E9" fontSize="22" fontWeight="700">{b}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  // Outro manifesto
  const s1 = pop(6);
  const s2 = pop(28);
  return (
    <svg viewBox="0 0 820 460" style={{ width: '100%', height: '100%' }}>
      <text x="410" y="160" textAnchor="middle" fill="#9CA3AF" fontSize="42" fontWeight="700" opacity={s1}>
        PROFIT IS AN OPINION.
      </text>
      <text x="410" y="255" textAnchor="middle" fill="#10B981" fontSize="64" fontWeight="900" opacity={s2}>
        CASH IS CONTROL.
      </text>
      <g transform={`translate(250, 315) scale(${pop(45)})`}>
        <rect width="320" height="66" rx="33" fill="#F59E0B" />
        <text x="160" y="42" textAnchor="middle" fill="#090D0B" fontSize="24" fontWeight="900">
          SUBSCRIBE · CASHFLOW DESK
        </text>
      </g>
    </svg>
  );
};
