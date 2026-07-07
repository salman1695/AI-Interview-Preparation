'use client'

import React, { useState } from 'react'
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Copy,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { FileUploadZone } from './ui/FileUploadZone'
import { LoadingCardGrid } from './ui/LoadingCard'
import { GradientButton } from './ui/GradientButton'
import { PremiumCard } from './ui/PremiumCard'
import { handleGenerateQuestions } from '@/lib/api-placeholders'
import type { InterviewQuestion } from '@/lib/types'

export function QuestionGenerator() {
  const [jobDescription, setJobDescription] = useState('')
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [questions, setQuestions] = useState<InterviewQuestion[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!jobDescription.trim()) {
      setError('Please enter a job description')
      return
    }

    if (!resumeFile) {
      setError('Please upload your resume')
      return
    }

    setError(null)
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('job_description', jobDescription)
      formData.append('resume', resumeFile)

      const result = await handleGenerateQuestions(formData)
      setQuestions(result)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to generate questions. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setJobDescription('')
    setResumeFile(null)
    setQuestions([])
    setError(null)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const difficultyColors: Record<string, string> = {
    Easy: 'bg-green-500/20 text-green-300 border border-green-500/30',
    Intermediate: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    Advanced: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    Expert: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
    Mastery: 'bg-red-500/20 text-red-300 border border-red-500/30',
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent" />
          </motion.div>
          Question Generator
        </h2>
        <p className="text-white/60">
          Upload your resume and job description to generate customized
          interview questions
        </p>
      </motion.div>

      {!questions.length ? (
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-4 md:p-8 border border-white/10">
          <div className="space-y-4 md:space-y-6">
            {/* Job Description Input */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <label className="block text-sm font-semibold text-white mb-3">
                Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value)
                  setError(null)
                }}
                placeholder="Paste the job description here..."
                rows={6}
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white/[0.02] resize-none"
              />
            </motion.div>

            {/* Resume Upload */}
            <FileUploadZone
              label="Resume (PDF)"
              onFileSelect={(file) => {
                setResumeFile(file)
                setError(null)
              }}
              acceptedFormats={['.pdf']}
              fileName={resumeFile?.name}
            />

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 p-4 rounded-xl glass border border-red-500/30 bg-red-500/10"
              >
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-sm text-red-300">{error}</p>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.div
              className="flex gap-2 md:gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <GradientButton
                type="submit"
                disabled={loading}
                loading={loading}
                size="lg"
                variant="primary"
                icon={<Send className="w-4 h-4" />}
                className="flex-1"
              >
                {loading ? 'Generating...' : 'Generate Questions'}
              </GradientButton>
            </motion.div>
          </div>
        </form>
      ) : (
        <motion.div className="space-y-6">
          {/* Results Header */}
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </motion.div>
                Generated Questions
              </h3>
              <p className="text-white/60 text-sm mt-1">
                {questions.length} interview questions customized for you
              </p>
            </div>
            <GradientButton
              onClick={handleReset}
              variant="secondary"
              size="md"
            >
              Generate New
            </GradientButton>
          </motion.div>

          {/* Questions Grid */}
          <div className="space-y-3 md:space-y-4">
            {questions.map((question, index) => (
              <PremiumCard key={question.id} delay={index * 0.1}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-semibold text-blue-300">
                        Question {index + 1}
                      </span>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          difficultyColors[question.difficulty]
                        }`}
                      >
                        {question.difficulty}
                      </span>
                    </div>
                    <p className="text-white leading-relaxed text-base">
                      {question.question}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-white/10">
                  <motion.button
                    onClick={() => copyToClipboard(question.question)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 text-xs sm:text-sm px-2 sm:px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all flex items-center justify-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span className="hidden sm:inline">Copy Question</span>
                    <span className="sm:hidden">Copy</span>
                  </motion.button>
                  <GradientButton
                    variant="primary"
                    size="sm"
                    className="flex-1 text-xs sm:text-sm"
                  >
                    Practice Answer
                  </GradientButton>
                </div>
              </PremiumCard>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
