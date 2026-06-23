import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { futurePaths, statsCards, insightsSummary, portfolioDocuments } from '../data/sampleData'
import PathCard from '../components/PathCard'
import StatCard from '../components/StatCard'
import StepIndicator from '../components/StepIndicator'
import AISummaryCard from '../components/AISummaryCard'
import AnimatedDots from '../components/AnimatedDots'

export default function Dashboard() {
  const [highlight, setHighlight] = useState(null)

  const avgMatch = useMemo(() => Math.round(futurePaths.reduce((s, p) => s + (p.matchScore || 0), 0) / futurePaths.length), [])
  const avgSalary = useMemo(() => {
    const nums = futurePaths.map((p) => Number(p.salary.replace(/[^0-9]/g, '')))
    const avg = Math.round(nums.reduce((a, b) => a + b, 0) / nums.length)
    return `$${(avg / 1).toLocaleString()}`
  }, [])

  const bestPath = useMemo(() => futurePaths.reduce((best, p) => (p.matchScore || 0) > (best.matchScore || 0) ? p : best), [])
  const documentCount = portfolioDocuments.length
  const topImpact = insightsSummary.credentialImpact[0]
  const categories = Array.from(new Set(portfolioDocuments.map((doc) => doc.category)))

  return (
    <div className="space-y-10">
      <StepIndicator currentStep={3} />

      <AISummaryCard topPath={bestPath.title} matchScore={bestPath.matchScore} readiness={84} />

      <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
        <AnimatedDots />
        <span>Analyzing academic profile and aligning top career matches…</span>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Recommendation confidence</p>
            <h2 className="mt-3 text-4xl font-semibold text-white">How credentials influence AI career recommendations</h2>
            <p className="mt-2 text-slate-400">Explore the document impact factors that make the recommendation feel explainable and trustworthy.</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
            <div className="font-semibold text-white">Best match: {bestPath.title}</div>
            <p className="mt-2">AI justification is built from academic performance, certifications, and leadership evidence.</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {insightsSummary.credentialImpact.map((item) => (
            <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                <p className="text-lg font-semibold text-white">+{item.value}%</p>
              </div>
              <div className="mt-4 h-3 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{ width: `${item.value * 1.5}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Application readiness tracker</p>
          <div className="mt-6 space-y-4">
            {insightsSummary.readinessFactors.map((item) => (
              <div key={item.label} className="rounded-3xl bg-slate-900/70 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">{item.label}</p>
                    <p className="mt-1 text-xs text-slate-500">Target {item.target}%</p>
                  </div>
                  <p className="text-sm font-semibold text-white">{item.current}%</p>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" style={{ width: `${item.current}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div>
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Career pathways</p>
          <h2 className="mt-3 text-3xl font-bold text-white">Three high-impact routes for your future</h2>
          <p className="mt-2 text-slate-400">Each pathway shows salary, growth, and education requirements tailored to your profile.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {futurePaths.map((path) => (
            <div key={path.title} onMouseEnter={() => setHighlight(path.title)} onMouseLeave={() => setHighlight(null)}>
              <PathCard
                path={path}
                isBest={path.title === bestPath.title}
                dimmed={bestPath && path.title !== bestPath.title}
                highlight={highlight === path.title}
              />
            </div>
          ))}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="glass-card p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Market intelligence</p>
            <h3 className="mt-3 text-2xl font-bold text-white">Demand forecast across sectors</h3>
            <p className="mt-2 text-sm text-slate-400">Five-year hiring trends and opportunity sizing for each pathway.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-300 flex-shrink-0">
            <Award className="h-4 w-4 text-cyan-300" /> Data-backed view
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {statsCards.map((s) => (
            <StatCard key={s.label} title={s.label} value={s.value} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
