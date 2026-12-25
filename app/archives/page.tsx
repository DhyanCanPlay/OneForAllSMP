'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Archive, ArrowLeft, ArrowRight, Download, Skull } from 'lucide-react'

const DISCORD = 'https://discord.gg/DruJmbjwEg'

const ARCHIVES = [
  {
    title: 'One For All',
    subtitle: 'Season One',
    description:
      'The world where it all began — original spawns, first bases, and the builds that started the community.',
    href: 'https://drive.google.com/drive/folders/1m2XZ5hPNDf8qbgzRDfvPOFClV4FFCVC9?usp=drive_link',
    image: '/images/building2.png',
  },
  {
    title: 'One For All Revived',
    subtitle: 'World Archive',
    description:
      'The revived world full of comeback builds, new towns, and another chapter of memories with the community.',
    href: 'https://drive.google.com/drive/folders/1LqnVMIFvNmBC9TFBC89h3ORHcoNPqxsN?usp=drive_link',
    image: '/images/exploring1.png',
  },
]

export default function ArchivesPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#04120b] text-zinc-100 selection:bg-amber-400 selection:text-black">
      {/* Nav — matches homepage */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#04120b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="One For All SMP" width={36} height={36} className="rounded-full ring-1 ring-amber-400/50" />
            <span className="font-display whitespace-nowrap text-sm font-black uppercase italic tracking-wide sm:text-lg">
              One For All <span className="text-emerald-400">SMP</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-bold text-zinc-200 transition hover:border-emerald-400/50 hover:text-emerald-300 active:scale-95 sm:inline-flex">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#5865F2] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(88,101,242,0.45)] transition hover:bg-[#4752C4] active:scale-95 sm:px-5">
              <Image src="/images/discord.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
              Join Discord
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <Image src="/images/hero-bg.jpg" alt="" fill priority className="scale-110 object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04120b]/85 via-[#04120b]/75 to-[#04120b]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_30%,rgba(245,197,24,0.16),transparent_55%)]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 lg:pb-20 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-amber-300">
            <Archive className="h-3.5 w-3.5" /> World archives
          </motion.div>
          <h1 className="font-display mt-6 text-[13vw] font-black uppercase italic leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl" aria-label="Old worlds, kept forever">
            {['Old worlds,', 'kept forever.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.12 + i * 0.13, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`block ${i === 1 ? 'text-amber-400 drop-shadow-[0_0_35px_rgba(245,197,24,0.3)]' : 'text-white'}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every world we have played, preserved forever. Download the complete singleplayer
            world saves and revisit the builds, towns, and memories whenever you want.
          </motion.p>
        </div>
      </section>

      {/* Archive cards */}
      <main className="relative px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {ARCHIVES.map((archive, i) => (
            <motion.article
              key={archive.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-amber-400/40"
            >
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image src={archive.image} alt={archive.title} fill loading="lazy" className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width:768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04120b] via-transparent to-transparent" aria-hidden />
                <span className="absolute left-5 top-5 rounded-full border border-amber-400/40 bg-black/60 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300 backdrop-blur">
                  {archive.subtitle}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h2 className="font-display text-3xl font-black uppercase italic leading-none text-white sm:text-4xl">{archive.title}</h2>
                <p className="mt-3 leading-relaxed text-zinc-400">{archive.description}</p>
                <a
                  href={archive.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 font-display text-base font-black uppercase italic tracking-wide text-black transition hover:bg-amber-300 active:scale-[0.98] sm:w-auto"
                >
                  <Download className="h-5 w-5" /> Open world archive
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-5 flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-400/25 bg-gradient-to-r from-emerald-400/10 to-transparent p-7 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-400/15 text-emerald-300">
              <Skull className="h-7 w-7" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-black uppercase italic">The new season is live</h3>
              <p className="mt-1 max-w-xl text-zinc-400">And something green is watching from the trees. No date. No warning.</p>
            </div>
          </div>
          <Link href="/" className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 font-display font-black uppercase italic text-black transition hover:bg-emerald-400 active:scale-[0.98]">
            Back to the season <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </main>

      <footer className="border-t border-white/5 px-5 pb-10 pt-14 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-display select-none text-center text-[13vw] font-black uppercase italic leading-none text-white/[0.045] lg:text-[10rem]">One For All</p>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-zinc-500 sm:flex-row">
            <p>© {new Date().getFullYear()} One For All SMP · play.oneforall.social</p>
            <div className="flex gap-6 font-semibold">
              <Link href="/" className="hover:text-emerald-300">Home</Link>
              <a href={DISCORD} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">Discord</a>
            </div>
          </div>
          <p className="mt-6 text-center text-[11px] uppercase tracking-[0.2em] text-zinc-600">
            Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
          </p>
        </div>
      </footer>
    </div>
  )
}
