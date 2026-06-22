import { motion } from 'framer-motion'
import { Award, Sparkles, Trophy, Zap } from 'lucide-react'
import { BarChart, Bar, Cell, ResponsiveContainer, Tooltip, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts'
import { insightsSummary, skillGapData, futurePaths } from '../data/sampleData'
import AISummaryCard from '../components/AISummaryCard'
import AnimatedDots from '../components/AnimatedDots'
import StepIndicator from '../components/StepIndicator'

const skillRadarData = skillGapData.map((item) => ({ skill: item.skill, readiness: 100 - item.gap }))

const keyOutcomes = [
  { label: 'Pathway confidence', value: '84%', accent: 'bg-indigo-500/10 text-indigo-300' },
  { label: 'Skill readiness', value: '76%', accent: 'bg-cyan-500/10 text-cyan-300' },
  { label: 'Actionable goals', value: '12', accent: 'bg-violet-500/10 text-violet-300' },
]

export default function Insights() {
  const bestPath = futurePaths.reduce((best, p) => (p.matchScore || 0) > (best.matchScore || 0) ? p : best, futurePaths[0])
  return (
    <div className="space-y-10">
      <StepIndicator currentStep={4} />
      <AISummaryCard topPath={bestPath.title} matchScore={bestPath.matchScore} readiness={insightsSummary.readiness} />
      <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
        <AnimatedDots />
        <span>Optimizing skill-to-career alignment and clarifying top recommendations…</span>
      </div>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Deep insights</p>
            <h1 className="mt-3 text-4xl font-bold text-white">AI-powered skill intelligence for confident decisions</h1>
            <p className="mt-2 text-slate-400">Comprehensive analysis including gap identification, readiness assessment, and actionable recommendations.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-secondary/10 px-4 py-2 text-sm text-brand-secondary flex-shrink-0">
            <Sparkles className="h-4 w-4" /> Precision Insights
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Skill Gap Analysis</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Readiness by core capability</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">
              <Award className="h-4 w-4" /> High-priority focus
            </div>
          </div>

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
          <div className="grid gap-4 sm:grid-cols-2">
            {keyOutcomes.map((item) => (
              <div key={item.label} className={`rounded-[28px] border border-white/10 p-5 ${item.accent}`}>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[32px] border border-white/10 bg-slate-950/85 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Skill readiness radar</p>
            <div className="mt-6 h-72 min-h-[18rem]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillRadarData} outerRadius="80%">
                  <PolarGrid stroke="rgba(148, 163, 184, 0.18)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: '#cbd5e1', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar dataKey="readiness" name="Readiness" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} />
                  <Legend wrapperStyle={{ color: '#94a3b8' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="glass-card p-8">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Career Readiness</p>
                  <p className="mt-3 text-4xl font-semibold text-white">{insightsSummary.readiness}%</p>
                </div>
                <div className="rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">Strong</div>
              </div>
              <p className="mt-4 text-sm text-slate-300">Approach investor-grade readiness with a strong focus on growth, skills, and pathway clarity.</p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Top pathway fit</p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                {futurePaths.slice(0, 3).map((path) => (
                  <div key={path.title} className={`rounded-3xl border border-white/10 bg-white/5 p-3 ${path.title === bestPath.title ? 'ring-2 ring-indigo-500/40 shadow-md' : 'opacity-80'}`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-white">{path.title}</p>
                      {path.title === bestPath.title && <div className="text-xs text-brand-primary font-semibold">⭐ Best Match</div>}
                    </div>
                    <p className="text-slate-400">Match {path.matchScore}% • {path.salary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Recommended certifications</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {insightsSummary.certifications.map((item) => (
                      <li key={item} className="break-words">• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Scholarship opportunities</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {insightsSummary.scholarships.map((item) => (
                      <li key={item} className="break-words">• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">AI Suggestions</p>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                {insightsSummary.suggestions.map((item) => (
                  <p key={item} className="break-words">• {item}</p>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Strengths & Weaknesses</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">Strengths</p>
                  <ul className="mt-2 text-sm text-slate-300">
                    {skillGapData.filter((s) => s.gap <= 14).map((s) => (
                      <li key={s.skill} className="break-words">• {s.skill}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Weaknesses</p>
                  <ul className="mt-2 text-sm text-slate-300">
                    {skillGapData.filter((s) => s.gap > 14).map((s) => (
                      <li key={s.skill} className="break-words">• {s.skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Internship Recommendations</p>
              <div className="mt-4 text-sm text-slate-300 space-y-2">
                {insightsSummary.internships.map((i) => (
                  <p key={i} className="break-words">• {i}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] border border-white/10 bg-brand-secondary/10 p-6 text-slate-200">
          <div className="flex items-center gap-3">
            <Trophy className="h-5 w-5 text-cyan-300" />
            <p>This report prioritizes real student outcomes and investor-ready guidance with measurable pathway recommendations.</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
