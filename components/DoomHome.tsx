'use client'

import { useEffect, useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Archive,
  ArrowRight,
  Check,
  Copy,
  Eye,
  Footprints,
  Link2,
  Monitor,
  Skull,
  Smartphone,
  Wind,
} from 'lucide-react'

import { DOOM_MODEL, DOOM_SKIN } from './doomAssets'

const SERVER_IP = 'play.oneforall.social'
const DISCORD = 'https://discord.gg/DruJmbjwEg'
const BEDROCK_ADD = 'minecraft://?addExternalServer=One%20For%20All%20SMP|play.oneforall.social:25665'
const BEDROCK_CONNECT = 'minecraft://connect?serverUrl=play.oneforall.social&serverPort=25665'

/* ---------------------------------- bits ---------------------------------- */

function CopyIp({ big = false, compact = false }: { big?: boolean; compact?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP)
    } catch {
      const el = document.createElement('textarea')
      el.value = SERVER_IP
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  if (compact) {
    return (
      <button
        onClick={copy}
        className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-2xl border border-amber-400/40 bg-black/70 px-4 py-3 text-left backdrop-blur-xl active:scale-[0.98]"
        aria-label="Copy server IP"
      >
        <span className="min-w-0">
          <span className="block truncate font-mono text-sm font-bold text-amber-300">{SERVER_IP}</span>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            {copied ? 'Copied!' : 'Tap to copy IP'}
          </span>
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-400 text-black">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </span>
      </button>
    )
  }
  return (
    <button
      onClick={copy}
      className={`group inline-flex items-center gap-3 rounded-2xl border border-amber-400/40 bg-black/50 text-left backdrop-blur-md transition hover:border-amber-300 hover:bg-black/70 active:scale-[0.98] ${
        big ? 'px-6 py-4' : 'px-5 py-3.5'
      }`}
      aria-label="Copy server IP"
    >
      <span>
        <span className={`block font-mono font-bold text-amber-300 ${big ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'}`}>
          {SERVER_IP}
        </span>
        <span className="block text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          {copied ? 'Copied — see you at spawn' : 'Tap to copy server IP'}
        </span>
      </span>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400 text-black transition group-hover:rotate-6 group-hover:bg-amber-300">
        {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
      </span>
    </button>
  )
}

/** Text that scrambles through phrases, hacker-terminal style. */
function Scramble({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion()
  const [text, setText] = useState(phrases[0])
  useEffect(() => {
    if (reduce) return
    const glyphs = '!<>-_\\/[]{}—=+*^?#01'
    let phrase = 0
    let frame = 0
    let raf = 0
    let hold: ReturnType<typeof setTimeout>
    const run = () => {
      const target = phrases[phrase % phrases.length]
      frame = 0
      const step = () => {
        frame++
        const settled = Math.floor(frame / 2)
        setText(
          target
            .split('')
            .map((c, i) => (c === ' ' || i < settled ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
            .join(''),
        )
        if (settled < target.length) raf = requestAnimationFrame(step)
        else {
          phrase++
          hold = setTimeout(run, 2600)
        }
      }
      step()
    }
    hold = setTimeout(run, 1800)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(hold)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])
  return <span aria-label={phrases[0]}>{text}</span>
}

/** Rising green spores that drift away from the pointer. */
function Spores() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = 0
    let h = 0
    let raf = 0
    const mouse = { x: -9999, y: -9999 }
    const resize = () => {
      const r = canvas.parentElement?.getBoundingClientRect()
      w = canvas.width = Math.floor(r?.width ?? innerWidth)
      h = canvas.height = Math.floor(r?.height ?? innerHeight)
    }
    resize()
    addEventListener('resize', resize)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    addEventListener('pointermove', onMove)
    const count = Math.min(90, Math.floor(innerWidth / 14))
    const parts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2,
      vy: -(0.15 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.25,
      a: 0.25 + Math.random() * 0.65,
      hue: Math.random() < 0.18 ? '245,197,24' : '52,255,150',
    }))
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 12000) {
          const d = Math.sqrt(d2) || 1
          p.x += (dx / d) * 1.6
          p.y += (dy / d) * 1.6
        }
        p.x += p.vx + Math.sin((p.y + p.x) / 60) * 0.18
        p.y += p.vy
        if (p.y < -6) {
          p.y = h + 6
          p.x = Math.random() * w
        }
        if (p.x < -6) p.x = w + 6
        if (p.x > w + 6) p.x = -6
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue},${p.a})`
        ctx.shadowColor = `rgba(${p.hue},0.9)`
        ctx.shadowBlur = 8
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
    }
  }, [reduce])
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
}

/** Button that leans toward the mouse (fine pointers only). */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 })
  const onMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.22)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className="inline-block">
      {children}
    </motion.div>
  )
}

/** Card lit by a halo that follows the pointer. */
function Spotlight({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: ReactPointerEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(52,255,150,0.13), transparent 65%)',
        }}
        aria-hidden
      />
      {children}
    </motion.div>
  )
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!ref.current) return
    if (reduce) {
      ref.current.textContent = String(to)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1400)
          const eased = 1 - Math.pow(1 - t, 3)
          if (ref.current) ref.current.textContent = String(Math.round(to * eased))
          if (t < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, reduce])
  return <span ref={ref}>0</span>
}

function DoomViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let viewer: any = null
    let dead = false
    ;(async () => {
      try {
        const skinview3d = await import('skinview3d')
        if (dead || !canvasRef.current) return
        viewer = new skinview3d.SkinViewer({
          canvas: canvasRef.current,
          width: 420,
          height: 540,
          skin: DOOM_SKIN,
        })
        viewer.animation = new skinview3d.IdleAnimation()
        viewer.animation.speed = 0.6
        viewer.autoRotate = true
        viewer.autoRotateSpeed = 0.06
        viewer.playerObject.rotation.y = 0.35
        viewer.zoom = 0.72
        viewer.fov = 42
        viewer.controls.enableZoom = false
        viewer.controls.enablePan = false
        setReady(true)
      } catch {
        /* fallback image stays */
      }
    })()
    return () => {
      dead = true
      viewer?.dispose?.()
    }
  }, [])
  return (
    <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-emerald-400/30 bg-gradient-to-b from-emerald-950/80 via-[#071a10]/90 to-black/90 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(52,255,150,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(52,255,150,.5) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-16 z-10 flex items-center justify-between px-8 text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-300/80 sm:top-24 sm:px-14">
        <span>Sighting #001</span>
        <span className="inline-flex items-center gap-1.5 text-red-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> Rec
        </span>
      </div>
      <div className="relative aspect-[420/540] w-full">
        {!ready && (
          <Image src={DOOM_MODEL} unoptimized alt="Doctor Doom in One For All SMP" fill priority className="object-cover object-top" />
        )}
        <canvas
          ref={canvasRef}
          width={420}
          height={540}
          style={{ touchAction: 'pan-y' }}
          className={`absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing ${ready ? 'opacity-100' : 'opacity-0'}`}
          aria-label="Interactive 3D Doctor Doom — drag to rotate"
        />
      </div>
      <div className="relative flex items-center justify-between border-t border-white/10 bg-black/50 px-6 py-4 backdrop-blur">
        <div>
          <p className="font-display text-lg font-black uppercase italic tracking-wide text-white">Doctor Doom</p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">Drag him. He allows it.</p>
        </div>
        <Skull className="h-7 w-7 text-amber-400" />
      </div>
    </div>
  )
}

const SIGHTINGS = [
  {
    icon: Eye,
    tag: 'Report 01 — The Trees',
    title: 'He watches. He does not move.',
    body: 'Players keep spotting a green figure standing between the trees near spawn. No name tag. No footsteps. Just… watching.',
  },
  {
    icon: Wind,
    tag: 'Report 02 — Green Smoke',
    title: 'Look at him, and he is gone.',
    body: 'Stare too long and the figure slips behind cover. A second later — green smoke, and nothing left but the feeling you were seen first.',
  },
  {
    icon: Footprints,
    tag: 'Report 03 — The Warning',
    title: '“Hell answers to me.”',
    body: 'Those who got close enough heard one line before he vanished. Nobody has fought him yet. That changes soon.',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
}


/* ------------------------------ Doom Cipher ------------------------------ */

const RUNES: Record<string, { label: string; paths: string[]; circle?: boolean }> = {
  A: { label: 'A / soft O', paths: ['M12 15 L21 8 L21 31 L29 24'] },
  C: { label: 'C (soft)', paths: ['M20 7 L33 20 L20 33 L7 20 Z'] },
  K: { label: 'C hard · K · Q', paths: ['M11 9 L29 31', 'M29 9 L11 31', 'M15 7 L19 11', 'M25 29 L21 33'] },
  D: { label: 'D', paths: ['M10 8 V32', 'M30 8 V32', 'M10 8 L30 32', 'M30 8 L10 32'] },
  E: { label: 'E', paths: ['M14 32 V8 L27 16'] },
  I: { label: 'I / EE', paths: ['M15 8 V32', 'M15 17 L27 25'] },
  F: { label: 'F', paths: ['M13 13 L27 27', 'M27 13 L13 27'], circle: true },
  V: { label: 'V / FF', paths: ['M10 32 V8 L20 19 L30 8 V32', 'M14 21 L20 27 L26 21'] },
  G: { label: 'G', paths: ['M28 10 L13 17 L16 24 L29 18', 'M16 24 L27 31'] },
  H: { label: 'H', paths: ['M13 7 L27 19', 'M27 7 L13 19', 'M13 21 L27 33', 'M27 21 L13 33'] },
  J: { label: 'J', paths: ['M11 8 L20 18 L29 8', 'M20 18 V32'] },
  L: { label: 'L', paths: ['M8 32 L20 8 L32 32', 'M14 32 L21 17', 'M20 32 L24 22'] },
  M: { label: 'M', paths: ['M28 7 V33', 'M28 7 L12 15 L28 20', 'M28 20 L12 25 L28 33'] },
  N: { label: 'N', paths: ['M11 8 V32', 'M29 8 V32', 'M11 14 L20 21 L29 14', 'M11 27 L20 20 L29 27'] },
  O: { label: 'O / OU', paths: ['M24 7 L13 15 L17 24 L13 30 L24 33 L29 20 Z'] },
  P: { label: 'P', paths: ['M29 8 L13 14 L26 19 L13 25 L29 32', 'M29 8 V32'] },
  R: { label: 'R', paths: ['M26 8 V32', 'M26 14 L14 20 L12 27', 'M14 20 L26 24'] },
  S: { label: 'S', paths: ['M12 8 V32', 'M28 8 V32', 'M12 27 L28 13'] },
  T: { label: 'T', paths: ['M11 16 L20 7 L29 16', 'M20 12 V21', 'M20 21 L27 27 L20 33 L13 27 Z'] },
  U: { label: 'U', paths: ['M13 8 L28 20 L13 32'] },
}
const RUNE_ORDER = ['A','C','K','D','E','I','F','V','G','H','J','L','M','N','O','P','R','S','T','U']
const MYSTERY = [
  { label: 'Mystery rune 1', paths: ['M20 6 L29 15 L20 24 L11 15 Z', 'M14 24 L9 33', 'M26 24 L31 33', 'M20 24 V30'] },
  { label: 'Mystery rune 2', paths: ['M28 7 L12 20 L28 33 Z'] },
]

function Rune({ paths, circle = false, className = 'h-10 w-10' }: { paths: string[]; circle?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden>
      {circle && <circle cx="20" cy="20" r="12.5" />}
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

function DoomCipher() {
  const [text, setText] = useState('DOOM IS HERE')
  const chars = text.toUpperCase().slice(0, 42).split('')
  return (
    <section id="cipher" className="relative scroll-mt-20 overflow-hidden px-5 py-20 sm:px-8 lg:py-28">
      <div className="absolute right-0 top-24 h-[420px] w-[620px] max-w-none rounded-full bg-emerald-500/10 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl">
        <motion.p {...fadeUp} className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-emerald-400">
          Doomscript · Latverian runes
        </motion.p>
        <motion.h2 {...fadeUp} className="font-display mt-4 text-4xl font-black uppercase italic leading-[0.95] sm:text-7xl">
          The Doom <span className="text-emerald-400">Cipher.</span>
        </motion.h2>
        <motion.p {...fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Carved messages have started appearing near spawn. Type below — Doomscript writes it back.
          Some letters have no rune. Yet.
        </motion.p>

        <motion.div {...fadeUp} className="mt-12 rounded-3xl border border-emerald-400/25 bg-black/50 p-5 backdrop-blur sm:p-8">
          <label htmlFor="cipher-input" className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-500">
            Your message
          </label>
          <input
            id="cipher-input"
            value={text}
            onChange={(e) => setText(e.target.value.replace(/[^a-zA-Z ]/g, ''))}
            maxLength={42}
            placeholder="TYPE SOMETHING"
            className="font-display mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-xl font-black uppercase italic tracking-wide text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400/60 sm:text-2xl"
          />
          <div className="mt-6 flex min-h-[76px] flex-wrap items-center gap-x-2 gap-y-3 rounded-2xl border border-dashed border-emerald-400/30 bg-emerald-400/[0.04] px-4 py-4" aria-live="polite">
            {chars.length === 0 && <span className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-600">The stone is blank…</span>}
            {chars.map((c, i) =>
              c === ' ' ? (
                <span key={i} className="w-5" />
              ) : RUNES[c] ? (
                <motion.span key={`${i}-${c}`} initial={{ opacity: 0, y: 8, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} className="text-emerald-400 drop-shadow-[0_0_10px_rgba(52,255,150,0.45)]" title={c}>
                  <Rune paths={RUNES[c].paths} circle={RUNES[c].circle} className="h-11 w-11 sm:h-12 sm:w-12" />
                </motion.span>
              ) : (
                <span key={i} title={`No rune exists for ${c} yet`} className="grid h-11 w-11 place-items-center rounded-lg border border-amber-400/50 font-mono text-lg font-bold text-amber-300 sm:h-12 sm:w-12">
                  ?
                </span>
              ),
            )}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
            No rune exists yet: <span className="font-bold text-amber-300">B · W · Y · Z</span>
          </p>
        </motion.div>

        <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-5 sm:gap-3 lg:grid-cols-10">
          {RUNE_ORDER.map((letter, i) => (
            <motion.button
              key={letter}
              type="button"
              onClick={() => setText((t) => (t + letter).slice(0, 42))}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: (i % 10) * 0.04, duration: 0.45 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-4 text-center transition hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-400/10 active:scale-95"
              aria-label={`Add rune for ${RUNES[letter].label}`}
            >
              <span className="mx-auto block w-fit text-emerald-400 transition group-hover:drop-shadow-[0_0_12px_rgba(52,255,150,0.8)]">
                <Rune paths={RUNES[letter].paths} circle={RUNES[letter].circle} className="h-9 w-9 sm:h-10 sm:w-10" />
              </span>
              <span className="mt-2 block font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-500 sm:text-[10px]">{RUNES[letter].label}</span>
            </motion.button>
          ))}
          {MYSTERY.map((m) => (
            <div key={m.label} className="rounded-2xl border border-amber-400/40 bg-amber-400/[0.05] px-2 py-4 text-center">
              <span className="mx-auto block w-fit text-amber-400">
                <Rune paths={m.paths} className="h-9 w-9 sm:h-10 sm:w-10" />
              </span>
              <span className="mt-2 block font-mono text-[9px] font-bold uppercase tracking-wider text-amber-200/80 sm:text-[10px]">{m.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-600">
          Tap a rune to carve it · Two runes remain untranslated
        </p>
      </div>
    </section>
  )
}

/* ---------------------------------- page ---------------------------------- */

export default function DoomHome() {
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [intro, setIntro] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  // hero mouse parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const bgX = useSpring(useTransform(mx, [-1, 1], [14, -14]), { stiffness: 60, damping: 18 })
  const bgY = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 60, damping: 18 })
  const tiltY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 90, damping: 16 })
  const tiltX = useSpring(useTransform(my, [-1, 1], [5, -5]), { stiffness: 90, damping: 16 })
  const textX = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 60, damping: 18 })

  // quote grows as it scrolls through
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const { scrollYProgress: quoteProgress } = useScroll({ target: quoteRef, offset: ['start end', 'start center'] })
  const quoteScale = useTransform(quoteProgress, [0, 1], [0.92, 1])
  const quoteOpacity = useTransform(quoteProgress, [0, 1], [0.35, 1])

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const t = setTimeout(() => setIntro(false), reduce ? 0 : 1100)
    return () => {
      removeEventListener('scroll', onScroll)
      clearTimeout(t)
    }
  }, [reduce])

  const onHeroMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse' || reduce) return
    mx.set((e.clientX / innerWidth) * 2 - 1)
    my.set((e.clientY / innerHeight) * 2 - 1)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#04120b] text-zinc-100 selection:bg-amber-400 selection:text-black">
      {/* intro veil */}
      <motion.div
        initial={false}
        animate={{ opacity: intro ? 1 : 0, pointerEvents: intro ? 'auto' : 'none' }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="fixed inset-0 z-[90] grid place-items-center bg-[#020a06]"
        aria-hidden={!intro}
      >
        <div className="text-center">
          <div className="mx-auto flex w-fit gap-5">
            <span className="h-3 w-8 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,255,150,0.9)]" />
            <span className="h-3 w-8 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,255,150,0.9)]" />
          </div>
          <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.45em] text-emerald-300">
            He is watching
          </p>
        </div>
      </motion.div>

      {/* scroll progress */}
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400" aria-hidden />

      {/* film grain */}
      <div
        className="pointer-events-none fixed inset-0 z-[70] opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      {/* Nav */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? 'border-white/10 bg-[#04120b]/85 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl' : 'border-white/5 bg-[#04120b]/40 backdrop-blur-md'
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${scrolled ? 'h-14' : 'h-16 sm:h-[72px]'}`}>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="One For All SMP" width={36} height={36} className="rounded-full ring-1 ring-amber-400/50" />
            <span className="font-display whitespace-nowrap text-sm font-black uppercase italic tracking-wide sm:text-lg">
              One For All <span className="text-emerald-400">SMP</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-zinc-300 md:flex">
            {[
              ['#doom', 'Doom'],
              ['#cipher', 'Cipher'],
              ['#join', 'Join'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="group relative py-2 transition hover:text-emerald-300">
                {label}
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-emerald-400 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <Link href="/archives" className="group relative py-2 transition hover:text-emerald-300">
              Archives
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-emerald-400 transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </nav>
          <Magnetic>
            <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#5865F2] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(88,101,242,0.45)] transition hover:bg-[#4752C4] active:scale-95 sm:px-5">
              <Image src="/images/discord.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
              Join Discord
            </a>
          </Magnetic>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-16" onPointerMove={onHeroMove}>
        <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-6" aria-hidden>
          <Image src="/images/hero-bg.jpg" alt="" fill priority className="scale-110 object-cover object-center" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#04120b]/80 via-[#04120b]/70 to-[#04120b]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(16,185,129,0.30),transparent_55%)]" aria-hidden />
        <Spores />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-28 lg:pt-24">
          <motion.div style={{ x: textX }}>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <Scramble phrases={['Season live · Java + Bedrock', 'He is watching', 'No date · No warning']} />
            </motion.div>
            <h1 className="font-display mt-6 text-[16vw] font-black uppercase italic leading-[0.88] tracking-tight sm:text-8xl lg:text-[7.5rem]" aria-label="One For All SMP">
              {['One', 'For All'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.13, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-white"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.51, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-emerald-400 drop-shadow-[0_0_35px_rgba(52,255,150,0.35)]"
                >
                  SMP
                </motion.span>
              </span>
            </h1>
            <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-xl">
              The season has begun — public survival, whole-server events, and something green
              watching from the trees. <span className="font-semibold text-white">And he is already watching.</span>
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-8 flex flex-wrap items-center gap-4">
              <CopyIp big />
              <Magnetic>
                <a href="#doom" className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-display text-base font-black uppercase italic tracking-wide text-black shadow-[0_12px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-400 active:scale-[0.98]">
                  Who is watching? <ArrowRight className="h-5 w-5" />
                </a>
              </Magnetic>
            </motion.div>
            <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5 lg:mt-12">
              <div className="px-3 first:pl-0 sm:px-4">
                <dt className="sr-only">Players last season</dt>
                <dd className="font-display whitespace-nowrap text-xl font-black uppercase italic text-white sm:text-2xl">
                  <CountUp to={552} />
                </dd>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px]">Players last season</dd>
              </div>
              <div className="px-3 sm:px-4">
                <dt className="sr-only">Doom invasion</dt>
                <dd className="font-display whitespace-nowrap text-xl font-black uppercase italic text-white sm:text-2xl">???</dd>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px]">Doom invasion</dd>
              </div>
              <div className="px-3 sm:px-4">
                <dt className="sr-only">Both welcome</dt>
                <dd className="font-display whitespace-nowrap text-[11px] font-black uppercase italic text-white sm:text-2xl">Java + Bedrock</dd>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px]">Both welcome</dd>
              </div>
            </motion.dl>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="[perspective:1200px]">
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }} className="relative mx-auto w-full max-w-[430px]">
              <div className="absolute -inset-8 rounded-full bg-emerald-500/20 blur-3xl" aria-hidden />
              <div className="relative">
                <DoomViewer />
              </div>
            </motion.div>
            <div className="mx-auto mt-6 max-w-[430px] rounded-3xl border border-red-500/25 bg-black/55 p-6 text-center backdrop-blur-xl">
              <p className="flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-red-400">
                <Skull className="h-4 w-4" /> Doom is watching
              </p>
              <p className="font-display mt-3 text-3xl font-black uppercase italic leading-none text-white sm:text-4xl">
                No date. <span className="text-emerald-400">No warning.</span>
              </p>
              <p className="mt-3 text-sm text-zinc-400">Just green smoke — and then he is gone. For now.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-amber-400/25 bg-amber-400 py-3 text-black" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display whitespace-nowrap text-sm font-black uppercase italic tracking-wide sm:text-lg">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {['Doom is watching', 'Season live', 'No date. No warning.', 'Java + Bedrock', 'The cipher is real', 'play.oneforall.social'].map((t) => (
                <span key={t} className="flex items-center gap-10">
                  {t} <Skull className="h-5 w-5" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Doom tease */}
      <section id="doom" className="relative scroll-mt-20 overflow-hidden px-5 py-20 sm:px-8 lg:py-32">
        <div className="absolute left-1/2 top-0 h-[480px] w-[820px] max-w-none -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl">
          <motion.p {...fadeUp} className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-emerald-400">
            Sightings reported · Date unknown
          </motion.p>
          <motion.h2 {...fadeUp} className="font-display mt-4 max-w-4xl text-4xl font-black uppercase italic leading-[0.95] sm:text-7xl">
            He is already <span className="text-emerald-400">here.</span>
          </motion.h2>
          <motion.p {...fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            The invasion has not started. The sightings have. Since launch, players have been
            reporting the same figure — and every report ends the same way: green smoke.
          </motion.p>
          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            {SIGHTINGS.map((s, i) => (
              <Spotlight key={s.tag} delay={i * 0.09} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-emerald-400/40">
                <s.icon className="relative h-9 w-9 text-emerald-400 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                <p className="relative mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-500">{s.tag}</p>
                <h3 className="font-display relative mt-3 text-2xl font-black uppercase italic leading-tight text-white">{s.title}</h3>
                <p className="relative mt-3 leading-relaxed text-zinc-400">{s.body}</p>
              </Spotlight>
            ))}
          </div>
          <motion.blockquote
            ref={quoteRef}
            style={{ scale: quoteScale, opacity: quoteOpacity }}
            className="mt-12 rounded-3xl border border-amber-400/25 bg-gradient-to-r from-amber-400/10 via-transparent to-emerald-400/10 px-6 py-10 text-center lg:mt-14 sm:px-8"
          >
            <p className="font-display text-2xl font-black uppercase italic text-white sm:text-5xl">
              “Hell answers to me. <span className="text-amber-400">For I am Doom.”</span>
            </p>
            <cite className="mt-4 block font-mono text-[11px] font-bold uppercase not-italic tracking-[0.3em] text-zinc-500">
              Last words heard before the smoke
            </cite>
          </motion.blockquote>
        </div>
      </section>

      <DoomCipher />

      {/* Join */}
      <section id="join" className="scroll-mt-20 px-5 pb-28 pt-4 sm:px-8 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <motion.p {...fadeUp} className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-emerald-400">
            Get in before he finds you
          </motion.p>
          <motion.h2 {...fadeUp} className="font-display mt-4 text-4xl font-black uppercase italic leading-none sm:text-6xl">
            Join in <span className="text-emerald-400">one minute.</span>
          </motion.h2>
          <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-3">
            <Spotlight className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
              <Monitor className="relative h-9 w-9 text-amber-400" />
              <h3 className="font-display relative mt-6 text-2xl font-black uppercase italic">Java</h3>
              <p className="relative mt-3 leading-relaxed text-zinc-400">Multiplayer → Add Server → paste the IP. Premium or cracked, both work.</p>
              <div className="relative mt-6"><CopyIp /></div>
            </Spotlight>
            <Spotlight delay={0.09} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8">
              <Smartphone className="relative h-9 w-9 text-emerald-400" />
              <h3 className="font-display relative mt-6 text-2xl font-black uppercase italic">Bedrock</h3>
              <p className="relative mt-3 leading-relaxed text-zinc-400">
                One tap adds the server straight into Minecraft — same address, port <span className="font-mono font-bold text-white">25665</span>. Phone and Windows players land in the same world.
              </p>
              <div className="relative mt-6 flex flex-col gap-3">
                <a href={BEDROCK_ADD} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-display text-base font-black uppercase italic tracking-wide text-black shadow-[0_12px_40px_rgba(16,185,129,0.4)] transition hover:bg-emerald-400 active:scale-[0.98]">
                  <Smartphone className="h-5 w-5" /> Add to Minecraft
                </a>
                <a href={BEDROCK_CONNECT} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 px-6 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-400/10 active:scale-[0.98]">
                  Direct connect instead
                </a>
                <CopyIp />
              </div>
            </Spotlight>
            <Spotlight delay={0.18} className="rounded-3xl border border-[#5865F2]/40 bg-[#5865F2]/10 p-7 sm:p-8">
              <Link2 className="relative h-9 w-9 text-[#8b96ff]" />
              <h3 className="font-display relative mt-6 text-2xl font-black uppercase italic">Link Discord</h3>
              <p className="relative mt-3 leading-relaxed text-zinc-400">Join the Discord and link your account in #link-account to get whitelisted and your roles.</p>
              <Magnetic>
                <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="relative mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#5865F2] px-6 py-3.5 font-bold text-white transition hover:bg-[#4752C4] active:scale-[0.98]">
                  <Image src="/images/discord.svg" alt="" width={20} height={20} className="h-5 w-5" />
                  Open Discord <ArrowRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </Spotlight>
          </div>

          {/* Gallery: snap-scroll on mobile, grid on desktop */}
          <div className="-mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible">
            {[
              ['/images/building2.png', 'Community builds'],
              ['/images/exploring1.png', 'Cliffside cities'],
              ['/images/fighting1.png', 'Survival, but make it cinema'],
            ].map(([src, alt], i) => (
              <motion.figure
                key={src}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.07, duration: 0.55 }}
                className="group relative aspect-[16/10] w-[82%] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 sm:w-[60%] lg:w-auto"
              >
                <Image src={src} alt={alt} fill loading="lazy" className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width:1024px) 82vw, 33vw" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-6 pb-5 pt-14 font-display text-base font-black uppercase italic sm:text-lg">
                  {alt}
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <motion.div {...fadeUp} className="mt-5 flex flex-col items-start justify-between gap-6 rounded-3xl border border-amber-400/25 bg-gradient-to-r from-amber-400/10 to-transparent p-7 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
                <Archive className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-black uppercase italic">Old worlds, kept forever</h3>
                <p className="mt-1 max-w-xl text-zinc-400">Season One and One For All Revived are preserved in the archives — download the full world saves and walk your old bases again.</p>
              </div>
            </div>
            <Magnetic>
              <Link href="/archives" className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 font-display font-black uppercase italic text-black transition hover:bg-amber-300 active:scale-[0.98]">
                Open archives <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-5 pb-28 pt-14 sm:px-8 lg:pb-10 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-display select-none text-center text-[13vw] font-black uppercase italic leading-none text-white/[0.045] lg:text-[10rem]">One For All</p>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-zinc-500 sm:flex-row">
            <p>© {new Date().getFullYear()} One For All SMP · {SERVER_IP}</p>
            <div className="flex gap-6 font-semibold">
              <a href="#doom" className="hover:text-emerald-300">Doom</a>
              <a href="#join" className="hover:text-emerald-300">Join</a>
              <Link href="/archives" className="hover:text-emerald-300">Archives</Link>
              <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">Discord</a>
            </div>
          </div>
          <p className="mt-6 text-center text-[11px] uppercase tracking-[0.2em] text-zinc-600">
            Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
          </p>
        </div>
      </footer>

      {/* Mobile sticky join bar */}
      <div className="fixed inset-x-3 bottom-3 z-[60] flex gap-2 lg:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <CopyIp compact />
        <a
          href={DISCORD}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join Discord"
          className="grid w-14 shrink-0 place-items-center rounded-2xl bg-[#5865F2] text-white shadow-[0_10px_35px_rgba(88,101,242,0.5)] active:scale-95"
        >
          <Image src="/images/discord.svg" alt="Discord" width={26} height={26} className="h-[26px] w-[26px]" />
        </a>
      </div>
    </div>
  )
}
