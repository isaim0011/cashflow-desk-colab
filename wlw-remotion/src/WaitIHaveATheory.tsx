import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Post #01: "wait, i have a theory"
 * Dark, clever, nerdy, SFW WLW text-message sketch -> cinema letterbox reveal.
 * Palette: obsidian (#07060B), charcoal (#12101A), deep plum (#22122E),
 * muted violet (#7C3AED), restrained silver (#E2E8F0).
 * 100% original motion graphics & typography — clean master for native TikTok/Shorts sound picker.
 */

const DarkPlumCanvas: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.45) % 100;
  const glowOpacity = 0.24 + 0.06 * Math.sin(frame * 0.05);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07060B',
        backgroundImage: `
          radial-gradient(circle at 50% 34%, rgba(88, 28, 135, ${glowOpacity.toFixed(2)}) 0%, rgba(15, 23, 42, 0.35) 45%, rgba(7, 6, 11, 1) 82%),
          linear-gradient(to right, rgba(226, 232, 240, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(226, 232, 240, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 100px 100px, 100px 100px',
        backgroundPosition: `0 0, ${drift}px ${drift}px, ${drift}px ${drift}px`,
      }}
    />
  );
};

export const WaitIHaveATheoryShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = (delay = 0) =>
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 16, stiffness: 130 },
    });

  // Cinema 2.39:1 letterbox bars glide in smoothly at beat 3 (frame 162 = 5.4s)
  const cinemaProgress = spring({
    frame: Math.max(0, frame - 162),
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const barHeight = interpolate(cinemaProgress, [0, 1], [0, 290]);

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        color: '#F1F5F9',
      }}
    >
      <DarkPlumCanvas />

      {/* BEAT 1 & 2 (0.0s - 5.4s): Tactile dark-mode chat notification + immediate DND reaction */}
      <Sequence from={0} durationInFrames={164}>
        <AbsoluteFill
          style={{
            padding: '320px 88px 340px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 36,
          }}
        >
          {/* Timestamp micro-header */}
          <div
            style={{
              textAlign: 'center',
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: '#94A3B8',
              opacity: pop(0),
            }}
          >
            11:47 PM · MESSAGES
          </div>

          {/* Incoming dark-plum glass message bubble */}
          <div
            style={{
              padding: '36px 42px',
              borderRadius: '28px 28px 28px 8px',
              background: 'rgba(34, 18, 46, 0.82)',
              border: '2px solid rgba(226, 232, 240, 0.22)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
              transform: `translateY(${(1 - pop(4)) * 36}px) scale(${0.94 + 0.06 * pop(4)})`,
              opacity: pop(4),
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#C4B5FD',
                letterSpacing: '0.06em',
                marginBottom: 12,
              }}
            >
              her
            </div>
            <div style={{ fontSize: 56, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.15 }}>
              “wait, i have a theory”
            </div>
          </div>

          {/* Animated typing dots + dry internal reaction list */}
          <Sequence from={72} durationInFrames={92}>
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                paddingLeft: 12,
              }}
            >
              {[
                { text: 'puts phone on do not disturb', d: 0 },
                { text: 'cancels the rest of the evening', d: 18 },
                { text: 'opens notes app like a detective', d: 36 },
              ].map((line) => {
                const s = spring({
                  frame: Math.max(0, frame - 72 - line.d),
                  fps,
                  config: { damping: 16, stiffness: 140 },
                });
                return (
                  <div
                    key={line.text}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      opacity: s,
                      transform: `translateX(${(1 - s) * 28}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 999,
                        background: '#CBD5E1',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 38, fontWeight: 600, color: '#CBD5E1' }}>
                      {line.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* BEAT 3 (5.4s - 9.0s): Season finale editorial reveal */}
      <Sequence from={162} durationInFrames={108}>
        <AbsoluteFill
          style={{
            padding: '0 96px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 28,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: '#A78BFA',
              opacity: pop(166),
            }}
          >
            NOW PLAYING · 4K DOLBY
          </div>
          <div
            style={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontStyle: 'italic',
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#F8FAFC',
              transform: `translateY(${(1 - pop(170)) * 28}px)`,
              opacity: pop(170),
            }}
          >
            suddenly i’m paying attention like it’s a season finale.
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* BEAT 4 (9.0s - 12.0s): Dry closing punchline */}
      <Sequence from={270} durationInFrames={90}>
        <AbsoluteFill
          style={{
            padding: '0 96px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.22,
              color: '#E2E8F0',
              opacity: pop(274),
              transform: `scale(${0.95 + 0.05 * pop(274)})`,
            }}
          >
            episode 1 of me pretending this isn’t flirting.
          </div>
          <div
            style={{
              width: 96,
              height: 3,
              background: '#A78BFA',
              opacity: pop(288),
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Cinema letterbox bars */}
      {barHeight > 1 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: barHeight,
              background: '#030305',
              borderBottom: '1px solid rgba(226, 232, 240, 0.14)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: barHeight,
              background: '#030305',
              borderTop: '1px solid rgba(226, 232, 240, 0.14)',
            }}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
