'use client'

import React, { useState } from 'react'
import {
  Send,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Target,
  Award,
} from 'lucide-react'
import { FileUploadZone } from './ui/FileUploadZone'
import { FeedbackCard } from './ui/FeedbackCard'
import { handleAnalyzeSkillGap } from '@/lib/api-placeholders'
import type { SkillGapReport } from '@/lib/types'

export function SkillGapAnalysis() {
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [jdFile, setJdFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState<SkillGapReport | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!resumeFile || !jdFile) {
      setError('Please upload both resume and job description')
      return
    }

    setError(null)
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('resume', resumeFile)
      formData.append('job_description', jdFile)

      const result = await handleAnalyzeSkillGap(formData)
      // Debugging ke liye console mein result check karo
      console.log("Backend Response:", result)
      setReport(result)
    } catch (err) {
      setError('Failed to analyze skill gap. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResumeFile(null)
    setJdFile(null)
    setReport(null)
    setError(null)
  }

  const importanceColors: Record<string, string> = {
    Critical: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
    Important: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
    'Nice-to-have': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  }

  const proficiencyColors: Record<string, string> = {
    Beginner: 'text-red-600 dark:text-red-400',
    Intermediate: 'text-amber-600 dark:text-amber-400',
    Advanced: 'text-emerald-600 dark:text-emerald-400',
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-primary" />
          Skill-Gap Analysis
        </h2>
        <p className="text-muted-foreground">Upload your files to identify gaps.</p>
      </div>

      {!report ? (
        <form onSubmit={handleSubmit} className="bg-card rounded-lg p-8 border border-border">
          <FileUploadZone label="Resume (PDF)" onFileSelect={setResumeFile} acceptedFormats={['.pdf']} fileName={resumeFile?.name} />
          <FileUploadZone label="Job Description (PDF/Text)" onFileSelect={setJdFile} acceptedFormats={['.pdf', '.txt']} fileName={jdFile?.name} />
          {error && <p className="text-red-500 mt-2">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-primary py-3 rounded-lg text-white font-bold mt-4">
            {loading ? "Analyzing..." : "Analyze Skill Gap"}
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Match Percentage */}
          <div className="bg-card rounded-lg p-8 border border-border">
            <h3 className="text-4xl font-bold text-foreground">{report?.matchPercentage}% Match</h3>
            <div className="w-full bg-muted rounded-full h-3 mt-4">
              <div className="h-full bg-primary rounded-full" style={{ width: `${report?.matchPercentage || 0}%` }} />
            </div>
          </div>

          {/* Missing Skills (With Safety Checks) */}
          {report?.missingSkills && report.missingSkills.length > 0 && (
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold mb-4">Missing Key Skills</h3>
              <div className="space-y-3">
                {report.missingSkills.map((skill, idx) => (
                  <div key={idx} className="flex justify-between p-4 bg-muted rounded-lg">
                    <span>{skill.skill}</span>
                    <span className={`px-2 py-1 rounded ${importanceColors[skill.importance]}`}>{skill.importance}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actionable Advice (With Safety Checks) */}
          {report?.actionableAdvice && report.actionableAdvice.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">Actionable Advice</h3>
              {report.actionableAdvice.map((advice, idx) => (
                <FeedbackCard key={idx} title={advice.title} icon={Target} content={advice.description} variant="default" />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}