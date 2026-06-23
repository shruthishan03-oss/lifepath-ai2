import { useState } from 'react'
import { motion } from 'framer-motion'

function CircleProgress({ value = 0 }) {
  const pct = Math.max(0, Math.min(100, value))
  const r = 28
  const c = 2 * Math.PI * r
  const dash = (pct / 100) * c
  return (
    <svg width="68" height="68" viewBox="0 0 72 72">
      <g transform="translate(36,36)">
        <circle r={r} fill="transparent" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle r={r} fill="transparent" stroke="url(#g)" strokeWidth="8" strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round" transform="rotate(-90)" />
      </g>
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <text x="36" y="40" textAnchor="middle" fontSize="12" fill="#e6eef8" fontWeight="600">{value}%</text>
    </svg>
  )
}

export default function PathCard({ path, isBest = false, highlight = false, dimmed = false }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div whileHover={{ y: -6 }} className={`rounded-[20px] p-6 transition transform ${isBest ? 'scale-105 ring-2 ring-indigo-500/60 shadow-lg shadow-indigo-500/20 bg-slate-900/80 border-indigo-500/30' : 'bg-slate-900/60 border border-white/6'} ${dimmed ? 'opacity-70' : 'opacity-100'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {isBest && (
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-primary/20 px-3 py-1 text-xs font-semibold text-brand-primary">
              ⭐ Best Match
            </div>
          )}
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{path.title}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white break-words">{path.salary}</h3>
          <p className="mt-2 text-sm text-slate-300">{path.outlook} outlook • {path.growth} growth</p>
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <CircleProgress value={path.matchScore} />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-800/50 p-3 min-w-0">
          <p className="text-xs text-slate-400">Education roadmap</p>
          <p className="mt-2 text-sm text-slate-200 break-words">{path.roadmap.join(' → ')}</p>
        </div>
        <div className="rounded-xl bg-slate-800/50 p-3 min-w-0">
          <p className="text-xs text-slate-400">Top skills</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {path.skills.map((s) => (
              <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200 break-words">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-white/10 bg-slate-950/70 p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Why this path fits you</p>
            <p className="mt-2 text-sm text-slate-200">{path.fitReason}</p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 transition hover:bg-white/10"
          >
            {expanded ? 'Hide details' : 'View pros & cons'}
          </button>
        </div>

        {expanded && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-300">Pros</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {path.pros?.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-500/10 bg-rose-500/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-rose-300">Cons</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {path.cons?.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-rose-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 flex-wrap">
        <div className="text-sm text-slate-400">Recommended certs</div>
        <div className="flex gap-2 flex-wrap">
          {path.recommendedCerts?.slice(0, 2).map((c) => (
            <span key={c} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200 break-words">{c}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
