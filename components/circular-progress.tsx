"use client"

import { useEffect, useState } from "react"

interface CircularProgressProps {
  value: number
  label: string
}

export function CircularProgress({ value, label }: CircularProgressProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setProgress(value), 500)
    return () => clearTimeout(timer)
  }, [value])

  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-white text-lg font-medium mb-4 uppercase tracking-wider">{label}</h3>
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="transparent" />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="white"
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white text-2xl font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
