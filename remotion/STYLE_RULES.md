# Cashflow Desk — Channel Visual & Audio Style Rules (Prompt 7)

## Visual Aesthetic
- **Theme:** Minimalist dark-editorial motion graphics (inspired by Bradikinin + Wall Street Journal + Vox).
- **Palette:** Deep obsidian charcoal (`#070B09`), warm ivory ink (`#F6F2E9`), emerald positive (`#10B981`), crimson danger (`#EF4444`), gold vault/milestone (`#F59E0B`).
- **Background:** Subtle drifting 80px architectural grid (`rgba(16,185,129,0.06)`) with clean bottom gradient progress rail.

## Motion & Pacing Rules
- **Frame Rate & Resolution:** `1920×1080` at `30fps` (Remotion 4.x).
- **Zero Static Frames:** Every scene uses `spring()` entrance physics (`damping: 14–16, stiffness: 120`) and continuous `interpolate()` motion (bars growing/draining, clocks spinning, splines self-drawing, droplets falling, radar rings pulsing).
- **Word-Level Kinetic Captions:** Transcribe `voiceover.mp3` with `faster-whisper` (`word_timestamps=True`) into `public/words.json`. Highlight the exact active spoken word in bright emerald (`#34D399`) inside a clean 8-word rolling bar at the bottom.

## Sound Design
- **Voiceover:** ElevenLabs studio narrator (`Brian — Deep, Resonant and Comforting`), normalized cleanly at `0 dB` lead level.
- **Transitions (SFX):** Soft filtered sub-whoosh (`whoosh.wav`, volume `0.26`) on every scene change + warm harmonic chime (`chime.wav`, volume `0.20`) on numbered CFO rule cards.
- **Music Bed:** Warm, unobtrusive low-frequency ambient documentary pad (`ambient.wav`, volume `0.10`, zero harsh >8 kHz transients) looping under the narration.
