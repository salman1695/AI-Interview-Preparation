'use client'

import React, { useState } from 'react'
import {
  Send,
  MessageSquare,
  Lightbulb,
  BookOpen,
  AlertCircle,
} from 'lucide-react'
import { ScoreGauge } from './ui/ScoreGauge'
import { FeedbackCard } from './ui/FeedbackCard'
import { handleEvaluateAnswer } from '@/lib/api-placeholders'
import type { EvaluationFeedback } from '@/lib/types'

const SAMPLE_QUESTIONS = [
  'Tell me about your experience with React and how you have used it in production applications.',
  'Describe a time when you had to debug a complex performance issue. What was your approach?',
  'What design patterns do you use when building scalable applications?',
  'How do you handle state management in large applications?',
  'Explain the difference between SQL and NoSQL databases and when you would use each.',
]

export function InterviewSandbox() {
  const [selectedQuestion, setSelectedQuestion] = useState<string>(
    SAMPLE_QUESTIONS[0],
  )
  const [userAnswer, setUserAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState<EvaluationFeedback | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (!userAnswer.trim()) {
    setError('Please write an answer')
    return
  }

  setError(null)
  setLoading(true)

  try {
    const result = await handleEvaluateAnswer(selectedQuestion, userAnswer)
    
    // Yahan hum ensure kar rahe hain ke arrays sahi hain
    const formattedFeedback = {
      ...result,
      // Agar backend se string aa rahi hai, toh usay array mein convert kar do
      strengths: Array.isArray(result.strengths) ? result.strengths : [result.strengths],
      weaknesses: Array.isArray(result.weaknesses) ? result.weaknesses : [result.weaknesses],
      improvementTips: Array.isArray(result.improvement_tips) ? result.improvement_tips : [result.improvement_tips],
    }
    
    setFeedback(formattedFeedback)
  } catch (err) {
    setError('Failed to evaluate answer. Please try again.')
  } finally {
    setLoading(false)
  }
}

  const handleReset = () => {
    setUserAnswer('')
    setFeedback(null)
    setError(null)
  }

  const handleSelectNewQuestion = (question: string) => {
    setSelectedQuestion(question)
    handleReset()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
          <MessageSquare className="w-8 h-8 text-primary" />
          Interview Sandbox
        </h2>
        <p className="text-muted-foreground">
          Practice answering questions and receive AI-powered feedback on your
          responses
        </p>
      </div>

      {!feedback ? (
        <div className="space-y-4 md:space-y-6">
          {/* Question Selector */}
          <div className="bg-card rounded-lg p-4 md:p-8 border border-border">
            <label className="block text-sm font-semibold text-foreground mb-3">
              Select a Question
            </label>
            <select
              value={selectedQuestion}
              onChange={(e) =>
                handleSelectNewQuestion(e.currentTarget.value)
              }
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {SAMPLE_QUESTIONS.map((q, idx) => (
                <option key={idx} value={q}>
                  Question {idx + 1}: {q.substring(0, 50)}...
                </option>
              ))}
            </select>

            {/* Display Question */}
            <div className="mt-6 p-6 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">Current Question</p>
              <p className="text-lg font-semibold text-foreground leading-relaxed">
                {selectedQuestion}
              </p>
            </div>
          </div>

          {/* Answer Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="bg-card rounded-lg p-4 md:p-8 border border-border">
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-semibold text-foreground">
                  Your Answer
                </label>
                <span className="text-xs text-muted-foreground">
                  {userAnswer.length} characters
                </span>
              </div>
              <textarea
                value={userAnswer}
                onChange={(e) => {
                  setUserAnswer(e.target.value)
                  setError(null)
                }}
                placeholder="Type your answer here. Take your time and provide a comprehensive response..."
                rows={8}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />

              {/* Character hint */}
              <p className="text-xs text-muted-foreground mt-2">
                Tip: Aim for at least 200 characters for a comprehensive answer
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex gap-3 p-4 rounded-lg bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                <p className="text-sm text-red-700 dark:text-red-300">
                  {error}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex gap-2 md:gap-3">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary text-primary-foreground font-semibold py-2 md:py-3 px-3 md:px-4 text-sm md:text-base rounded-lg hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full"></div>
                    Evaluating...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit for Evaluation
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Feedback Results */}
          <div className="bg-card rounded-lg p-8 border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Evaluation Results
            </h3>

            {/* Score Gauge */}
            <div className="flex justify-center mb-8">
              <ScoreGauge score={feedback.score} />
            </div>

            {/* Feedback Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
              <FeedbackCard
                title="Strengths"
                icon={Lightbulb}
                items={feedback.strengths}
                variant="success"
              />
              <FeedbackCard
                title="Weaknesses"
                icon={AlertCircle}
                items={feedback.weaknesses}
                variant="warning"
              />
            </div>

            {/* Tips Card */}
            <FeedbackCard
              title="Improvement Tips"
              icon={Lightbulb}
              items={feedback.improvementTips}
              variant="default"
            />

            {/* Model Answer */}
            <div className="mt-6">
              <FeedbackCard
                title="Model Answer"
                icon={BookOpen}
                content={feedback.modelAnswer}
                variant="default"
              />
            </div>
          </div>

          {/* Question and Answer Review */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-card rounded-lg p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-3">Question</h4>
              <p className="text-card-foreground text-sm leading-relaxed">
                {selectedQuestion}
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-3">Your Answer</h4>
              <p className="text-card-foreground text-sm leading-relaxed max-h-48 overflow-y-auto">
                {userAnswer}
              </p>
            </div>
          </div>

          {/* Reset Button */}
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 bg-secondary text-secondary-foreground font-semibold py-3 px-4 rounded-lg hover:opacity-90 transition-all"
            >
              Try Another Question
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
