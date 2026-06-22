import { useState } from 'react'
import { motion } from 'framer-motion'
import { defaultProfile } from '../data/sampleData'
import StepIndicator from '../components/StepIndicator'

export default function Profile({ profile, setProfile }) {
  const [form, setForm] = useState(profile || defaultProfile)

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }))
  const save = () => setProfile && setProfile(form)

  return (
    <div className="space-y-8">
      <StepIndicator currentStep={1} />
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Student profile</p>
        <h1 className="mt-3 text-3xl font-bold text-white">Edit your student profile</h1>
        <p className="mt-2 text-slate-400">Keep your information current for the most relevant pathway recommendations.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-slate-300">
            Name
            <input className="input-style" value={form.name} onChange={(e) => update('name', e.target.value)} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Grade
            <input className="input-style" value={form.grade} onChange={(e) => update('grade', e.target.value)} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            GPA
            <input className="input-style" value={form.gpa} onChange={(e) => update('gpa', e.target.value)} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Budget
            <input className="input-style" value={form.budget} onChange={(e) => update('budget', e.target.value)} />
          </label>
        </div>

        <div className="mt-6 grid gap-4">
          <label className="grid gap-2 text-sm text-slate-300">
            Interests (comma separated)
            <input className="input-style" value={form.interests.join(', ')} onChange={(e) => update('interests', e.target.value.split(',').map(s=>s.trim()))} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Skills (comma separated)
            <input className="input-style" value={form.skills.join(', ')} onChange={(e) => update('skills', e.target.value.split(',').map(s=>s.trim()))} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Extracurriculars
            <input className="input-style" value={form.extracurriculars.join(', ')} onChange={(e) => update('extracurriculars', e.target.value.split(',').map(s=>s.trim()))} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Preferred Countries
            <input className="input-style" value={form.countries.join(', ')} onChange={(e) => update('countries', e.target.value.split(',').map(s=>s.trim()))} />
          </label>
          <label className="grid gap-2 text-sm text-slate-300">
            Career Goals
            <input className="input-style" value={form.careers.join(', ')} onChange={(e) => update('careers', e.target.value.split(',').map(s=>s.trim()))} />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={() => setForm(defaultProfile)} className="rounded-3xl border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-300">Reset</button>
          <button onClick={save} className="rounded-3xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white">Save Profile</button>
        </div>
      </motion.div>
    </div>
  )
}
