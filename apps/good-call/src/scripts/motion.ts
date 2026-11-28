// Plays a painted character's motion clips (made by tools/characters/process.mjs) on a
// canvas, so they move as smoothly as film. Each clip is an MP4, playable in every
// browser, whose top half is the picture and bottom half its transparency; a small WebGL
// shader puts the two together as it plays.
//
// The idle clip loops. A move starts and ends on the idle picture, so the player fades
// across to it, lets it play, and fades back to the idle loop when it ends: no jumps.
// It pauses when the stage is off screen or the tab is hidden, and is only used for
// visitors who have not asked their device for reduced motion (src/scripts/stage.ts).

import { href } from '../lib/paths';
import type { CastId } from '../lib/cast';

export interface MotionPlayer {
  /** Plays a move, if it is loaded and nothing else is playing. Returns whether it started. */
  play: (clip: string) => boolean;
  has: (clip: string) => boolean;
  /** Whether a move (not the idle loop) is playing. */
  busy: () => boolean;
  destroy: () => void;
}

const FADE = 220; // milliseconds

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = p; gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0); }`;
// Colour is stored already multiplied by its transparency, so the result is premultiplied.
const FRAGMENT = `precision mediump float; varying vec2 uv;
uniform sampler2D a; uniform sampler2D b; uniform float t;
vec4 px(sampler2D s) {
  vec3 c = texture2D(s, vec2(uv.x, uv.y * 0.5)).rgb;
  float al = smoothstep(0.04, 0.96, texture2D(s, vec2(uv.x, 0.5 + uv.y * 0.5)).r);
  return vec4(min(c, vec3(al)), al);
}
void main() { gl_FragColor = mix(px(a), px(b), t); }`;

/**
 * Puts the player inside `host` (the walker on the stage). Calls `onReady` once the idle
 * clip is playing, and `onFail` if clips cannot play here, so the stage keeps the stills.
 */
export function mountMotion(
  host: HTMLElement,
  id: CastId,
  clips: readonly string[],
  onReady: () => void,
  onFail: () => void,
): MotionPlayer | null {
  if (!clips.includes('idle')) return null;
  const canvas = document.createElement('canvas');
  canvas.className = 'motion';
  canvas.width = 600;
  canvas.height = 555;
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!context) return null;
  const gl: WebGLRenderingContext = context;

  // ---- the shader
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]), gl.STATIC_DRAW);
  const where = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(where);
  gl.vertexAttribPointer(where, 2, gl.FLOAT, false, 0, 0);
  gl.uniform1i(gl.getUniformLocation(program, 'a'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'b'), 1);
  const mixAt = gl.getUniformLocation(program, 't');
  const textures = [gl.createTexture()!, gl.createTexture()!];
  for (const [unit, texture] of textures.entries()) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  // ---- the clips, as hidden videos (kept in the page, as some phones only play those)
  const shelf = document.createElement('div');
  shelf.className = 'motion-shelf';
  const videos = new Map<string, HTMLVideoElement>();
  const video = (clip: string) => {
    let v = videos.get(clip);
    if (!v) {
      v = document.createElement('video');
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.preload = 'auto';
      v.loop = clip === 'idle';
      v.src = href(`/characters/${id}/${clip}.mp4`);
      shelf.append(v);
      videos.set(clip, v);
    }
    return v;
  };

  let current = video('idle');
  let next: HTMLVideoElement | null = null;
  let fadeStart = 0;
  let fadingBack = false;
  let frame = 0;
  let alive = true;
  let ready = false;
  let visible = true;
  let starting = false;

  const upload = (unit: number, v: HTMLVideoElement) => {
    if (v.readyState < 2) return false;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
    return true;
  };

  function draw(now: number) {
    if (!alive) return;
    frame = requestAnimationFrame(draw);
    if (!upload(0, current)) return;
    let t = 0;
    if (next) {
      upload(1, next);
      t = Math.min(1, (now - fadeStart) / FADE);
      // Ease in and out, so the fade has no hard edges.
      t = t * t * (3 - 2 * t);
      if (t >= 1) {
        // The fade is done: the next clip is now the one playing.
        const previous = current;
        current = next;
        next = null;
        t = 0;
        upload(0, current);
        previous.pause();
        fadingBack = false;
      }
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(mixAt, t);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (!ready) {
      ready = true;
      onReady();
    }
  }

  const idle = current;
  idle.autoplay = true;
  idle.addEventListener('error', () => {
    if (!ready) fail();
  });
  // Load the moves once the idle loop is going.
  idle.addEventListener('playing', () => clips.filter((c) => c !== 'idle').forEach(video), { once: true });

  function fail() {
    destroy();
    onFail();
  }

  host.append(canvas, shelf);
  idle.play().catch(() => fail());
  frame = requestAnimationFrame(draw);

  // Back to the idle loop when a move ends.
  function backToIdle(event: Event) {
    const ended = event.currentTarget as HTMLVideoElement;
    if (current !== ended && next !== ended) return;
    idle.currentTime = 0;
    void idle.play();
    next = idle;
    fadingBack = true;
    fadeStart = performance.now();
  }

  // Rest when nobody can see it.
  const pauseAll = () => videos.forEach((v) => v.pause());
  const resume = () => {
    if (!alive || !visible || document.hidden) return;
    void current.play().catch(() => undefined);
  };
  const onVisibility = () => (document.hidden ? pauseAll() : resume());
  document.addEventListener('visibilitychange', onVisibility);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) resume();
    else pauseAll();
  });
  observer.observe(host);

  function destroy() {
    alive = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    videos.forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
    canvas.remove();
    shelf.remove();
  }

  return {
    has: (clip) => clips.includes(clip),
    busy: () => starting || current !== idle || next !== null,
    play(clip) {
      if (!alive || !ready || clip === 'idle' || !clips.includes(clip)) return false;
      if (starting || current !== idle || next) return false;
      const v = video(clip);
      if (v.readyState < 3) return false;
      starting = true;
      v.currentTime = 0;
      v.onended = backToIdle;
      v.play()
        .then(() => {
          next = v;
          fadingBack = false;
          fadeStart = performance.now();
        })
        .catch(() => undefined)
        .finally(() => (starting = false));
      return true;
    },
    destroy,
  };
}
