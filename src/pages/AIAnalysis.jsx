import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, BarChart3, Sparkles, Activity } from 'lucide-react'
import { futurePaths } from '../data/sampleData'

const messages = [
  'Aligning student values with future pathways...',
  'Simulating education and career growth...',
  'Analyzing skill readiness and opportunity gaps...',
  'Generating premium AI insights for your journey...',
]

export default function AIAnalysis({ profile }) {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState(messages[0])

  useEffect(() => {
    if (progress >= 100) return
    const interval = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(value + Math.floor(Math.random() * 12) + 8, 100)
        return next
      })
    }, 600)
    return () => window.clearInterval(interval)
  }, [progress])

  useEffect(() => {
    const index = Math.min(Math.floor(progress / 25), messages.length - 1)
    setStatus(messages[index])
  }, [progress])

  const results = useMemo(
    () => [
      { label: 'Confidence Score', value: '89%', accent: 'from-cyan-400 to-indigo-500' },
      { label: 'Gap Reduction', value: '72%', accent: 'from-purple-500 to-cyan-400' },
      { label: 'Path Match', value: 'High', accent: 'from-indigo-500 to-purple-500' },
    ],
    [],
  )

  const ranked = useMemo(() => futurePaths.slice().sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)), [])

  return (
    <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="glass-card p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">AI analysis</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Your future is being simulated</h1>
            <p className="mt-4 text-slate-300">This premium analysis combines your profile with pathway forecasts, aptitude, and college opportunity mapping.</p>
          </div>
          <div className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">{profile.grade}</div>
        </div>

        <div className="mt-10 space-y-6">
          <div className="rounded-[24px] bg-slate-950/75 p-6">
            <div className="flex items-center justify-between gap-3 text-slate-300">
              <div>
                <p className="text-sm uppercase tracking-[0.25em]">Current status</p>
                <p className="mt-2 text-lg text-white">{status}</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-secondary/10 px-4 py-2 text-sm text-brand-secondary">
                <Cpu className="h-4 w-4" /> AI Engine
              </div>
            </div>
            <div className="mt-6 h-4 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-300 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-sm text-slate-400">Progress: {progress}%</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {results.map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                <div className={`mt-6 h-2 rounded-full bg-gradient-to-r ${item.accent}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Profile inputs being analyzed</p>
          <div className="mt-3 grid gap-2">
            {['name', 'grade', 'gpa', 'interests', 'skills', 'extracurriculars', 'budget', 'countries', 'careers'].map((k, i) => {
              const done = progress > (i + 1) * 10
              const label = k === 'gpa' ? `GPA: ${profile.gpa}` : k === 'name' ? profile.name : Array.isArray(profile[k]) ? profile[k].join(', ') : profile[k]
              return (
                <div key={k} className={`rounded-xl p-3 flex items-center justify-between ${done ? 'bg-white/3' : 'bg-white/5'} border border-white/6`}>
                  <div>
                    <p className="text-sm text-slate-300 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="mt-1 text-sm text-slate-200">{label}</p>
                  </div>
                  <div className={`h-2.5 w-20 rounded-full ${done ? 'bg-cyan-400/80' : 'bg-white/8'}`} />
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="glass-card p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">AI recommendations</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Top pathway rankings</h2>
            <p className="mt-2 text-sm text-slate-400">Ranked by match score and aligned to your profile.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">
            <Sparkles className="h-4 w-4" /> Premium
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          {ranked.map((p) => (
            <div key={p.title} className="rounded-xl border border-white/8 bg-slate-900/60 p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">{p.title}</p>
                <p className="text-sm text-slate-200 mt-1">Match {p.matchScore}% • {p.salary}</p>
                <p className="mt-2 text-xs text-slate-400">Top certs: {p.recommendedCerts?.slice(0,2).join(', ')}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-400">Growth</div>
                <div className="mt-2 text-lg font-semibold text-white">{p.growth}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
