import type { InterviewQuestion, EvaluationFeedback, SkillGapReport } from './types'

// Hamare FastAPI Backend ka base address
const BACKEND_URL = 'http://127.0.0.1:8000';

/**
 * Generate interview questions based on job description and resume
 */
export async function handleGenerateQuestions(formData: FormData): Promise<InterviewQuestion[]> {
  const response = await fetch(`${BACKEND_URL}/generate-questions/`, {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) throw new Error('Backend se questions nahi aaye!');
  
  const result = await response.json();
  
  // Backend "status": "Success", "data": { "questions": [...] } bhej raha hai
  // Toh humein result.data.questions return karna chahiye
  return result.data.questions; 
}

/**
 * Evaluate user answer to an interview question
 */
export async function handleEvaluateAnswer(
  question: string,
  answer: string,
): Promise<EvaluationFeedback> {
  console.log('[API] Evaluating answer on real backend...')

  try {
    const response = await fetch(`${BACKEND_URL}/evaluate-answer/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Dhyan dein: Hum backend ko wahi variables bhej rahe hain jo FastAPI expect karta hai
      body: JSON.stringify({ 
        question: question, 
        user_answer: answer 
      }),
    })

    if (!response.ok) throw new Error('Backend se evaluation fail ho gaya!')
    
    const data = await response.json()
    // Backend se jo result aaya hai usay return kar do
    return data.evaluation || data
  } catch (error) {
    console.error("Error evaluating answer:", error)
    throw error
  }
}

/**
 * Analyze skill gaps between resume and job description
 */
// lib/api-placeholders.ts
export async function handleAnalyzeSkillGap(formData: FormData): Promise<SkillGapReport> {
  const response = await fetch(`${BACKEND_URL}/analyze-skill-gap/`, {
    method: 'POST',
    body: formData,
  })

  const result = await response.json()
  
  // Ab backend se seedha structured object aa raha hai
  return result.analysis 
}