import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const MoodyBackdrop: React.FC<{ accent?: string }> = ({ accent = '#EC4899' }) => {
  const frame = useCurrentFrame();
  const shift = (frame * 1.1) % 90;
  const glow = 0.22 + 0.08 * Math.sin(frame * 0.08);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07060B',
        backgroundImage: `radial-gradient(circle at 50% 30%, ${accent}${Math.round(glow * 255)
          .toString(16)
          .padStart(2, '0')} 0%, transparent 62%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 90px 90px, 90px 90px',
        backgroundPosition: `0 0, ${shift}px ${shift}px, ${shift}px ${shift}px`,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    />
  );
};

/** Short 1: 7s Looped Savage/Nerdy WLW Dating Roast */
export const SavageRoastShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (d = 0) => spring({ frame: Math.max(0, frame - d), fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill>
      <MoodyBackdrop accent="#F43F5E" />
      <AbsoluteFill
        style={{
          padding: '180px 80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 44,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            padding: '12px 26px',
            borderRadius: 999,
            background: 'rgba(244, 63, 94, 0.16)',
            border: '2px solid #F43F5E',
            color: '#FDA4AF',
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: '0.08em',
            transform: `scale(${pop(0)})`,
          }}
        >
          NERDY WLW REALITY CHECK
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.12,
            color: '#FAFAFA',
            transform: `translateY(${(1 - pop(8)) * 50}px)`,
            opacity: pop(8),
          }}
        >
          how she’ll write you a <span style={{ color: '#F43F5E' }}>4-paragraph lore essay</span> on her favorite villain...
        </div>

        <div
          style={{
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.12,
            color: '#FDE68A',
            transform: `translateY(${(1 - pop(65)) * 50}px)`,
            opacity: pop(65),
          }}
        >
          and then ghost you for 3 business days.
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 36,
            fontWeight: 700,
            color: '#A1A1AA',
            opacity: pop(120),
          }}
        >
          (and somehow I’m still intrigued 💀)
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Short 2: 6s Rewatch-Loop WLW Media & BookTok List */
export const SapphicListShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    '01. Arcane — CaitVi (zero skips)',
    '02. The Body & Sterling Point',
    '03. She-Ra — Catradora',
    '04. The Owl House — Lumity',
    '05. Killing Eve (S1–S2 ONLY)',
  ];

  return (
    <AbsoluteFill>
      <MoodyBackdrop accent="#A855F7" />
      <AbsoluteFill
        style={{
          padding: '170px 76px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 32,
        }}
      >
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.12,
          }}
        >
          WLW media that <span style={{ color: '#C084FC' }}>permanently rewired</span> my brain:
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 18 }}>
          {items.map((item, idx) => {
            const s = spring({
              frame: Math.max(0, frame - (12 + idx * 14)),
              fps,
              config: { damping: 15, stiffness: 140 },
            });
            return (
              <div
                key={item}
                style={{
                  padding: '26px 32px',
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.06)',
                  border: '2px solid rgba(192,132,252,0.4)',
                  color: '#F5F3FF',
                  fontSize: 42,
                  fontWeight: 800,
                  transform: `translateX(${(1 - s) * 80}px)`,
                  opacity: s,
                }}
              >
                {item}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 34,
            fontWeight: 700,
            color: '#D8B4FE',
          }}
        >
          comment the one I missed 👀
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Short 3: 12s Weekly WLW Shopping & Holiday Gift Guide Reel */
const SHOP_ITEMS = [
  { num: '01', title: 'Heavyweight Silver Carabiner Chain', vibe: 'Instant sapphic staple · ~$18', color: '#38BDF8' },
  { num: '02', title: 'Chunky Signet + Thumb Ring Stack', vibe: 'Tarnish-free stainless · ~$22', color: '#F472B6' },
  { num: '03', title: 'Oversized Washed Graphic Hoodie', vibe: 'Steal-her-hoodie energy · ~$38', color: '#A78BFA' },
  { num: '04', title: 'Warm Amber Crescent Moon Lamp', vibe: 'Late-night lore room glow · ~$26', color: '#FBBF24' },
];

export const WeeklyShoppingShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <MoodyBackdrop accent="#38BDF8" />

      {/* 0-3s Hook */}
      <Sequence from={0} durationInFrames={85}>
        <AbsoluteFill
          style={{
            padding: '180px 80px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '12px 26px',
              borderRadius: 999,
              background: 'rgba(56, 189, 248, 0.16)',
              border: '2px solid #38BDF8',
              color: '#7DD3FC',
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            WEEKLY WLW FINDS · VOL. 1
          </div>
          <div style={{ fontSize: 84, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.08 }}>
            Coolest <span style={{ color: '#38BDF8' }}>sapphic aesthetic</span> finds under $40
          </div>
          <div style={{ fontSize: 38, fontWeight: 600, color: '#A1A1AA' }}>
            (save this before holiday shipping closes)
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 4 Rapid Product Cards (2.2s each) */}
      {SHOP_ITEMS.map((item, idx) => {
        const start = 85 + idx * 68;
        return (
          <Sequence key={item.num} from={start} durationInFrames={68}>
            <ProductCard item={item} />
          </Sequence>
        );
      })}

      {/* Bottom progress bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 12,
          width: `${interpolate(frame, [0, 360], [0, 100])}%`,
          background: 'linear-gradient(90deg, #38BDF8, #EC4899)',
        }}
      />
    </AbsoluteFill>
  );
};

const ProductCard: React.FC<{ item: (typeof SHOP_ITEMS)[number] }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 135 } });
  return (
    <AbsoluteFill
      style={{
        padding: '220px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          padding: '64px 52px',
          borderRadius: 32,
          background: 'rgba(255,255,255,0.06)',
          border: `3px solid ${item.color}`,
          transform: `scale(${0.86 + 0.14 * s})`,
          opacity: s,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <div style={{ fontSize: 38, fontWeight: 900, color: item.color }}>FIND #{item.num}</div>
        <div style={{ fontSize: 70, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.1 }}>
          {item.title}
        </div>
        <div style={{ fontSize: 40, fontWeight: 700, color: '#D4D4D8' }}>{item.vibe}</div>
        <div
          style={{
            marginTop: 18,
            alignSelf: 'flex-start',
            padding: '14px 28px',
            borderRadius: 14,
            background: item.color,
            color: '#07060B',
            fontSize: 30,
            fontWeight: 900,
          }}
        >
          LINK IN BIO / SHOP TAB →
        </div>
      </div>
    </AbsoluteFill>
  );
};
