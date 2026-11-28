'use client'

import { motion } from 'framer-motion'
import React from 'react'

interface SectionHeaderProps {
  badge?: string
  title: string
  highlight?: string
  description?: string
  center?: boolean
  className?: string
}

export function SectionHeader({
  badge,
  title,
  highlight,
  description,
  center = true,
  className = '',
}: SectionHeaderProps) {
  const parts = highlight ? title.split(highlight) : [title]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${center ? 'text-center' : ''} ${className}`}
    >
      {badge && (
        <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          {badge}
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] leading-tight">
        {parts[0]}
        {highlight && <span className="text-[#FF202A]">{highlight}</span>}
        {parts[1]}
      </h2>
      {description && (
        <p className="mt-4 text-[var(--foreground-secondary)] max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}

interface FeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
  delay?: number
  className?: string
}

export function FeatureCard({ icon, title, description, delay = 0, className = '' }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`card p-6 hover:border-[#FF202A]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-[#FF202A]/10 flex items-center justify-center text-[#FF202A] mb-4">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">{title}</h3>
      <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">{description}</p>
    </motion.div>
  )
}

interface BadgeProps {
  children: React.ReactNode
  variant?: 'red' | 'green' | 'blue' | 'yellow' | 'neutral'
  className?: string
}

export function Badge({ children, variant = 'red', className = '' }: BadgeProps) {
  const variants = {
    red: 'bg-[#FF202A]/10 text-[#FF202A]',
    green: 'bg-[#22C55E]/10 text-[#22C55E]',
    blue: 'bg-[#38BDF8]/10 text-[#38BDF8]',
    yellow: 'bg-[#F59E0B]/10 text-[#F59E0B]',
    neutral: 'bg-[var(--elevated-bg)] text-[var(--foreground-secondary)]',
  }
  return (
    <span className={`pill text-xs font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
  as?: 'button' | 'a'
  href?: string
}

export function Btn({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  as: Tag = 'button',
  href,
  ...props
}: BtnProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF202A]'
  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }
  const variants = {
    primary:
      'bg-[#FF202A] hover:bg-[#CC1A22] text-white shadow-sm hover:shadow-[0_0_20px_rgba(255,32,42,0.4)] active:scale-95',
    secondary:
      'bg-[var(--elevated-bg)] hover:bg-[var(--border-color)] text-[var(--foreground)] border border-[var(--border-color)]',
    outline:
      'border border-[#FF202A] text-[#FF202A] hover:bg-[#FF202A] hover:text-white active:scale-95',
    ghost:
      'text-[var(--foreground-secondary)] hover:text-[var(--foreground)] hover:bg-[var(--elevated-bg)]',
  }

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`

  if (Tag === 'a' && href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
