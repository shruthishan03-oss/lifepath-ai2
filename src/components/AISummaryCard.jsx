import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Zap } from 'lucide-react'

export default function AISummaryCard({ topPath = 'UX/UI Designer', matchScore = 86, readiness = 84 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="glass-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm uppercase tracking-[0.25em] text-brand-primary font-semibold">AI Career Recommendation</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white break-words">
            Based on your profile, <span className="text-brand-primary">{topPath}</span> is your strongest predicted path.
          </h2>
          <p className="mt-2 text-slate-400">Confidence based on skills, interests, and academic profile.</p>
        </div>

        <div className="flex-shrink-0">
          <div className="rounded-3xl bg-brand-primary/10 border border-brand-primary/20 px-5 py-4 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-[0.2em]">Match Score</p>
            <p className="mt-2 text-3xl font-bold text-brand-primary">{matchScore}%</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/8 bg-slate-900/40 p-3 flex items-center gap-3">
          <div className="rounded-full bg-cyan-500/10 p-2">
            <TrendingUp className="h-4 w-4 text-cyan-300" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Career Growth</p>
            <p className="text-sm font-semibold text-white">Very High (2026-2030)</p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-slate-900/40 p-3 flex items-center gap-3">
          <div className="rounded-full bg-indigo-500/10 p-2">
            <Zap className="h-4 w-4 text-indigo-300" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Profile Readiness</p>
            <p className="text-sm font-semibold text-white">{readiness}% aligned</p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">💡 This recommendation updates as you refine your profile and take actions.</p>
    </motion.div>
  )
}
