import { motion } from 'framer-motion'
import { Clock3, MapPin } from 'lucide-react'
import { timelineEvents } from '../data/sampleData'
import Milestone from '../components/Milestone'

export default function Timeline() {
  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Future timeline</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">A visual roadmap from school to senior roles</h1>
            <p className="mt-2 text-slate-400">Interactive milestones highlight recommended next steps and decision points.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">
            <Clock3 className="h-4 w-4" /> Timeline preview
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Milestone storytelling</p>
          <p className="mt-4 text-slate-300">Each milestone includes context, outcomes, and recommended actions for students.</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-white/8 bg-slate-900/60 p-4">
              <p className="text-sm text-slate-400">How to use</p>
              <p className="mt-2 text-sm text-slate-300">Click a milestone to reveal personalized actions and advisories during a demo.</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-slate-900/60 p-4">
              <p className="text-sm text-slate-400">Investor angle</p>
              <p className="mt-2 text-sm text-slate-300">Visual narrative that ties student progress to measurable outcomes.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 lg:col-span-2">
          <div className="space-y-6">
            {timelineEvents.map((event) => (
              <Milestone key={event.year} event={event} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
