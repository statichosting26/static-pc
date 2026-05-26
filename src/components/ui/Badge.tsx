type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const styles: Record<BadgeVariant, React.CSSProperties> = {
  neutral: { background: 'var(--surface-elevated)', color: 'var(--text-secondary)' },
  accent: { background: 'var(--accent-subtle)', color: 'var(--accent)' },
  success: { background: 'var(--success-subtle)', color: 'var(--success)' },
  warning: { background: 'var(--warning-subtle)', color: 'var(--warning)' },
  danger: { background: 'var(--error-subtle)', color: 'var(--error)' },
}

export default function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 8px',
        borderRadius: 'var(--radius-sm)',
        fontSize: '12px',
        fontWeight: 600,
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.04em',
        ...styles[variant],
      }}
    >
      {children}
    </span>
  )
}
