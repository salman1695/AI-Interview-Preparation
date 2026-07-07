'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatedBackground } from './background/AnimatedBackground'
import { GridAnimation } from './background/GridAnimation'
import { Sidebar } from './Sidebar'
import { QuestionGenerator } from './QuestionGenerator'
import { InterviewSandbox } from './InterviewSandbox'
import { SkillGapAnalysis } from './SkillGapAnalysis'

type ActiveTab = 'generator' | 'sandbox' | 'analysis'

export function InterviewPlatform() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('generator')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case 'generator':
        return <QuestionGenerator />
      case 'sandbox':
        return <InterviewSandbox />
      case 'analysis':
        return <SkillGapAnalysis />
      default:
        return <QuestionGenerator />
    }
  }

  return (
    <div className="flex h-screen bg-[#050816] overflow-hidden relative">
      {/* Animated backgrounds */}
      <AnimatedBackground />
      <GridAnimation />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen z-50 md:relative md:z-auto transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <Sidebar activeTab={activeTab} onTabChange={(tab) => {
          setActiveTab(tab)
          setSidebarOpen(false)
        }} />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto w-full relative z-10">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 glass border-b border-white/10 p-4 flex items-center justify-between z-40">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-all"
            aria-label="Toggle menu"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <h1 className="font-bold text-white">InterviewAI</h1>
          <div className="w-10" />
        </div>

        {/* Content Area */}
        <div className="p-4 md:p-8 max-w-6xl mx-auto w-full relative">
          {renderContent()}
        </div>
      </main>
    </div>
  )
}
