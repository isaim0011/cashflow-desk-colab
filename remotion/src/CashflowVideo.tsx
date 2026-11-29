import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BEATS, type StoryBeat } from './beats';
import { SceneVisual } from './SceneVisuals';

const FPS = 30;
const LAST_BEAT = BEATS[BEATS.length - 1];
export const TOTAL_FRAMES = Math.ceil((LAST_BEAT.startSeconds + LAST_BEAT.durationSeconds + 0.6) * FPS);

interface TimedWord {
  word: string;
  start: number;
  end: number;
}

const WordSyncedCaption: React.FC<{
  words: TimedWord[];
  fallbackText: string;
  beatStartSec: number;
  beatDurationSec: number;
}> = ({ words, fallbackText, beatStartSec, beatDurationSec }) => {
  const frame = useCurrentFrame();
  const absSec = beatStartSec + frame / FPS;

  // Filter words belonging to this beat window
  const beatWords = words.filter(
    (w) => w.start >= beatStartSec - 0.15 && w.start < beatStartSec + beatDurationSec + 0.1
  );

  if (beatWords.length > 0) {
    let activeIdx = beatWords.findIndex((w) => absSec >= w.start && absSec <= w.end + 0.08);
    if (activeIdx === -1) {
      activeIdx = beatWords.reduce((acc, w, idx) => (absSec >= w.start ? idx : acc), 0);
    }
    const windowSize = 8;
    const chunkStart = Math.floor(activeIdx / windowSize) * windowSize;
    const visible = beatWords.slice(chunkStart, chunkStart + windowSize);

    return (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          padding: '15px 28px',
          borderRadius: 16,
          background: 'rgba(7, 11, 9, 0.88)',
          border: '1px solid rgba(16, 185, 129, 0.34)',
          maxWidth: 1460,
        }}
      >
        {visible.map((w, idx) => {
          const globalIdx = chunkStart + idx;
          const isCurrent = globalIdx === activeIdx;
          return (
            <span
              key={`${globalIdx}-${w.word}`}
              style={{
                fontSize: 34,
                fontWeight: isCurrent ? 900 : 600,
                color: isCurrent ? '#34D399' : '#F6F2E9',
                transform: isCurrent ? 'scale(1.07)' : 'scale(1)',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    );
  }

  // Fallback linear word window if words.json not present
  const tokens = fallbackText.split(' ');
  const activeIdx = Math.min(
    tokens.length - 1,
    Math.floor(((frame / FPS) / Math.max(0.5, beatDurationSec)) * tokens.length)
  );
  const windowSize = 8;
  const chunkStart = Math.floor(activeIdx / windowSize) * windowSize;
  const visible = tokens.slice(chunkStart, chunkStart + windowSize);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px',
        padding: '15px 28px',
        borderRadius: 16,
        background: 'rgba(7, 11, 9, 0.88)',
        border: '1px solid rgba(16, 185, 129, 0.34)',
        maxWidth: 1460,
      }}
    >
      {visible.map((word, idx) => {
        const globalIdx = chunkStart + idx;
        const isCurrent = globalIdx === activeIdx;
        return (
          <span
            key={`${globalIdx}-${word}`}
            style={{
              fontSize: 34,
              fontWeight: isCurrent ? 900 : 600,
              color: isCurrent ? '#34D399' : '#F6F2E9',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const BeatScene: React.FC<{
  beat: StoryBeat;
  durationFrames: number;
  words: TimedWord[];
}> = ({ beat, durationFrames, words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationFrames - 9), durationFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isRuleCard = beat.tag.startsWith('RULE');

  return (
    <AbsoluteFill
      style={{
        opacity: enter * fadeOut,
        padding: '54px 90px 44px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Beat transition SFX */}
      <Audio src={staticFile(isRuleCard ? 'chime.wav' : 'whoosh.wav')} volume={isRuleCard ? 0.22 : 0.26} />

      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            background: isRuleCard ? 'rgba(245, 158, 11, 0.16)' : 'rgba(16, 185, 129, 0.14)',
            border: isRuleCard
              ? '1px solid rgba(245, 158, 11, 0.45)'
              : '1px solid rgba(16, 185, 129, 0.4)',
            color: isRuleCard ? '#FBBF24' : '#34D399',
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: '0.08em',
          }}
        >
          {beat.tag}
        </div>
        <div style={{ color: '#9CA3AF', fontSize: 20, fontWeight: 700, letterSpacing: '0.12em' }}>
          CASHFLOW DESK
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          textAlign: 'center',
          fontSize: 62,
          fontWeight: 900,
          color: '#F6F2E9',
          letterSpacing: '-0.02em',
          transform: `translateY(${(1 - enter) * 24}px)`,
        }}
      >
        {beat.headline}
      </div>

      {/* Custom Spring-Physics SVG Diagram */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 0 }}>
        <div style={{ width: '100%', maxWidth: 1040, height: 520 }}>
          <SceneVisual visual={beat.visual} />
        </div>
      </div>

      {/* Exact Whisper Word-Synced Captions */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <WordSyncedCaption
          words={words}
          fallbackText={beat.caption}
          beatStartSec={beat.startSeconds}
          beatDurationSec={beat.durationSeconds}
        />
      </div>
    </AbsoluteFill>
  );
};

export const CashflowVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const [words, setWords] = useState<TimedWord[]>([]);
  const [handle] = useState(() => delayRender('Loading word timestamps'));

  useEffect(() => {
    fetch(staticFile('words.json'))
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setWords(data);
        continueRender(handle);
      })
      .catch(() => {
        continueRender(handle);
      });
  }, [handle]);

  const gridShift = (frame * 0.6) % 80;
  const progressPct = (frame / TOTAL_FRAMES) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B09',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Subtle animated architectural grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(16,185,129,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.06) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: `${gridShift}px ${gridShift}px`,
        }}
      />

      {/* ElevenLabs Studio Narration + Subtle Ambient Documentary Bed */}
      <Audio src={staticFile('voiceover.mp3')} volume={1.0} />
      <Audio src={staticFile('ambient.wav')} volume={0.11} loop />

      {/* 12 Time-Locked Animated Scenes */}
      {BEATS.map((beat) => {
        const from = Math.round(beat.startSeconds * FPS);
        const durationInFrames = Math.max(30, Math.round(beat.durationSeconds * FPS));
        return (
          <Sequence key={beat.index} from={from} durationInFrames={durationInFrames}>
            <BeatScene beat={beat} durationFrames={durationInFrames} words={words} />
          </Sequence>
        );
      })}

      {/* Bottom Progress Rail */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 6,
          width: `${progressPct}%`,
          background: 'linear-gradient(90deg, #10B981, #F59E0B)',
        }}
      />
    </AbsoluteFill>
  );
};
