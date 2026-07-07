'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface PremiumCardProps {
  children: React.ReactNode
  className?: string
  gradient?: boolean
  hover?: boolean
  delay?: number
}

export function PremiumCard({
  children,
  className = '',
  gradient = false,
  hover = true,
  delay = 0,
}: PremiumCardProps) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        delay,
      },
    },
  }

  const hoverVariants = {
    hover: {
      y: -4,
      transition: {
        duration: 0.2,
      },
    },
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      whileHover={hover ? 'hover' : undefined}
      className={`
        glass rounded-2xl p-6 relative overflow-hidden group
        ${gradient ? 'gradient-border' : 'border border-white/[0.08]'}
        ${hover ? 'hover-lift' : ''}
        ${className}
      `}
    >
      {/* Gradient overlay on hover */}
      {hover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
