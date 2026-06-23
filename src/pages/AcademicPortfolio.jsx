import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, CloudUpload, FileText, ShieldCheck, Sparkles, Award, BookOpen, ClipboardList } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolioDocuments, documentAnalysis } from '../data/sampleData'
import AnimatedDots from '../components/AnimatedDots'

const analysisSteps = [
  'Analyzing academic evidence…',
  'Extracting credential insights…',
  'Aligning documents with career recommendations…',
  'Finalizing premium analysis output…',
]

export default function AcademicPortfolio() {
  const [documents, setDocuments] = useState(portfolioDocuments)
  const [activeStep, setActiveStep] = useState(0)
  const activeAnalysis = useMemo(() => documentAnalysis[activeStep % documentAnalysis.length], [activeStep])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((value) => Math.min(value + 1, analysisSteps.length - 1))
    }, 1600)
    return () => window.clearInterval(timer)
  }, [])

  const uploadIcons = {
    'High School Transcript': BookOpen,
    'SAT / ACT Scores': FileText,
    'AP Exam Scores': ClipboardList,
    Certifications: ShieldCheck,
    Resume: CloudUpload,
    'Volunteer Hours Documentation': Award,
    'Awards & Achievements': Sparkles,
    'Letters of Recommendation': CheckCircle2,
  }

  return (
    <div className="space-y-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Academic Portfolio</p>
            <h1 className="mt-3 text-4xl font-bold text-white">Upload and analyze your credentials with AI insight.</h1>
            <p className="mt-2 text-slate-400">Support recommendations with transcripts, scores, certifications, resumes, and more.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl bg-brand-secondary/10 px-4 py-2 text-sm text-brand-secondary flex-shrink-0">
            <CloudUpload className="h-4 w-4" /> Credential Intelligence
          </div>
        </div>

        <div className="mt-6 rounded-[32px] border border-white/10 bg-slate-950/85 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Upload center</p>
              <p className="mt-2 text-slate-300">Manage academic documents that improve the AI recommendation engine.</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <AnimatedDots />
              <span>{analysisSteps[Math.min(activeStep, analysisSteps.length - 1)]}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Document uploads</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Drag, drop, and track your academic credentials.</h2>
            </div>
            <div className="rounded-3xl bg-brand-primary/10 px-4 py-2 text-sm text-brand-primary">Sample documents ready</div>
          </div>

          <div className="mt-6 grid gap-4">
            {documents.map((doc) => {
              const Icon = uploadIcons[doc.type] || FileText
              return (
                <div key={doc.id} className="group rounded-[28px] border border-white/10 bg-slate-900/70 p-5 transition hover:border-brand-primary/40 hover:bg-slate-900/90">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-brand-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{doc.type}</p>
                        <p className="mt-1 text-sm text-slate-400">{doc.fileName}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">Uploaded</span>
                  </div>

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Upload date</p>
                      <p className="mt-1 text-sm text-slate-300">{doc.uploaded}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Status</p>
                      <p className="mt-1 text-sm text-brand-secondary">{doc.status}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">AI Document Analysis</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Credential insights that strengthen recommendation trust.</h2>
            </div>
            <div className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">Proof-driven analysis</div>
          </div>

          <div className="mt-6 grid gap-4">
            {documentAnalysis.map((item, index) => (
              <div key={item.title} className="rounded-[28px] border border-white/10 bg-slate-950/85 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{item.title}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                  </div>
                  <div className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">AI insight</div>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-slate-300">
                  {item.insights.map((insight) => (
                    <li key={insight} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-primary" />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Explainable confidence</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Recommendation Confidence Factors</h2>
          </div>
          <div className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">AI transparency layer</div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documentAnalysis.map((item, index) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-900/65 p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{item.title}</p>
              <p className="mt-3 text-lg font-semibold text-white">{item.insights.length} evidence points</p>
              <p className="mt-2 text-sm text-slate-400">Key credential signals influencing pathway recommendations.</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Credential coverage</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Credential readiness at a glance</h2>
            <p className="mt-2 text-slate-400">Critical documents are uploaded and mapped to AI recommendations for faster review.</p>
          </div>
          <div className="rounded-3xl bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300">Coverage {Math.round((documents.length / 8) * 100)}%</div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {documents.map((doc) => (
            <span key={doc.id} className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-200 shadow-sm shadow-cyan-500/10">
              {doc.type}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
