// Animates the photo of the café's tile panel with a small WebGL shader.
// Three pictures go in: the panel, a backdrop with the boat and one gull painted
// out, and a mask (red: boat, green: river, blue: gull). All positions below are
// in the panel photo's own pixels, 1400 by 517.

const vertex = `
attribute vec2 corner;
varying vec2 at;
void main() {
  at = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `
precision highp float;
varying vec2 at;
uniform sampler2D painting, backdrop, mask;
uniform float time;
uniform vec2 view; // left edge and width of the part shown, 0 to 1

const vec2 size = vec2(1400.0, 517.0);

// how far a flag hanging in this box is blown sideways at p
float flag(vec2 p, vec4 box, float phase) {
  vec2 inside = smoothstep(box.xy - 6.0, box.xy + 6.0, p) * (1.0 - smoothstep(box.zw - 6.0, box.zw + 6.0, p));
  float hang = clamp((p.y - box.y) / (box.w - box.y), 0.0, 1.0);
  return inside.x * inside.y * hang * (sin(p.y * 0.085 - time * 4.2 + phase) * 4.5 + sin(time * 1.3 + phase) * 2.0);
}

// the small triangles strung along a line from a to b
float bunting(vec2 p, vec2 a, vec2 b) {
  vec2 line = b - a;
  float h = clamp(dot(p - a, line) / dot(line, line), 0.0, 1.0);
  float near = 1.0 - smoothstep(7.0, 14.0, distance(p, a + line * h + vec2(0.0, 7.0)));
  return near * sin(h * 3.14159) * sin(p.x * 0.19 - time * 6.0) * 2.2;
}

void main() {
  vec2 p = vec2(view.x + at.x * view.y, at.y) * size;

  // river: ripples, smaller towards the far bank
  float water = texture2D(mask, p / size).g;
  float depth = smoothstep(335.0, 450.0, p.y);
  vec2 ripple = vec2(
    sin(p.y * 0.33 - time * 2.3) * 2.6 + sin(p.x * 0.031 + p.y * 0.12 + time * 1.4) * 2.2,
    sin(p.x * 0.052 - time * 2.7 + p.y * 0.19) * 1.6
  ) * water * (0.45 + 0.75 * depth);

  float wind = flag(p, vec4(699.0, 101.0, 738.0, 204.0), 0.0)
    + flag(p, vec4(1197.0, 168.0, 1244.0, 304.0), 2.1)
    + flag(p, vec4(95.0, 186.0, 117.0, 247.0), 4.0)
    + bunting(p, vec2(318.0, 98.0), vec2(428.0, 42.0))
    + bunting(p, vec2(916.0, 44.0), vec2(1072.0, 111.0));

  vec3 colour = texture2D(backdrop, (p + ripple + vec2(wind, 0.0)) / size).rgb;

  // light catching the water
  float glint = max(0.0, sin(p.x * 0.047 + time * 1.1 + sin(p.y * 0.08) * 2.0) * sin(p.y * 0.52 - time * 1.9 + sin(p.x * 0.013) * 3.0));
  float patchy = 0.5 + 0.5 * sin(p.x * 0.0113 - p.y * 0.071 + time * 0.7 + sin(p.x * 0.029) * 2.0);
  colour += vec3(0.19, 0.21, 0.21) * pow(glint, 8.0) * patchy * patchy * water;

  // the gull hovers, with a few wingbeats now and then
  vec2 drift = vec2(sin(time * 0.33) * 16.0, sin(time * 0.71) * 6.0 + sin(time * 1.9) * 1.5);
  float beat = sin(time * 8.0) * smoothstep(0.35, 0.85, sin(time * 0.55));
  vec2 g = p - drift;
  g.y = 116.0 + (g.y - 116.0) / (1.0 + 0.17 * beat);
  colour = mix(colour, texture2D(painting, g / size).rgb, texture2D(mask, g / size).b);

  // the boat rises and rocks gently, always behind the wooden frame below it
  vec2 middle = vec2(720.0, 430.0);
  float tilt = sin(time * 1.05 + 1.3) * 0.0052;
  vec2 lift = vec2(sin(time * 0.43) * 1.6, -3.5 - sin(time * 1.05) * 3.5);
  vec2 q = p - middle - lift;
  q = vec2(q.x * cos(tilt) + q.y * sin(tilt), q.y * cos(tilt) - q.x * sin(tilt)) + middle;
  q.y = min(q.y, 896.0 - q.y); // below y 448 the hull is mirrored: it carries on behind the frame
  float boat = texture2D(mask, q / size).r * (1.0 - smoothstep(450.5, 452.5, p.y));
  colour = mix(colour, texture2D(painting, q / size).rgb, boat);

  gl_FragColor = vec4(colour, 1.0);
}`;

const picture = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

async function start(frame: HTMLElement) {
  const still = frame.querySelector('img')!;
  const toggle = frame.querySelector<HTMLButtonElement>('.mural-toggle')!;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return;

  const pictures = await Promise.all([still.getAttribute('src')!, frame.dataset.backdrop!, frame.dataset.mask!].map(picture));

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  ['painting', 'backdrop', 'mask'].forEach((name, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, name === 'mask' ? gl.NONE : gl.BROWSER_DEFAULT_WEBGL);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pictures[unit]);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  });
  const time = gl.getUniformLocation(program, 'time');
  const view = gl.getUniformLocation(program, 'view');

  // On narrow screens only part of the panel fits: it pans slowly, or follows a finger.
  let shown = 1;
  let across = 0.5;
  let held: number | null = null;
  let dragged = false;
  let playing = true;
  let visible = true;
  let clock = 0;
  let before = 0;
  let request = 0;

  const draw = () => {
    if (!dragged) across = 0.5 + 0.5 * Math.sin(clock * 0.14);
    gl.uniform1f(time, clock);
    gl.uniform2f(view, (1 - shown) * across, shown);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    frame.dataset.time = clock.toFixed(1);
  };

  const fit = () => {
    const { clientWidth: w, clientHeight: h } = frame;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    shown = Math.min(1, w / h / (1400 / 517));
    draw();
  };

  const tick = (now: number) => {
    request = requestAnimationFrame(tick);
    if (now - before < 30) return; // about thirty frames a second is plenty
    clock += Math.min(now - before, 100) / 1000;
    before = now;
    draw();
  };
  const run = () => {
    cancelAnimationFrame(request);
    before = performance.now();
    if (playing && visible && !document.hidden) request = requestAnimationFrame(tick);
  };

  toggle.addEventListener('click', () => {
    playing = !playing;
    toggle.classList.toggle('paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Pause the animation' : 'Play the animation');
    run();
  });
  canvas.addEventListener('pointerdown', (e) => (held = e.clientX));
  canvas.addEventListener('pointermove', (e) => {
    if (held === null || shown >= 1) return;
    dragged = true;
    const whole = frame.clientWidth / shown;
    across = Math.min(1, Math.max(0, across - (e.clientX - held) / (whole - frame.clientWidth)));
    held = e.clientX;
    draw();
  });
  for (const end of ['pointerup', 'pointercancel', 'pointerleave']) canvas.addEventListener(end, () => (held = null));
  canvas.addEventListener('webglcontextlost', () => {
    cancelAnimationFrame(request);
    canvas.remove();
    toggle.hidden = true;
  });
  document.addEventListener('visibilitychange', run);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  }).observe(frame);
  new ResizeObserver(fit).observe(frame);

  frame.insertBefore(canvas, toggle);
  toggle.hidden = false;
  fit();
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.querySelectorAll<HTMLElement>('[data-mural]').forEach((frame) => {
    // fetch the pictures only when the panel is about to be seen
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        start(frame).catch(() => {});
      },
      { rootMargin: '600px' },
    );
    near.observe(frame);
  });
}
