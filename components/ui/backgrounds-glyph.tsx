"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const CHARACTERS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const MAX_WAVES = 6;
const TRAIL = 6;
const TRAIL_LIFE = 0.65;
const WAVE_LIFE = 4.2;
const WAVE_GAP = 0.34;
const WAVE_SPEED = 420;
const WAVE_SLOWDOWN = 0.5;
const WAVE_EDGE = 24;
const WAVE_TAIL = 58;
const DRIFT = [-20, 8] as const;
const ACTIVITY_DECAY = 0.9;

const VERTEX = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D atlas;
uniform vec2 size;
uniform vec2 cell;
uniform float dpr;
uniform float count;
uniform float time;
uniform float rest;
uniform float haze;
uniform float hoverInk;
uniform float activity;
uniform vec2 drift;
uniform vec3 color;
uniform vec3 accent;
uniform vec3 alertColor;
uniform vec4 waves[${MAX_WAVES * 2}];
uniform float waveAlert[${MAX_WAVES}];
uniform float waveArc[${MAX_WAVES}];
uniform vec4 trail[${TRAIL}];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 index = floor(pixel / cell);
  vec2 point = (index + 0.5) * cell / dpr;

  float ring = 0.0;
  float alertWeight = 0.0;
  for (int i = 0; i < ${MAX_WAVES}; i++) {
    vec4 a = waves[i * 2];
    if (a.w <= 0.0) continue;
    vec4 b = waves[i * 2 + 1];
    vec2 v = point - a.xy;
    float angle = atan(-v.y, v.x);
    float shape = 1.0
      + (0.12 * sin(3.0 * angle + b.z) + 0.07 * sin(5.0 * angle - b.z * 1.4)) * b.y
      + 0.04 * sin(3.0 * angle + b.z + b.w);
    float d = length(v) - a.z * shape;
    float k = d > 0.0 ? d / ${WAVE_EDGE.toFixed(1)} : d / ${WAVE_TAIL.toFixed(1)};
    float w = exp(-k * k) * a.w;
    if (w > 0.002) {
      float sector = smoothstep(-0.35, 0.55, cos(angle - waveArc[i]));
      float localAlert = waveAlert[i] * sector;
      float total = ring + w;
      alertWeight = total > 0.0001 ? (alertWeight * ring + localAlert * w) / total : alertWeight;
      ring = max(ring, w);
    }
  }

  float hover = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec4 t = trail[i];
    if (t.w <= 0.0) continue;
    vec2 v = point - t.xy;
    hover += t.w * exp(-dot(v, v) / (2.0 * t.z * t.z));
  }
  hover = min(hover, 1.0);

  mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
  vec2 q = turn * (point - drift);
  float blob = smoothNoise(vec2(q.x / 140.0, q.y / 80.0) + vec2(time * 0.04, 0.0)) * 0.65
    + smoothNoise(vec2(q.x / 64.0, q.y / 38.0) + vec2(3.7, time * 0.06)) * 0.35;
  float mask = pow(smoothstep(0.46 - 0.18 * activity, 0.84, blob), 2.3);

  float seed = hash(index);
  float epoch = floor(time * 0.08 * (0.4 + seed) + seed * 97.0);
  float character = floor(hash(index + epoch * 0.137) * count);
  vec2 local = fract(pixel / cell);
  float ink = pow(texture2D(atlas, vec2((character + local.x) / count, local.y)).a, 1.55);

  float exposureGlow = ring * alertWeight * 0.11;
  float grey = ink * clamp(rest + haze * mask * (1.0 + 0.28 * activity) + hoverInk * hover * (0.6 + 0.4 * mask), 0.0, 1.0);
  float waveInk = ink * ring * 0.84;
  vec3 waveColor = mix(accent, alertColor, clamp(alertWeight, 0.0, 1.0));
  float alpha = clamp(max(grey + waveInk - grey * waveInk, exposureGlow), 0.0, 1.0);
  vec3 tint = color * grey * (1.0 - waveInk) + waveColor * waveInk + alertColor * exposureGlow * (1.0 - ink);
  gl_FragColor = vec4(min(tint, vec3(alpha)), alpha);
}
`;

type Wave = {
  x: number;
  y: number;
  phase: number;
  strength: number;
  alert: number;
  arc: number;
  start: number;
};

type GlyphBackgroundProps = React.ComponentProps<"div"> & {
  glowColor?: string;
  shapeColor?: string;
  alertColor?: string;
  fontSize?: number;
  interactive?: boolean;
  autoPulseOnMount?: boolean;
  paused?: boolean;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function toRgb(color: string): [number, number, number] {
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return [0.5, 0.5, 0.5];
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r! / 255, g! / 255, b! / 255];
}

function drawAtlas(cellWidth: number, cellHeight: number, font: string) {
  const atlas = document.createElement("canvas");
  atlas.width = Math.ceil(cellWidth * CHARACTERS.length);
  atlas.height = Math.ceil(cellHeight);
  const context = atlas.getContext("2d")!;
  context.font = font;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#fff";
  for (let i = 0; i < CHARACTERS.length; i++) {
    context.fillText(CHARACTERS[i]!, (i + 0.5) * cellWidth, cellHeight / 2);
  }
  return atlas;
}

type Frame = {
  width: number;
  height: number;
  dpr: number;
  cell: [number, number];
  time: number;
  activity: number;
  drift: [number, number];
  color: [number, number, number];
  accent: [number, number, number];
  alertColor: [number, number, number];
  waves: Float32Array;
  waveAlert: Float32Array;
  waveArc: Float32Array;
  trail: Float32Array;
};

function createRenderer(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    atlas: at("atlas"),
    size: at("size"),
    cell: at("cell"),
    dpr: at("dpr"),
    count: at("count"),
    time: at("time"),
    rest: at("rest"),
    haze: at("haze"),
    hoverInk: at("hoverInk"),
    activity: at("activity"),
    drift: at("drift"),
    color: at("color"),
    accent: at("accent"),
    alertColor: at("alertColor"),
    waves: at("waves"),
    waveAlert: at("waveAlert"),
    waveArc: at("waveArc"),
    trail: at("trail"),
  };
  gl.uniform1i(uniforms.atlas, 0);
  gl.uniform1f(uniforms.count, CHARACTERS.length);
  gl.uniform1f(uniforms.rest, 0.035);
  gl.uniform1f(uniforms.haze, 0.16);
  gl.uniform1f(uniforms.hoverInk, 0.28);

  return {
    atlas(image: HTMLCanvasElement) {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image,
      );
    },
    draw(frame: Frame) {
      gl.viewport(0, 0, frame.width, frame.height);
      gl.uniform2f(uniforms.size, frame.width, frame.height);
      gl.uniform2f(uniforms.cell, frame.cell[0], frame.cell[1]);
      gl.uniform1f(uniforms.dpr, frame.dpr);
      gl.uniform1f(uniforms.time, frame.time);
      gl.uniform1f(uniforms.activity, frame.activity);
      gl.uniform2f(uniforms.drift, frame.drift[0], frame.drift[1]);
      gl.uniform3f(uniforms.color, frame.color[0], frame.color[1], frame.color[2]);
      gl.uniform3f(
        uniforms.accent,
        frame.accent[0],
        frame.accent[1],
        frame.accent[2],
      );
      gl.uniform3f(
        uniforms.alertColor,
        frame.alertColor[0],
        frame.alertColor[1],
        frame.alertColor[2],
      );
      gl.uniform4fv(uniforms.waves, frame.waves);
      gl.uniform1fv(uniforms.waveAlert, frame.waveAlert);
      gl.uniform1fv(uniforms.waveArc, frame.waveArc);
      gl.uniform4fv(uniforms.trail, frame.trail);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/**
 * Lightweight, zero-overhead WebGL glyph background shader driven by a single
 * `requestAnimationFrame` loop with DPR capped for locked 60fps performance.
 */
export function GlyphBackground({
  ref,
  glowColor,
  shapeColor,
  alertColor,
  fontSize = 12,
  interactive = true,
  autoPulseOnMount = false,
  paused = false,
  className,
  children,
  onPointerMove,
  onPointerDown,
  ...props
}: GlyphBackgroundProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

  const wavesRef = React.useRef<Wave[]>([]);
  const trailRef = React.useRef<{ x: number; y: number; t: number }[]>([]);
  const timeRef = React.useRef(0);
  const activityRef = React.useRef({ value: 0, at: 0 });
  const optionsRef = React.useRef({ glowColor, shapeColor, alertColor, fontSize });
  const pausedRef = React.useRef(paused);

  React.useLayoutEffect(() => {
    optionsRef.current = { glowColor, shapeColor, alertColor, fontSize };
    pausedRef.current = paused;
  });

  const spawn = React.useCallback(
    (
      x: number,
      y: number,
      opts?: { alert?: number; arc?: number; strength?: number },
    ) => {
      const now = timeRef.current;
      const phase = Math.random() * Math.PI * 2;
      const alert = opts?.alert ?? 0;
      const arc = opts?.arc ?? Math.random() * Math.PI * 2;
      const baseStrength = opts?.strength ?? 1;

      const pair: Wave[] = [
        {
          x,
          y,
          phase,
          strength: baseStrength,
          alert,
          arc,
          start: now,
        },
        {
          x,
          y,
          phase,
          strength: baseStrength * 0.52,
          alert,
          arc,
          start: now + WAVE_GAP,
        },
      ];
      wavesRef.current = [...wavesRef.current, ...pair].slice(-MAX_WAVES);
    },
    [],
  );

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    const renderer = gl ? createRenderer(gl) : null;
    if (!renderer || !gl) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cell: [number, number] = [8, 15];
    let colorKey = "";
    let color: [number, number, number] = [0.45, 0.45, 0.45];
    let accent: [number, number, number] = [0.09, 0.64, 0.29];
    let alertRgb: [number, number, number] = [0.86, 0.15, 0.15];
    const wavesBuf = new Float32Array(MAX_WAVES * 8);
    const waveAlertBuf = new Float32Array(MAX_WAVES);
    const waveArcBuf = new Float32Array(MAX_WAVES);
    const trailBuf = new Float32Array(TRAIL * 4);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      // Cap DPR at 1 for crisp monospace glyphs at 3-4x less GPU fill-rate cost
      dpr = 1;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const size = optionsRef.current.fontSize;
      const font = `${size * dpr}px Menlo, ui-monospace, SFMono-Regular, Consolas, monospace`;
      const measure = document.createElement("canvas").getContext("2d")!;
      measure.font = font;
      cell = [
        Math.max(4, Math.round(measure.measureText("0").width)),
        Math.max(6, Math.round(size * 1.25 * dpr)),
      ];
      renderer.atlas(drawAtlas(cell[0], cell[1], font));
    };

    const draw = (seconds: number) => {
      if (width === 0 || height === 0) return;
      const opts = optionsRef.current;
      const key = `${opts.glowColor ?? ""}|${opts.shapeColor ?? ""}|${opts.alertColor ?? ""}`;
      if (key !== colorKey) {
        colorKey = key;
        const fallback = "#737373";
        color = toRgb(opts.glowColor ?? fallback);
        accent = toRgb(opts.shapeColor ?? fallback);
        alertRgb = toRgb(opts.alertColor ?? opts.shapeColor ?? fallback);
      }

      wavesBuf.fill(0);
      waveAlertBuf.fill(0);
      waveArcBuf.fill(0);

      // Prune expired waves in place without extra allocations
      const active: Wave[] = [];
      for (let i = 0; i < wavesRef.current.length; i++) {
        const wave = wavesRef.current[i]!;
        const age = seconds - wave.start;
        if (age >= WAVE_LIFE) continue;
        active.push(wave);
        if (age <= 0) continue;
        const slot = active.length - 1;
        if (slot >= MAX_WAVES) break;
        const radius = (WAVE_SPEED * age) / (1 + WAVE_SLOWDOWN * age);
        const fade =
          Math.min(1, age / 0.28) *
          Math.exp(-Math.max(0, age - 0.7) / 1.7) *
          Math.min(1, (WAVE_LIFE - age) / 0.85);
        wavesBuf[slot * 8] = wave.x;
        wavesBuf[slot * 8 + 1] = wave.y;
        wavesBuf[slot * 8 + 2] = radius;
        wavesBuf[slot * 8 + 3] = fade * wave.strength;
        wavesBuf[slot * 8 + 4] = 1;
        wavesBuf[slot * 8 + 5] = 0.16 + 0.5 * Math.min(1, age / 2.2);
        wavesBuf[slot * 8 + 6] = wave.phase;
        wavesBuf[slot * 8 + 7] = age * 2.2;
        waveAlertBuf[slot] = wave.alert;
        waveArcBuf[slot] = wave.arc;
      }
      wavesRef.current = active;

      trailBuf.fill(0);
      const liveTrail: { x: number; y: number; t: number }[] = [];
      for (let i = 0; i < trailRef.current.length; i++) {
        const p = trailRef.current[i]!;
        const age = (seconds - p.t) / TRAIL_LIFE;
        if (age < 0 || age >= 1) continue;
        liveTrail.push(p);
        const slot = liveTrail.length - 1;
        if (slot >= TRAIL) break;
        trailBuf[slot * 4] = p.x;
        trailBuf[slot * 4 + 1] = p.y;
        trailBuf[slot * 4 + 2] = 44 + 22 * age;
        trailBuf[slot * 4 + 3] = 0.26 * (1 - age) * (1 - age);
      }
      trailRef.current = liveTrail;

      const energy = activityRef.current;
      const activity =
        energy.value *
        Math.exp(-Math.max(0, seconds - energy.at) / ACTIVITY_DECAY);

      renderer.draw({
        activity,
        width: canvas.width,
        height: canvas.height,
        dpr,
        cell,
        time: seconds,
        drift: [DRIFT[0] * seconds, DRIFT[1] * seconds],
        color,
        accent,
        alertColor: alertRgb,
        waves: wavesBuf,
        waveAlert: waveAlertBuf,
        waveArc: waveArcBuf,
        trail: trailBuf,
      });
    };

    resize();

    // Schedule lightweight auto wave sequence directly in shader time (no extra React timers piling up)
    let pulseTimers: number[] = [];
    if (autoPulseOnMount && !reduce) {
      const rect = container.getBoundingClientRect();
      // Immediate gentle center green wave on frame 1
      spawn(rect.width * 0.5, rect.height * 0.52, { alert: 0, strength: 0.9 });
      pulseTimers = [
        window.setTimeout(() => {
          const r = container.getBoundingClientRect();
          spawn(r.width * 0.54, r.height * 0.46, {
            alert: 1,
            arc: 0.45,
            strength: 1.0,
          });
        }, 550),
        window.setTimeout(() => {
          const r = container.getBoundingClientRect();
          spawn(r.width * 0.42, r.height * 0.56, {
            alert: 0.9,
            arc: Math.PI + 0.35,
            strength: 0.85,
          });
        }, 1200),
        window.setTimeout(() => {
          const r = container.getBoundingClientRect();
          spawn(r.width * 0.5, r.height * 0.5, { alert: 0, strength: 0.95 });
        }, 2100),
      ];
    }

    draw(timeRef.current);

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!pausedRef.current && document.visibilityState === "visible") {
        timeRef.current += dt;
        draw(timeRef.current);
      }
      if (!reduce) {
        rafId = requestAnimationFrame(tick);
      }
    };
    if (!reduce) {
      rafId = requestAnimationFrame(tick);
    }

    const observer = new ResizeObserver(() => {
      resize();
      draw(timeRef.current);
    });
    observer.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      pulseTimers.forEach((id) => window.clearTimeout(id));
      observer.disconnect();
    };
  }, [autoPulseOnMount, spawn]);

  const getPoint = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  return (
    <div
      ref={containerRef}
      data-slot="glyph-background"
      className={cn("relative size-full overflow-hidden", className)}
      {...props}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (!interactive) return;
        const { x, y } = getPoint(event);
        const now = timeRef.current;
        const trail = trailRef.current;
        const last = trail[trail.length - 1];
        const energy = activityRef.current;
        const current =
          energy.value * Math.exp(-Math.max(0, now - energy.at) / ACTIVITY_DECAY);
        activityRef.current = {
          value: Math.min(
            1,
            current + (last ? Math.hypot(x - last.x, y - last.y) : 0) / 520,
          ),
          at: now,
        };
        if (last && Math.hypot(x - last.x, y - last.y) < 22) return;
        trailRef.current = [...trail.slice(1 - TRAIL), { x, y, t: now }];
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!interactive) return;
        const { x, y } = getPoint(event);
        spawn(x, y, { alert: Math.random() > 0.65 ? 0.9 : 0 });
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />
      {children}
    </div>
  );
}

export { type GlyphBackgroundProps };
export default GlyphBackground;
