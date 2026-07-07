'use client'

import React, { useRef } from 'react'
import { Upload, FileText } from 'lucide-react'
import { motion } from 'framer-motion'

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void
  acceptedFormats?: string[]
  label: string
  fileName?: string
  disabled?: boolean
}

export function FileUploadZone({
  onFileSelect,
  acceptedFormats = ['.pdf'],
  label,
  fileName,
  disabled = false,
}: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    if (!disabled) setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (disabled) return

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        onFileSelect(file)
      }
    }
  }

  const validateFile = (file: File): boolean => {
    const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`
    if (!acceptedFormats.includes(fileExtension)) {
      alert(`Please upload a ${acceptedFormats.join(', ')} file`)
      return false
    }
    return true
  }

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <label className="block text-sm font-semibold text-white mb-3">
        {label}
      </label>
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        whileHover={!disabled ? { scale: 1.02 } : {}}
        whileTap={!disabled ? { scale: 0.98 } : {}}
        className={`relative glass border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-blue-500 bg-blue-500/20'
            : 'border-white/20 hover:border-blue-400/50 hover:bg-blue-500/10'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={acceptedFormats.join(',')}
          onChange={handleFileInput}
          disabled={disabled}
          className="hidden"
          aria-label={label}
        />

        {fileName ? (
          <motion.div
            className="flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <FileText className="w-10 h-10 text-blue-400" />
            </motion.div>
            <div>
              <p className="font-medium text-white">{fileName}</p>
              <p className="text-xs text-white/50">Click to change</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Upload className="w-10 h-10 text-blue-400" />
            </motion.div>
            <p className="font-medium text-white">
              Drag and drop or click to upload
            </p>
            <p className="text-xs text-white/50">
              Supported formats: {acceptedFormats.join(', ')}
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}
