// Interview Questions Type
export interface InterviewQuestion {
  id: string
  question: string
  difficulty: 'Easy' | 'Intermediate' | 'Advanced' | 'Expert' | 'Mastery'
  category?: string
}

// Evaluation Feedback Type
export interface EvaluationFeedback {
  score: number // 0-10
  strengths: string[]
  weaknesses: string[]
  improvementTips: string[]
  modelAnswer: string
}

// Skill Gap Analysis Report Type
export interface SkillGapReport {
  matchPercentage: number // 0-100
  missingSkills: MissingSkill[]
  actionableAdvice: AdviceItem[]
}

export interface MissingSkill {
  skill: string
  proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  importance: 'Critical' | 'Important' | 'Nice-to-have'
}

export interface AdviceItem {
  title: string
  description: string
  resources?: string[]
}
