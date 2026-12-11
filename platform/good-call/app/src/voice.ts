// Read aloud, as on the website (apps/good-call/src/scripts/voice.ts), in one of two
// voices (the reading setting "Read-aloud voice"):
//
// - Natural (the default): the clips the website recorded in advance, played back to
//   back from the website, with a short pause between sentences and a longer one
//   between pieces. Nothing is made on the device and nothing about the learner is sent.
// - Device: the phone's own voice. Also used when the clips can't be played (offline),
//   so a step is never read half in one voice and half in another.

import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useSyncExternalStore } from 'react';
import { catalogue } from './content';
import type { Speech as Script } from './content-types';

export type VoiceStatus = 'idle' | 'preparing' | 'speaking';

const PAUSE_SENTENCE = 160;
const PAUSE_PIECE = 450;
/** How long to wait for a clip before reading with the device's voice instead. */
const CLIP_TIMEOUT = 8000;

let status: VoiceStatus = 'idle';
const listeners = new Set<() => void>();
function setStatus(next: VoiceStatus) {
  status = next;
  listeners.forEach((l) => l());
}

export function useVoiceStatus(): VoiceStatus {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => status,
    () => status,
  );
}

let run = 0;
let player: AudioPlayer | null = null;
let audioReady = false;

async function getPlayer(): Promise<AudioPlayer> {
  if (!audioReady) {
    audioReady = true;
    // Plays with the ringer on silent, like a video: the device's voice does too.
    await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'duckOthers', shouldPlayInBackground: false }).catch(() => undefined);
  }
  player ??= createAudioPlayer(null);
  return player;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Plays one clip to its end. Rejects if it won't load or play. */
function playClip(p: AudioPlayer, id: string, mine: number): Promise<void> {
  return new Promise((resolve, reject) => {
    let started = false;
    let finished = false;
    const done = (error?: Error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      sub.remove();
      if (error) reject(error);
      else resolve();
    };
    const timer = setTimeout(() => !started && done(new Error(`Clip ${id} took too long`)), CLIP_TIMEOUT);
    const sub = p.addListener('playbackStatusUpdate', (s) => {
      if (mine !== run) return done();
      if (s.playing && !started) {
        started = true;
        if (status !== 'speaking') setStatus('speaking');
      }
      if (s.didJustFinish) done();
      // A clip that fails to load reports an error-free status with no duration, so the timeout above covers it.
    });
    p.replace({ uri: `${catalogue.voice}${id}.mp3` });
    p.play();
  });
}

async function speakClips(pieces: string[][], mine: number) {
  const p = await getPlayer();
  setStatus('preparing');
  for (const [i, piece] of pieces.entries()) {
    for (const [j, id] of piece.entries()) {
      if (mine !== run) return;
      await playClip(p, id, mine);
      if (mine !== run) return;
      const last = j === piece.length - 1;
      if (!(last && i === pieces.length - 1)) await wait(last ? PAUSE_PIECE : PAUSE_SENTENCE);
    }
  }
}

function speakDevice(sentences: string[], mine: number): Promise<void> {
  return new Promise((resolve) => {
    if (sentences.length === 0) return resolve();
    setStatus('speaking');
    // Each sentence on its own, as some voices cut long speech short.
    sentences.forEach((text, i) => {
      const last = i === sentences.length - 1;
      Speech.speak(text, {
        language: 'en-GB',
        // A touch brighter and quicker than the default, which can sound flat.
        pitch: 1.08,
        rate: 1.02,
        onDone: last ? resolve : undefined,
        onStopped: last ? resolve : undefined,
        onError: () => {
          if (mine === run) resolve();
        },
      });
    });
  });
}

/** Stops anything being read, at once. */
export function stopSpeaking() {
  run += 1;
  try {
    player?.pause();
  } catch {
    // Nothing playing.
  }
  Speech.stop().catch(() => undefined);
  setStatus('idle');
}

/** Reads a script aloud, stopping anything already playing. Several scripts are read one after another. */
export async function speak(scripts: (Script | null | undefined)[], voice: 'natural' | 'device'): Promise<void> {
  stopSpeaking();
  const mine = run;
  const parts = scripts.filter((s): s is Script => Boolean(s));
  const clips = parts.every((s) => s.clips) ? parts.flatMap((s) => s.clips!) : null;
  const text = parts.flatMap((s) => s.text);
  try {
    if (voice === 'natural' && clips?.length) await speakClips(clips, mine);
    else await speakDevice(text, mine);
  } catch {
    // The clips couldn't be played (offline, say): read it with the device's voice instead.
    if (mine === run) {
      try {
        player?.pause();
      } catch {
        // Nothing playing.
      }
      await speakDevice(text, mine);
    }
  }
  if (mine === run) setStatus('idle');
}
