import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ClipboardList, Layers, MapPin, Star, Wallet } from 'lucide-react'
import StepIndicator from '../components/StepIndicator'

const steps = [
  { title: 'About You', fields: ['name', 'grade', 'gpa'] },
  { title: 'Your Profile', fields: ['interests', 'skills', 'extracurriculars'] },
  { title: 'Goals', fields: ['budget', 'countries', 'careers'] },
]

export default function Onboarding({ profile, setProfile }) {
  const [activeStep, setActiveStep] = useState(0)
  const [form, setForm] = useState(profile)

  const currentStep = steps[activeStep]
  const progress = useMemo(() => ((activeStep + 1) / steps.length) * 100, [activeStep])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((step) => step + 1)
    } else {
      setProfile(form)
    }
  }

  const handleBack = () => {
    setActiveStep((step) => Math.max(step - 1, 0))
  }

  return (
    <div className="space-y-10">
      <StepIndicator currentStep={1} />
      <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr]">
      <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Student onboarding</p>
        <h1 className="mt-4 text-4xl font-bold text-white">Build your AI-powered student profile</h1>
        <p className="mt-3 text-slate-300">Enter details that unlock tailored career pathways, college recommendations, and personalized projections.</p>

        <div className="mt-10 space-y-4">
          {steps.map((step, index) => (
            <div key={step.title} className={`rounded-3xl border p-5 ${index === activeStep ? 'border-brand-primary/40 bg-white/5' : 'border-white/5 bg-slate-950/80'}`}>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Step {index + 1}</p>
              <p className="mt-2 font-semibold text-white">{step.title}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Step {activeStep + 1} of {steps.length}</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{currentStep.title}</h2>
          </div>
          <div className="rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">Profile ready</div>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-10 space-y-6">
          {currentStep.fields.includes('name') && (
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="grid gap-2 text-sm text-slate-300">
                Name
                <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="input-style" placeholder="Avery Lee" />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                Grade Level
                <input value={form.grade} onChange={(e) => handleChange('grade', e.target.value)} className="input-style" placeholder="11th Grade" />
              </label>
              <label className="grid gap-2 text-sm text-slate-300">
                GPA
                <input value={form.gpa} onChange={(e) => handleChange('gpa', e.target.value)} className="input-style" placeholder="3.9" />
              </label>
            </div>
          )}

          {currentStep.fields.includes('interests') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Interests
              <input value={form.interests.join(', ')} onChange={(e) => handleChange('interests', e.target.value.split(',').map((item) => item.trim()))} className="input-style" placeholder="AI, Design, Entrepreneurship" />
            </label>
          )}

          {currentStep.fields.includes('skills') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Skills
              <input value={form.skills.join(', ')} onChange={(e) => handleChange('skills', e.target.value.split(',').map((item) => item.trim()))} className="input-style" placeholder="Figma, Python, Research" />
            </label>
          )}

          {currentStep.fields.includes('extracurriculars') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Extracurricular Activities
              <input value={form.extracurriculars.join(', ')} onChange={(e) => handleChange('extracurriculars', e.target.value.split(',').map((item) => item.trim()))} className="input-style" placeholder="Robotics Club, Debate" />
            </label>
          )}

          {currentStep.fields.includes('budget') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Budget
              <input value={form.budget} onChange={(e) => handleChange('budget', e.target.value)} className="input-style" placeholder="$22,000" />
            </label>
          )}

          {currentStep.fields.includes('countries') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Preferred Countries
              <input value={form.countries.join(', ')} onChange={(e) => handleChange('countries', e.target.value.split(',').map((item) => item.trim()))} className="input-style" placeholder="United States, Canada" />
            </label>
          )}

          {currentStep.fields.includes('careers') && (
            <label className="grid gap-2 text-sm text-slate-300">
              Career Interests
              <input value={form.careers.join(', ')} onChange={(e) => handleChange('careers', e.target.value.split(',').map((item) => item.trim()))} className="input-style" placeholder="UX/UI Designer, Product Manager" />
            </label>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-sm text-slate-400">
            <p>Complete your student setup to unlock the analysis and dashboard experience.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleBack} disabled={activeStep === 0} className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-300 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40">
              Back
            </button>
            <button onClick={handleNext} className="inline-flex items-center gap-2 rounded-3xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400">
              {activeStep === steps.length - 1 ? 'Save Profile' : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
  )
}
