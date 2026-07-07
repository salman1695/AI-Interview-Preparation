'use client'

interface ScoreGaugeProps {
  score: number // 0-10
  maxScore?: number
  label?: string
}

export function ScoreGauge({
  score,
  maxScore = 10,
  label = 'Score',
}: ScoreGaugeProps) {
  const percentage = (score / maxScore) * 100
  const isHigh = score >= 8
  const isMid = score >= 5 && score < 8
  const isLow = score < 5

  const gaugeColor = isHigh
    ? '#10b981'
    : isMid
      ? '#f59e0b'
      : '#ef4444'

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-40 h-40">
        {/* Background circle */}
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted opacity-30"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={gaugeColor}
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 565.48} 565.48`}
            strokeLinecap="round"
            className="transition-all duration-500"
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: '100px 100px',
            }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-5xl font-bold"
            style={{ color: gaugeColor }}
          >
            {score.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground mt-1">
            out of {maxScore}
          </span>
        </div>
      </div>

      {/* Label and status */}
      <div className="mt-6 text-center">
        <p className="text-lg font-semibold text-foreground">{label}</p>
        <p
          className="text-sm font-medium mt-2"
          style={{ color: gaugeColor }}
        >
          {isHigh && 'Excellent!'}
          {isMid && 'Good'}
          {isLow && 'Needs Improvement'}
        </p>
      </div>
    </div>
  )
}
