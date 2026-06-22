import { motion } from 'framer-motion'
import { Clock3, MapPin } from 'lucide-react'
import { timelineEvents } from '../data/sampleData'
import Milestone from '../components/Milestone'
import StepIndicator from '../components/StepIndicator'

export default function Timeline() {
  return (
    <div className="space-y-10">
      <StepIndicator currentStep={5} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Future timeline</p>
            <h1 className="mt-3 text-4xl font-bold text-white">Your personalized roadmap from school to impact</h1>
            <p className="mt-2 text-slate-400">Interactive milestones highlight recommended next steps, decision points, and career progression benchmarks.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary flex-shrink-0">
            <Clock3 className="h-4 w-4" /> Strategic Roadmap
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Timeline features</p>
            <h2 className="mt-3 text-xl font-semibold text-white">How this roadmap works</h2>
          </div>
          <p className="mt-4 text-slate-300">Each milestone includes context, outcomes, and recommended actions for students.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/8 bg-slate-900/60 p-4">
              <p className="text-sm font-semibold text-slate-400">📍 Milestone Storytelling</p>
              <p className="mt-2 text-sm text-slate-300">Click a milestone to reveal personalized actions and advisories during a demo.</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-slate-900/60 p-4">
              <p className="text-sm font-semibold text-slate-400">🎯 Investor Angle</p>
              <p className="mt-2 text-sm text-slate-300">Visual narrative that ties student progress to measurable outcomes and milestones.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 lg:col-span-2">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Your journey</p>
            <h2 className="mt-3 text-xl font-semibold text-white">Five critical decision points ahead</h2>
          </div>
          <div className="mt-6 space-y-4">
            {timelineEvents.map((event) => (
              <Milestone key={event.year} event={event} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
