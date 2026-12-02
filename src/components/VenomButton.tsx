import { useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'

import { cx } from '../lib/cx'
import { Link } from '../lib/router'
import { useReducedMotion } from '../lib/useReducedMotion'

/*
  The Venom pill: a glossy black call to action that behaves like something
  alive. When the pointer comes near, the surface swells toward it and gooey
  strands ooze out, lunge for the cursor, hold on and snap back when it leaves.

  Only the call to action it is used on gets this, and only on a desktop with a
  real pointer and no reduced-motion preference. Everything else — phones,
  tablets, reduced motion, a browser without WebGL — gets the same glossy pill
  in plain CSS, so nothing here can cost a phone a single frame. The loop only
  runs while the goo is moving or the pointer is inside its canvas; at rest
  there is no frame work at all.
*/

const PAD = 148 // how far the goo may reach past the button
const STRANDS = 6
const POINTS = 12
const SENSE = 132 // starts feeling around at this distance
const REACH = 76 // lunges for the cursor inside this distance
const RELEASE = 122 // lets go past this distance

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

/* One signed distance field for the whole goo: the pill, a mound pulled toward
   the pointer and the strands (tapered capsules), melted together with a smooth
   minimum, then lit like black lacquer. */
const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform vec4 uPill;
uniform vec4 uPts[${STRANDS * POINTS}];
uniform vec4 uBox[${STRANDS}];
uniform float uCount;
uniform vec4 uMound;
uniform vec2 uMoundR;
uniform float uLean;
uniform vec3 uBase;
uniform vec3 uShine;
uniform float uRim;
uniform float uGlint;
uniform float uShadow;

vec2 smin(vec2 a, vec2 b, float k){
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  return vec2(mix(b.x, a.x, h) - k * h * (1.0 - h), mix(b.y, a.y, h));
}
float cone(vec2 p, vec2 a, vec2 b, float ra, float rb, out float r){
  vec2 pb = b - a;
  p -= a;
  float h = dot(pb, pb);
  float t = clamp(dot(p, pb) / (h + 1e-4), 0.0, 1.0);
  r = mix(ra, rb, t);
  float bb = ra - rb;
  if (h <= bb * bb + 1e-3) {
    return ra > rb ? length(p) - ra : length(p - pb) - rb;
  }
  vec2 q = vec2(dot(p, vec2(pb.y, -pb.x)), dot(p, pb)) / h;
  q.x = abs(q.x);
  vec2 c = vec2(sqrt(h - bb * bb), bb);
  float k = c.x * q.y - c.y * q.x;
  float m = dot(c, q);
  float n = dot(q, q);
  if (k < 0.0) return sqrt(h * n) - ra;
  if (k > c.x) return sqrt(h * (n + 1.0 - 2.0 * q.y)) - rb;
  return m - ra;
}
vec2 field(vec2 p){
  float rr = uPill.w * 0.5;
  vec2 c = vec2(uPill.x + uPill.z * 0.5, uPill.y + rr);
  float a = max(0.0, uPill.z * 0.5 - rr);
  vec2 q = p - c;
  vec2 body = vec2(length(q - vec2(clamp(q.x, -a, a), 0.0)) - rr, rr);
  float r;
  if (uMoundR.x > 0.01) {
    float dm = cone(p, uMound.xy, uMound.zw, uMoundR.x, uMoundR.y, r);
    body = smin(body, vec2(dm, rr), 14.0);
  }
  vec2 st = vec2(1e5, 2.0);
  for (int s = 0; s < ${STRANDS}; s++) {
    if (float(s) >= uCount) break;
    // a strand more than 20 px away cannot change anything drawn
    vec4 bx = uBox[s];
    vec2 ob = max(max(bx.xy - p, p - bx.zw), 0.0);
    if (dot(ob, ob) > 400.0) continue;
    vec2 one = vec2(1e5, 2.0);
    for (int i = 0; i < ${POINTS - 1}; i++) {
      vec4 A = uPts[s * ${POINTS} + i];
      vec4 B = uPts[s * ${POINTS} + i + 1];
      if (length(p - (A.xy + B.xy) * 0.5) - 0.5 * length(B.xy - A.xy) - max(A.z, B.z) > one.x) continue;
      float d = cone(p, A.xy, B.xy, A.z, B.z, r);
      if (d < one.x) one = vec2(d, r + 0.3);
    }
    st = smin(st, one, 3.5);
  }
  vec2 res = smin(body, st, 11.0);
  res.y = max(res.y, body.y * clamp(-body.x / 6.0, 0.0, 1.0));
  return res;
}
float dist(vec2 p){ return field(p).x; }
float env(vec3 R){
  R.x += uLean * 0.18;
  float up = -R.y;
  float e = 0.015;
  e += smoothstep(0.3, 0.5, up) * smoothstep(0.75, 0.55, up) * smoothstep(0.8, 0.5, abs(R.x)) * 2.6;
  e += smoothstep(0.8, 0.95, up) * 0.6;
  e += smoothstep(-0.5, -0.7, R.x) * smoothstep(0.5, 0.25, abs(R.y)) * 1.1;
  e += smoothstep(0.6, 0.85, R.x) * smoothstep(0.6, 0.2, abs(R.y)) * 0.5;
  e += smoothstep(0.25, 0.7, R.y) * 1.25;
  return e;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 f = field(p);
  float d = f.x;
  float aa = clamp(0.5 - d * uDpr, 0.0, 1.0);
  float sh = 0.0;
  if (aa < 1.0 && uShadow > 0.0 && d < 30.0) {
    float ds = dist(p - vec2(2.0, 9.0));
    sh = (1.0 - smoothstep(-4.0, 16.0, ds)) * uShadow;
  }
  vec3 col = vec3(0.0);
  if (aa > 0.0) {
    float B = max(f.y, 0.8);
    float s = clamp(-d, 0.0, B);
    float z = sqrt(max(1e-3, s * (2.0 * B - s)));
    float slope = min((B - s) / z, 6.0);
    float e = 0.5;
    vec2 g = vec2(dist(p + vec2(e, 0.0)) - d, dist(p + vec2(0.0, e)) - d);
    g = length(g) > 1e-6 ? normalize(g) : vec2(0.0);
    vec3 n = normalize(vec3(g * slope, 1.0));
    vec3 R = reflect(vec3(0.0, 0.0, -1.0), n);
    // a thin strand must stay black with a lit rim, not go white
    float fres = 0.03 + 0.55 * pow(1.0 - max(n.z, 0.0), 3.0);
    col = uBase + min(env(R) * fres * uRim, 1.0) * uShine;
    col += pow(max(dot(R, normalize(vec3(-0.35, -0.75, 0.56))), 0.0), 70.0) * 1.2 * uGlint;
    col += pow(max(dot(R, normalize(vec3(0.55, -0.35, 0.76))), 0.0), 140.0) * 0.55 * uGlint;
  }
  float alpha = aa + (1.0 - aa) * sh;
  gl_FragColor = vec4(col * aa, alpha);
}`

/* Where the goo grabs, around the system cursor (it has no hand to hold). */
const GRIPS: Array<[number, number]> = [
  [0, 0],
  [7, 6],
  [-6, 5],
  [6, 14],
  [-5, 13],
  [0, -7],
]

type Strand = {
  x: Float32Array
  y: Float32Array
  px: Float32Array
  py: Float32Array
  spread: number
  s: number
  slack: number
  width: number
  grip: [number, number]
  reachK: number
  ex: number
  ey: number
  follow: number
  phase: number
  seg: number
}

/** True on a desktop-sized screen with a real pointer (not a touch screen). */
function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)')
    const on = () => setFine(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return fine
}

/*
  Two surfaces for the same pill: `black` is the lacquered onyx of the hero,
  `violet` is the studio's own solid purple. The goo takes its colour from the
  same table, so the strands match whichever pill they grow out of.
*/
export type VenomTone = 'black' | 'violet'
type Pill = { surface: string; label: string; goo: [number, number, number]; shine: [number, number, number]; rim: number; glint: number }

const TONES: Record<VenomTone, Pill> = {
  black: {
    surface:
      'bg-[linear-gradient(180deg,#1d1726_0%,#0a0710_46%,#010002_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-1.5px_0_rgb(255_255_255/0.14),0_18px_34px_-16px_rgb(0_0_0/0.95),0_0_0_1px_rgb(168_85_247/0.4),0_0_30px_-10px_rgb(139_92_246/0.75)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.3),inset_0_-1.5px_0_rgb(255_255_255/0.16),0_22px_40px_-16px_rgb(0_0_0/0.95),0_0_0_1px_rgb(196_162_255/0.7),0_0_44px_-8px_rgb(139_92_246/0.9)]',
    label: '0 1px 0 rgb(0 0 0 / 0.75), 0 -0.5px 0 rgb(255 255 255 / 0.25)',
    goo: [0.008, 0.008, 0.01],
    shine: [0.9, 0.91, 0.95],
    rim: 0.95,
    glint: 1,
  },
  violet: {
    surface:
      'bg-[linear-gradient(180deg,#a678ff_0%,#8b5cf6_38%,#7c3aed_72%,#5b21b6_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.4),inset_0_-1.5px_0_rgb(45_10_90/0.55),0_14px_32px_-14px_rgb(124_58_237/0.95),0_0_0_1px_rgb(196_162_255/0.45),0_0_34px_-10px_rgb(139_92_246/0.85)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-1.5px_0_rgb(45_10_90/0.5),0_18px_38px_-14px_rgb(124_58_237/1),0_0_0_1px_rgb(216_180_254/0.7),0_0_48px_-8px_rgb(139_92_246/0.95)]',
    label: '0 1px 0 rgb(38 8 74 / 0.55)',
    goo: [0.42, 0.19, 0.83],
    shine: [0.88, 0.76, 1],
    rim: 0.92,
    glint: 0.85,
  },
}

const SIZES = {
  sm: 'h-10 px-4 text-[14px]',
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-[52px] px-7 text-[16px]',
} as const

export function VenomButton({
  href,
  children,
  className,
  tone = 'black',
  size = 'lg',
}: {
  href: string
  children: ReactNode
  className?: string
  tone?: VenomTone
  size?: keyof typeof SIZES
}) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const live = fine && !reduce && !failed
  const skin = TONES[tone]

  return (
    // z-20: the goo reaches over whatever sits next to the button instead of
    // showing through the translucent card of the next action.
    <div ref={host} className="relative z-20 inline-flex">
      {live ? <Goo host={host} tone={tone} onFail={() => setFailed(true)} /> : null}
      <Link
        href={href}
        className={cx(
          'relative z-10 inline-flex select-none items-center justify-center rounded-control font-semibold text-white sheen',
          SIZES[size],
          skin.surface,
          'transition-[box-shadow] duration-300',
          'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-text',
          className,
        )}
        style={{ textShadow: skin.label }}
      >
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    </div>
  )
}

/** The WebGL goo. Mounted only where the animated button is wanted. */
function Goo({ host, onFail, tone }: { host: RefObject<HTMLDivElement | null>; onFail: () => void; tone: VenomTone }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const skin = TONES[tone]
  const [dead, setDead] = useState(false)
  const fail = useRef(onFail)
  fail.current = onFail
  const reportFail = () => {
    setDead(true)
    fail.current()
  }

  useEffect(() => {
    const hostEl = host.current
    const cv = ref.current
    if (!hostEl || !cv) return
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
    if (!gl) {
      reportFail()
      return
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)
      if (!s) return null
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()
    if (!vs || !fs || !prog) {
      reportFail()
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      reportFail()
      return
    }
    gl.useProgram(prog)

    const loc = (n: string) => gl.getUniformLocation(prog, n)
    const U = {
      res: loc('uRes'),
      dpr: loc('uDpr'),
      pill: loc('uPill'),
      pts: loc('uPts'),
      box: loc('uBox'),
      count: loc('uCount'),
      mound: loc('uMound'),
      moundR: loc('uMoundR'),
      lean: loc('uLean'),
      base: loc('uBase'),
      shine: loc('uShine'),
      rim: loc('uRim'),
      glint: loc('uGlint'),
      shadow: loc('uShadow'),
    }

    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    const aLoc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aLoc)
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)
    const quadData = new Float32Array(8)
    const pts = new Float32Array(STRANDS * POINTS * 4)
    const box = new Float32Array(STRANDS * 4)

    // geometry, in canvas px
    let w = 0
    let h = 0
    let dpr = 1
    let rect = cv.getBoundingClientRect()
    const pill = { x: 0, y: 0, w: 0, h: 0, r: 0, ls: 0, P: 1 }

    const fit = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1)
      const box0 = hostEl.getBoundingClientRect()
      w = box0.width + PAD * 2
      h = box0.height + PAD * 2
      cv.width = Math.max(1, Math.round(w * dpr))
      cv.height = Math.max(1, Math.round(h * dpr))
      gl.viewport(0, 0, cv.width, cv.height)
      pill.w = box0.width
      pill.h = box0.height
      pill.x = PAD
      pill.y = PAD
      pill.r = pill.h / 2
      pill.ls = Math.max(0, pill.w - pill.h)
      pill.P = 2 * pill.ls + 2 * Math.PI * pill.r || 1
      rect = cv.getBoundingClientRect()
    }

    /* Walk the pill's outline: position and outward normal at arc length s. */
    const at = (s: number) => {
      const { x, y, w: W, h: H, r, ls, P } = pill
      s = ((s % P) + P) % P
      if (s < ls) return { x: x + r + s, y, nx: 0, ny: -1 }
      s -= ls
      if (s < Math.PI * r) {
        const a = -Math.PI / 2 + s / r
        return { x: x + W - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }
      }
      s -= Math.PI * r
      if (s < ls) return { x: x + W - r - s, y: y + H, nx: 0, ny: 1 }
      s -= ls
      const a = Math.PI / 2 + s / r
      return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r, nx: Math.cos(a), ny: Math.sin(a) }
    }
    /* The nearest point on the pill to (qx, qy), as arc length plus distance. */
    const nearest = (qx: number, qy: number) => {
      const { x, w: W, r, ls } = pill
      const cy = pill.y + r
      const cx = Math.max(x + r, Math.min(x + W - r, qx))
      const dist = Math.hypot(qx - cx, qy - cy) - r
      let s: number
      if (qx > x + W - r) s = ls + (Math.atan2(qy - cy, qx - cx) + Math.PI / 2) * r
      else if (qx < x + r) {
        let a = Math.atan2(qy - cy, qx - cx)
        if (a < -Math.PI / 2) a += Math.PI * 2
        s = 2 * ls + Math.PI * r + (a - Math.PI / 2) * r
      } else s = qy < cy ? qx - (x + r) : ls + Math.PI * r + (x + W - r - qx)
      return { s, dist }
    }
    const loopDiff = (a: number, b: number) => {
      const P = pill.P
      let d = (b - a) % P
      if (d > P / 2) d -= P
      if (d < -P / 2) d += P
      return d
    }

    // ---- run state ----
    let mode: 'idle' | 'seek' | 'grow' | 'hold' | 'snap' = 'idle'
    let grow = 0
    let seekF = 0
    let list: Strand[] = []
    let near = { s: 0, dist: 999 }
    let anchor = { x: -999, y: -999 }
    let stretch = 0
    let mound = 0
    let moundV = 0
    let moundS = 0
    let moundDir = { x: 0, y: 1 }
    let lean = 0
    const pointer = { x: -999, y: -999, inside: false }

    const spawn = () => {
      list = []
      const root = at(near.s)
      for (let k = 0; k < STRANDS; k++) {
        list.push({
          x: new Float32Array(POINTS).fill(root.x),
          y: new Float32Array(POINTS).fill(root.y),
          px: new Float32Array(POINTS).fill(root.x),
          py: new Float32Array(POINTS).fill(root.y),
          spread: (k / (STRANDS - 1)) * 2 - 1 + (Math.random() - 0.5) * 0.12,
          s: near.s,
          slack: 1.03 + Math.random() * 0.1,
          width: 0.85 + Math.random() * 0.4,
          grip: GRIPS[k % GRIPS.length],
          reachK: 0.6 + Math.random() * 0.35,
          ex: root.x,
          ey: root.y,
          follow: 10 + Math.random() * 7,
          phase: Math.random() * 10,
          seg: 0,
        })
      }
      grow = 0
      mode = 'seek'
    }

    const gripAt = (g: [number, number]) => ({ x: anchor.x + g[0], y: anchor.y + g[1] })

    let raf = 0
    let running = false
    let prev = -1
    let t0 = -1
    let keep = true

    const render = (now: number) => {
      const dt = prev < 0 ? 0 : Math.min(0.033, (now - prev) / 1000)
      prev = now
      if (t0 < 0) t0 = now
      if (!w || !h) return
      const time = (now - t0) / 1000

      anchor = { x: pointer.x, y: pointer.y }
      near = nearest(anchor.x, anchor.y)
      const D = Math.max(0, near.dist)
      const present = pointer.inside

      if (mode === 'idle' && present && D < SENSE) spawn()
      else if (mode === 'snap' && present && D < SENSE) mode = 'seek'
      else if (mode === 'seek' && (!present || D > SENSE + 25)) mode = 'snap'
      else if (mode === 'seek' && D < REACH) {
        mode = 'grow'
        grow = 0
      } else if ((mode === 'grow' || mode === 'hold') && (!present || D > RELEASE)) mode = 'snap'

      const holding = mode === 'hold' || mode === 'grow'
      const seeking = mode === 'seek'
      const fT = seeking ? Math.max(0, Math.min(1, (SENSE - D) / Math.max(1, SENSE - REACH))) : holding ? 1 : 0
      seekF += (fT - seekF) * Math.min(1, dt * 5)
      stretch = holding ? Math.min(1, D / Math.max(1, RELEASE)) : 0
      if (mode === 'grow') {
        grow = Math.min(1, grow + dt / 0.3)
        if (grow >= 1) mode = 'hold'
      }

      const cx = pill.x + pill.w / 2
      lean += ((present ? Math.max(-1, Math.min(1, (anchor.x - cx) / (pill.w * 1.5))) : 0) - lean) * Math.min(1, dt * 4)

      // ---- simulate the strands ----
      const spreadPx = Math.max(14, Math.min(pill.w * 0.3, D * 0.4 + 14)) * (seeking ? 0.65 : 1)
      let alive = 0
      for (const st of list) {
        st.s += loopDiff(st.s, near.s + st.spread * spreadPx) * Math.min(1, dt * (mode === 'snap' ? 1.5 : 6))
        const root = at(st.s)
        const rx = root.x - root.nx * 3
        const ry = root.y - root.ny * 3
        let pinTip = false
        const gp = gripAt(st.grip)
        if (seeking) {
          // a pseudopod feeling its way toward the pointer
          const vx = gp.x - rx
          const vy = gp.y - ry
          const vl = Math.hypot(vx, vy) || 1
          const ease = seekF * seekF * (3 - 2 * seekF)
          const dart = Math.pow(Math.max(0, Math.sin(time * 1.9 + st.phase * 3.1)), 10) * 0.28
          const len = Math.max(3, vl * st.reachK * 0.85 * ease * (1 + dart))
          const sway = Math.sin(time * 2.7 + st.phase) * (3 + 9 * ease) + Math.sin(time * 5.3 + st.phase * 2) * 2 * ease
          const tx = rx + (vx / vl) * len - (vy / vl) * sway
          const ty = ry + (vy / vl) * len + (vx / vl) * sway
          const k = 1 - Math.exp(-dt * 6)
          st.ex += (tx - st.ex) * k
          st.ey += (ty - st.ey) * k
          pinTip = true
          st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * (st.slack + 0.06)) / (POINTS - 1)
        } else if (holding) {
          // lunge, coil around the pointer, then trail it like syrup
          let gx = gp.x
          let gy = gp.y
          if (mode === 'grow') {
            const coil = Math.pow(1 - grow, 1.6) * 13
            const a = st.phase + grow * 8.2
            gx += Math.cos(a) * coil
            gy += Math.sin(a) * coil * 0.8
          }
          const k = 1 - Math.exp(-dt * (mode === 'grow' ? 20 + st.follow : st.follow * 1.4))
          st.ex += (gx - st.ex) * k
          st.ey += (gy - st.ey) * k
          pinTip = true
          st.seg = (Math.hypot(st.ex - rx, st.ey - ry) * st.slack) / (POINTS - 1)
        } else {
          st.seg *= Math.exp(-dt * 5.5)
          if (st.seg * (POINTS - 1) > 1.5) alive++
        }

        const damp = mode === 'snap' ? 0.86 : 0.92
        for (let i = 1; i < POINTS; i++) {
          const vx = (st.x[i] - st.px[i]) * damp
          const vy = (st.y[i] - st.py[i]) * damp
          st.px[i] = st.x[i]
          st.py[i] = st.y[i]
          const mid = Math.sin((i / (POINTS - 1)) * Math.PI)
          const wx = Math.sin(time * 1.6 + st.phase + i * 0.55) * 14 * mid
          const wy = Math.cos(time * 1.3 + st.phase * 1.3 + i * 0.45) * 14 * mid
          st.x[i] += vx + wx * dt * dt
          st.y[i] += vy + (260 + wy) * dt * dt
        }
        st.x[0] = st.px[0] = rx
        st.y[0] = st.py[0] = ry
        if (pinTip) {
          st.x[POINTS - 1] = st.ex
          st.y[POINTS - 1] = st.ey
        }
        const seg = Math.max(0.01, st.seg)
        for (let it = 0; it < 12; it++) {
          for (let i = 0; i < POINTS - 1; i++) {
            const dx = st.x[i + 1] - st.x[i]
            const dy = st.y[i + 1] - st.y[i]
            const d = Math.hypot(dx, dy) || 0.0001
            const diff = (d - seg) / d
            const a = i === 0 ? 0 : 0.5
            const b = pinTip && i + 1 === POINTS - 1 ? 0 : i === 0 ? 1 : 0.5
            const m = a + b || 1
            st.x[i] += dx * diff * (a / m)
            st.y[i] += dy * diff * (a / m)
            st.x[i + 1] -= dx * diff * (b / m)
            st.y[i + 1] -= dy * diff * (b / m)
          }
        }
        // a little bending stiffness, so a strand curves like goo
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 1; i < POINTS - 1; i++) {
            st.x[i] += ((st.x[i - 1] + st.x[i + 1]) / 2 - st.x[i]) * 0.22
            st.y[i] += ((st.y[i - 1] + st.y[i + 1]) / 2 - st.y[i]) * 0.22
          }
        }
        if (!Number.isFinite(st.x[POINTS - 1])) {
          st.x.fill(rx)
          st.y.fill(ry)
          st.px.fill(rx)
          st.py.fill(ry)
        }
      }
      if (mode === 'snap' && alive === 0) {
        mode = 'idle'
        list = []
      }

      // the body swells toward the pointer, on a spring so it wobbles after
      const moundTarget = holding ? 5 + 16 * stretch : seeking ? 3 + 9 * seekF : 0
      moundV += ((moundTarget - mound) * 150 - moundV * 9) * dt
      mound += moundV * dt
      if (holding || seeking) {
        moundS += loopDiff(moundS, near.s) * Math.min(1, dt * 6)
        const e = at(moundS)
        const tx = anchor.x - e.x
        const ty = anchor.y - e.y
        const tl = Math.hypot(tx, ty) || 1
        moundDir = { x: e.nx * 0.55 + (tx / tl) * 0.45, y: e.ny * 0.55 + (ty / tl) * 0.45 }
      }

      // ---- upload ----
      const thin = 1 - 0.5 * stretch
      const mains = list.slice(0, STRANDS)
      let minX = 0
      let minY = 0
      let maxX = w
      let maxY = h
      const grow2 = seeking ? 0.55 + 0.45 * seekF : 1
      mains.forEach((st, si) => {
        let bx0 = Infinity
        let by0 = Infinity
        let bx1 = -Infinity
        let by1 = -Infinity
        for (let i = 0; i < POINTS; i++) {
          const f = i / (POINTS - 1)
          // thick where it leaves the body, a fine thread at the pointer
          let r = st.width * (6.0 - 3.6 * f) * thin * grow2
          if (holding) r *= 1 + 0.24 * Math.sin(f * 9 - time * 6 + st.phase) * Math.sin(f * Math.PI)
          if (mode === 'snap') r *= 1.15
          const o = (si * POINTS + i) * 4
          const rr = Math.max(0.55, r)
          pts[o] = st.x[i]
          pts[o + 1] = st.y[i]
          pts[o + 2] = rr
          pts[o + 3] = 1
          bx0 = Math.min(bx0, st.x[i] - rr)
          bx1 = Math.max(bx1, st.x[i] + rr)
          by0 = Math.min(by0, st.y[i] - rr)
          by1 = Math.max(by1, st.y[i] + rr)
        }
        box[si * 4] = bx0
        box[si * 4 + 1] = by0
        box[si * 4 + 2] = bx1
        box[si * 4 + 3] = by1
        minX = Math.min(minX, bx0)
        maxX = Math.max(maxX, bx1)
        minY = Math.min(minY, by0)
        maxY = Math.max(maxY, by1)
      })
      const me = at(moundS)
      const mlen = Math.max(0, mound)
      const mr = mlen > 0.3 ? (9 + spreadPx * 0.32) * Math.min(1, mlen / 6) : 0

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(U.res, cv.width, cv.height)
      gl.uniform1f(U.dpr, dpr)
      gl.uniform4f(U.pill, pill.x, pill.y, pill.w, pill.h)
      gl.uniform4fv(U.pts, pts)
      gl.uniform4fv(U.box, box)
      gl.uniform1f(U.count, mains.length)
      gl.uniform4f(U.mound, me.x - me.nx * 6, me.y - me.ny * 6, me.x + moundDir.x * mlen, me.y + moundDir.y * mlen)
      gl.uniform2f(U.moundR, mr, mr * 0.45)
      gl.uniform1f(U.lean, lean)
      gl.uniform3f(U.base, ...skin.goo)
      gl.uniform3f(U.shine, ...skin.shine)
      gl.uniform1f(U.rim, skin.rim)
      gl.uniform1f(U.glint, skin.glint)
      gl.uniform1f(U.shadow, tone === 'violet' ? 0.26 : 0.2)
      // only shade the box around the goo (plus room for its shadow)
      const pad = 34
      const x0 = Math.max(0, minX - pad)
      const x1 = Math.min(w, maxX + pad)
      const y0 = Math.max(0, minY - pad)
      const y1 = Math.min(h, maxY + pad + 10)
      const X = (v: number) => (v / w) * 2 - 1
      const Y = (v: number) => 1 - (v / h) * 2
      quadData.set([X(x0), Y(y0), X(x1), Y(y0), X(x0), Y(y1), X(x1), Y(y1)])
      gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.DYNAMIC_DRAW)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      keep = mode !== 'idle' || (present && D < SENSE + 60)
    }

    const frame = (now: number) => {
      render(now)
      if (keep) raf = requestAnimationFrame(frame)
      else running = false
    }
    const start = () => {
      if (running) return
      running = true
      prev = -1
      raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height
      if (!pointer.inside) return
      start()
      if (mode === 'idle' && nearest(pointer.x, pointer.y).dist < SENSE) {
        anchor = { x: pointer.x, y: pointer.y }
        near = nearest(pointer.x, pointer.y)
        spawn()
      }
    }
    const onLeave = () => {
      pointer.inside = false
    }
    const onScroll = () => {
      rect = cv.getBoundingClientRect()
    }

    fit()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    // paint the glossy pill once, so the button looks finished before anything moves
    render(performance.now())
    running = false
    cancelAnimationFrame(raf)

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        fit()
        render(performance.now())
      })
      ro.observe(hostEl)
    }

    return () => {
      cancelAnimationFrame(raf)
      running = false
      ro?.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      gl.deleteBuffer(quad)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
    // The goo owns one canvas for its lifetime; nothing here depends on props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (dead) return null

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute z-0"
      style={{ inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)` }}
    />
  )
}
