import { motion } from 'framer-motion'
import { BarChart3, Award, Sparkles, Trophy, Zap } from 'lucide-react'
import { BarChart, Bar, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { insightsSummary, skillGapData, futurePaths } from '../data/sampleData'

export default function Insights() {
  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Deep insights</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Skill intelligence for confident student decisions.</h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-secondary/10 px-4 py-2 text-sm text-brand-secondary">
            <Sparkles className="h-4 w-4" /> AI Suggestions
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Skill Gap Analysis</p>
          <div className="mt-8 h-80 rounded-[32px] bg-slate-950/85 p-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillGapData} layout="vertical" margin={{ top: 10, right: 24, left: 12, bottom: 10 }}>
                <Bar dataKey="gap" radius={[12, 12, 12, 12]}>
                  {skillGapData.map((entry) => (
                    <Cell key={entry.skill} fill={entry.gap > 18 ? '#7c3aed' : '#06b6d4'} />
                  ))}
                </Bar>
                <Tooltip contentStyle={{ background: 'rgba(15, 23, 42, 0.94)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: 16 }} itemStyle={{ color: '#e2e8f0' }} labelStyle={{ color: '#94a3b8' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
          <div className="grid gap-4">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Career Readiness</p>
                  <p className="mt-3 text-4xl font-semibold text-white">{insightsSummary.readiness}%</p>
                </div>
                <div className="rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">Strong</div>
              </div>
              <p className="mt-4 text-sm text-slate-300">Your profile is approaching investor-level readiness for college and career planning.</p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Recommended certifications</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {insightsSummary.certifications.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Scholarship opportunities</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {insightsSummary.scholarships.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">AI Suggestions</p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                {insightsSummary.suggestions.map((item) => (
                  <p key={item}>• {item}</p>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Strengths & Weaknesses</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">Strengths</p>
                  <ul className="mt-2 text-sm text-slate-300">
                    {skillGapData.filter(s=>s.gap<=14).map(s => (<li key={s.skill}>• {s.skill}</li>))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Weaknesses</p>
                  <ul className="mt-2 text-sm text-slate-300">
                    {skillGapData.filter(s=>s.gap>14).map(s => (<li key={s.skill}>• {s.skill}</li>))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Internship Recommendations</p>
              <div className="mt-4 text-sm text-slate-300">
                {insightsSummary.internships.map(i => (<p key={i}>• {i}</p>))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div className="flex items-center gap-3 text-slate-300">
                <Trophy className="h-5 w-5 text-cyan-300" />
                <p className="text-sm">Scholarship and internship recommendations are tailored to your profile strengths.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
