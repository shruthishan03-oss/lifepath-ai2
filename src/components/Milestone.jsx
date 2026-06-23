import { motion } from 'framer-motion'

export default function Milestone({ event }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="relative overflow-hidden rounded-[20px] border border-white/8 bg-slate-900/60 p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-300 font-semibold">{event.year}</div>
        <div className="min-w-0">
          <h4 className="text-lg font-semibold text-white">{event.title}</h4>
          <p className="mt-2 text-sm text-slate-300">{event.description}</p>
          {event.achievement && (
            <p className="mt-3 rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-200">Achievement: {event.achievement}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
