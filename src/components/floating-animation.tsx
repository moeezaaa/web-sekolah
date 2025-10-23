'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface FloatingAnimationProps {
  children: React.ReactNode
  className?: string
  duration?: number
  delay?: number
  intensity?: 'light' | 'medium' | 'strong'
}

export default function FloatingAnimation({
  children,
  className = '',
  duration = 3,
  delay = 0,
  intensity = 'light'
}: FloatingAnimationProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const getAnimationClass = () => {
    if (!isClient) return ''
    
    const intensityMap = {
      light: 'animate-float-light',
      medium: 'animate-float-medium',
      strong: 'animate-float-strong'
    }
    
    return intensityMap[intensity]
  }

  return (
    <div
      className={cn(
        getAnimationClass(),
        className
      )}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    >
      {children}
    </div>
  )
}