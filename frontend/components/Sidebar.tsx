'use client'

import { Zap, MessageSquare, TrendingUp, Brain } from 'lucide-react'
import { motion } from 'framer-motion'

interface SidebarProps {
  activeTab: 'generator' | 'sandbox' | 'analysis'
  onTabChange: (tab: 'generator' | 'sandbox' | 'analysis') => void
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const tabs = [
    {
      id: 'generator' as const,
      label: 'Question Generator',
      icon: Zap,
      description: 'Generate interview questions',
    },
    {
      id: 'sandbox' as const,
      label: 'Interview Sandbox',
      icon: MessageSquare,
      description: 'Practice and get feedback',
    },
    {
      id: 'analysis' as const,
      label: 'Skill-Gap Analysis',
      icon: TrendingUp,
      description: 'Analyze your fit',
    },
  ]

  return (
    <aside className="w-64 glass border-r border-white/10 p-4 md:p-6 flex flex-col h-screen overflow-y-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Brain className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent" />
          </motion.div>
          <h1 className="text-xl font-bold text-white">
            InterviewAI
          </h1>
        </div>
        <p className="text-xs text-white/50">
          Master your interviews with AI
        </p>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {tabs.map((tab, index) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`w-full text-left p-4 rounded-lg transition-all group relative overflow-hidden ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600/80 to-purple-600/60 text-white shadow-glow'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {/* Background gradient on hover */}
              {!isActive && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
              )}

              <div className="relative flex items-center gap-3">
                <Icon className="w-5 h-5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{tab.label}</p>
                  <p
                    className={`text-xs truncate ${
                      isActive
                        ? 'text-white/70'
                        : 'text-white/50'
                    }`}
                  >
                    {tab.description}
                  </p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </nav>

      {/* Footer */}
      <motion.div
        className="pt-4 border-t border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className="text-xs text-white/40 text-center">
          v1.0 • Powered by AI
        </p>
      </motion.div>
    </aside>
  )
}
