# AI Interview Preparation Platform - Developer Guide

A professional, modern platform for interview preparation with AI-powered features. Built with React, Next.js, Tailwind CSS, and Lucide icons.

## Features

### 1. Question Generator
Generate customized interview questions based on job description and resume.

**Components:**
- Job description textarea
- PDF resume upload with drag-and-drop support
- 5 interview questions with difficulty levels (Easy → Expert)
- Copy question functionality

**API Integration Point:**
```typescript
// File: lib/api-placeholders.ts
handleGenerateQuestions(formData: FormData): Promise<InterviewQuestion[]>
```

**Expected Input:**
- FormData with `job_description` (string) and `resume` (PDF File)

**Expected Output:**
```typescript
{
  questions: [
    {
      id: string,
      question: string,
      difficulty: 'Easy' | 'Intermediate' | 'Advanced' | 'Expert' | 'Mastery'
    }
  ]
}
```

### 2. Interview Sandbox
Practice answering interview questions with AI-powered evaluation feedback.

**Components:**
- Question selector dropdown
- Answer textarea with character count
- Score gauge (0-10 radial progress)
- Feedback cards: Strengths, Weaknesses, Improvement Tips, Model Answer
- Question and answer review cards

**API Integration Point:**
```typescript
// File: lib/api-placeholders.ts
handleEvaluateAnswer(question: string, answer: string): Promise<EvaluationFeedback>
```

**Expected Input:**
- `question` (string)
- `answer` (string)

**Expected Output:**
```typescript
{
  score: number (0-10),
  strengths: string[],
  weaknesses: string[],
  improvementTips: string[],
  modelAnswer: string
}
```

### 3. Skill-Gap Analysis
Analyze resume vs job description to identify skill gaps.

**Components:**
- Resume PDF upload
- Job description (PDF/Text) upload
- Match percentage with progress bar
- Missing skills table with proficiency and importance levels
- Actionable advice cards
- Next steps recommendations

**API Integration Point:**
```typescript
// File: lib/api-placeholders.ts
handleAnalyzeSkillGap(formData: FormData): Promise<SkillGapReport>
```

**Expected Input:**
- FormData with `resume` (PDF) and `job_description` (PDF or Text)

**Expected Output:**
```typescript
{
  matchPercentage: number (0-100),
  missingSkills: [
    {
      skill: string,
      proficiencyLevel: 'Beginner' | 'Intermediate' | 'Advanced',
      importance: 'Critical' | 'Important' | 'Nice-to-have'
    }
  ],
  actionableAdvice: [
    {
      title: string,
      description: string,
      resources?: string[]
    }
  ]
}
```

## Project Structure

```
app/
├── globals.css              # Tailwind theme with custom colors (blues/purples)
├── layout.tsx               # Root layout with fonts and metadata
└── page.tsx                 # Entry point (renders InterviewPlatform)

components/
├── InterviewPlatform.tsx     # Main container with sidebar + responsive layout
├── Sidebar.tsx              # Navigation sidebar (64px on desktop, mobile-friendly)
├── QuestionGenerator.tsx     # Feature 1
├── InterviewSandbox.tsx      # Feature 2
├── SkillGapAnalysis.tsx      # Feature 3
└── ui/
    ├── FileUploadZone.tsx    # Reusable drag-drop file upload
    ├── LoadingCard.tsx       # Skeleton loader component
    ├── ScoreGauge.tsx        # Radial progress gauge (0-10)
    └── FeedbackCard.tsx      # Reusable feedback card with variants

lib/
├── api-placeholders.ts       # Placeholder functions for backend integration
└── types.ts                  # TypeScript interfaces for all data structures
```

## Connecting Your FastAPI Backend

### Step 1: Update API Placeholders

Edit `lib/api-placeholders.ts` and replace the placeholder implementations:

```typescript
// Example: handleGenerateQuestions
export async function handleGenerateQuestions(formData: FormData): Promise<InterviewQuestion[]> {
  const response = await fetch('http://your-backend:8000/api/generate-questions', {
    method: 'POST',
    body: formData,
  })
  const data = await response.json()
  return data.questions
}
```

### Step 2: Environment Variables

Create `.env.local` with your backend URL:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Then use in your API calls:

```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
const response = await fetch(`${apiUrl}/api/generate-questions`, { ... })
```

## Design System

### Color Palette
- **Primary:** Deep blue/purple (oklch(0.52 0.215 264.376))
- **Secondary:** Medium purple (oklch(0.55 0.178 250.891))
- **Accent:** Bright blue (oklch(0.58 0.189 235))
- **Neutrals:** Clean whites, grays, near-blacks

### Typography
- **Font Families:** Geist Sans (body), Geist Mono (code)
- **Heading:** Bold, 2xl-4xl sizes with text-balance
- **Body:** 14px-16px with 1.4-1.6 line-height

### Responsive Design
- **Mobile First:** All components designed for 375px+
- **Breakpoints:**
  - `sm`: 640px (buttons, actions)
  - `md`: 768px (full sidebar visibility, padding adjustments)
  - `lg`: 1024px (multi-column layouts)

## Key Features

### Modular Components
Each feature is completely independent:
- Self-contained state management
- Isolated API calls
- Standalone styling and logic
- Easy to test and maintain

### State Management
Uses React `useState` hooks for simplicity:
```typescript
const [loading, setLoading] = useState(false)
const [data, setData] = useState(null)
const [error, setError] = useState<string | null>(null)
```

### Form Validation
- Client-side validation for required fields
- File type validation (PDF for resumes)
- Character count tracking for answers
- Error messages for user feedback

### Responsive Mobile Menu
- Desktop: Full sidebar visible
- Mobile: Hamburger menu with slide-out navigation
- Automatic menu close on tab selection
- Semi-transparent overlay backdrop

## Testing

### Manual Testing Checklist
- [ ] Generate questions with job description + resume
- [ ] View generated questions with difficulty badges
- [ ] Copy individual questions to clipboard
- [ ] Answer a question and submit for evaluation
- [ ] View score gauge and feedback cards
- [ ] Upload resume and job description for skill gap analysis
- [ ] View match percentage and missing skills
- [ ] Switch between tabs on desktop and mobile
- [ ] Verify responsive layout on different viewport sizes
- [ ] Test error states (missing required fields)

## Performance Optimization

### Already Implemented
- Code splitting by route
- Image optimization with Next.js
- Tailwind CSS purging
- Minimal external dependencies

### Potential Enhancements
- Add loading skeletons while fetching from backend
- Implement request debouncing for file uploads
- Cache API responses with SWR
- Lazy load modal components

## Security Considerations

### Current Implementation
- Client-side file type validation
- No sensitive data stored in localStorage
- All API calls use standard HTTP/HTTPS

### Recommended for Production
- Add CSRF protection to forms
- Implement rate limiting on frontend
- Validate file sizes before upload
- Use secure headers in Next.js config
- Add request signing for API authentication

## Browser Compatibility

Tested and optimized for:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Installation & Running

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The app will be available at `http://localhost:3000`

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Styling:** Tailwind CSS v4
- **UI Components:** Lucide React icons
- **State Management:** React Hooks
- **TypeScript:** Full type safety
- **Fonts:** Geist Sans/Mono from Next.js

## Future Enhancements

1. **User Authentication:** Save progress and previous sessions
2. **Question Bookmarking:** Mark favorite questions
3. **Performance Analytics:** Track improvement over time
4. **Video Recording:** Record and playback answer videos
5. **Export Reports:** PDF reports of skill gap analysis
6. **Multi-language Support:** Translate questions and feedback
7. **Dark Mode Toggle:** User preference persistence
8. **Real-time Collaboration:** Practice with others

## Support

For issues or questions about the platform:
1. Check the implementation files for detailed comments
2. Review the type definitions in `lib/types.ts`
3. Examine the API placeholder functions in `lib/api-placeholders.ts`
4. Test with the sample data provided in placeholders
