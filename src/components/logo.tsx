'use client'

import Image from 'next/image'
import { useTheme } from '@/lib/theme-context'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { width: 90, height: 32 },
  md: { width: 120, height: 42 },
  lg: { width: 160, height: 56 },
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const { theme } = useTheme()
  const { width, height } = sizes[size]

  // Use actual logo files from assets
  const src = theme === 'dark'
    ? '/assets/REDGO_logo_dark_transparent.png'
    : '/assets/REDGO_logo_light_transparent.png'

  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src={src}
        alt="REDGO Sahel"
        width={width}
        height={height}
        className="object-contain"
        priority
      />
    </div>
  )
}
