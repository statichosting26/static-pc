import { categoryColors, type Category } from '../data/products'

interface TagProps {
  label: string
  category?: Category
  variant?: 'accent' | 'neutral' | 'success' | 'warning' | 'danger' | 'new' | 'featured'
  size?: 'sm' | 'md'
  className?: string
}

const variantStyles: Record<string, { bg: string; text: string }> = {
  accent: { bg: 'rgba(108,99,255,0.15)', text: '#6C63FF' },
  neutral: { bg: 'rgba(136,136,170,0.12)', text: '#8888AA' },
  success: { bg: 'rgba(31,157,85,0.15)', text: '#1F9D55' },
  warning: { bg: 'rgba(245,158,11,0.15)', text: '#F59E0B' },
  danger: { bg: 'rgba(214,69,69,0.15)', text: '#D64545' },
  new: { bg: 'rgba(45,212,191,0.15)', text: '#2DD4BF' },
  featured: { bg: 'rgba(167,139,250,0.15)', text: '#A78BFA' },
}

export default function Tag({ label, category, variant = 'neutral', size = 'sm', className = '' }: TagProps) {
  const style = category ? categoryColors[category] : variantStyles[variant]

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: size === 'sm' ? '3px 10px' : '5px 14px',
        borderRadius: '999px',
        background: style.bg,
        color: style.text,
        fontFamily: 'var(--font-mono)',
        fontSize: size === 'sm' ? '11px' : '12px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        border: `1px solid ${style.text}30`,
        lineHeight: 1,
      }}
    >
      {label}
    </span>
  )
}
