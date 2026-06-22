import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Activity, ShieldCheck, Star } from 'lucide-react'
import { futurePaths, statsCards, testimonials } from '../data/sampleData'

const featureItems = [
  { title: 'Predictive Pathways', description: 'AI models map your next 10 years across education and careers.', icon: Activity },
  { title: 'Personalized Roadmaps', description: 'Tailored college, certification, and internship recommendations.', icon: ShieldCheck },
  { title: 'Confidence Metrics', description: 'Measure your readiness with skill gaps and growth scoring.', icon: Star },
]

export default function Home({ profile }) {
  return (
    <div className="space-y-14">
      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] xl:gap-16">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-100 shadow-soft"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Demo-ready AI future simulation
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }}>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              See Where Your Choices Can Take You
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              LifePath AI helps students explore multiple possible educational and career pathways before making major life decisions.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-wrap gap-4">
            <a href="/onboarding" className="inline-flex items-center justify-center rounded-3xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">
              Simulate My Future
              <ArrowRight className="ml-3 h-4 w-4" />
            </a>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-300">
              Start with your profile and explore premium AI insights.
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3">
            {featureItems.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div key={feature.title} whileHover={{ y: -6 }} className="glass-card p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-primary/10 text-brand-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-white">{feature.title}</h2>
                  <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="glass-card relative overflow-hidden p-8 text-slate-100">
          <div className="absolute -right-24 top-8 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute -left-20 bottom-16 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="relative space-y-6">
            <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/70 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Student profile</p>
                <p className="mt-2 text-2xl font-semibold text-white">{profile.name}</p>
              </div>
              <div className="rounded-3xl bg-brand-secondary/10 px-4 py-2 text-sm text-brand-secondary">{profile.grade}</div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">GPA</p>
                <p className="mt-3 text-4xl font-semibold text-white">{profile.gpa}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Budget</p>
                <p className="mt-3 text-4xl font-semibold text-white">{profile.budget}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Future pathways</p>
              <div className="mt-4 space-y-4">
                {futurePaths.slice(0, 3).map((path) => (
                  <div key={path.title} className="rounded-3xl bg-white/5 p-4">
                    <p className="font-semibold text-white">{path.title}</p>
                    <p className="mt-1 text-sm text-slate-400">{path.salary} • {path.outlook} outlook</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-card p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Student momentum</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Interactive future pathway visualization</h2>
            </div>
            <div className="rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">Live preview</div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {futurePaths.map((path) => (
              <div key={path.title} className="rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-soft transition hover:-translate-y-1 hover:border-brand-primary/30">
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{path.title}</p>
                  <span className="rounded-2xl bg-white/5 px-3 py-1 text-xs text-slate-300">{path.growth} growth</span>
                </div>
                <p className="mt-5 text-4xl font-semibold text-white">{path.salary}</p>
                <p className="mt-4 text-sm leading-6 text-slate-400">Projected salary and growth score for a data-driven pathway based on your strengths.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-white">What students love</h2>
            <p className="mt-3 text-slate-400">Premium insights, fast direction, and confidence before major decisions.</p>
            <div className="mt-6 space-y-4">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <p className="text-slate-200">“{item.quote}”</p>
                  <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-400">
                    <span>{item.name}</span>
                    <span>{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-white">Performance metrics</h2>
            <div className="mt-6 grid gap-4">
              {statsCards.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-secondary/10 text-brand-secondary">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">{stat.label}</p>
                      <p className="mt-2 text-2xl font-semibold text-white">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
