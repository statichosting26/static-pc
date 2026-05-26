interface SkeletonProps {
  width?: string | number
  height?: string | number
  borderRadius?: string
  className?: string
}

export default function Skeleton({ width = '100%', height = '16px', borderRadius = 'var(--radius-md)', className = '' }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`}
      aria-hidden="true"
      style={{ width, height, borderRadius, flexShrink: 0 }}
    />
  )
}

export function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }} aria-hidden="true">
      <Skeleton height="200px" borderRadius="var(--radius-md)" />
      <Skeleton height="14px" width="60%" />
      <Skeleton height="20px" width="80%" />
      <Skeleton height="14px" width="40%" />
      <Skeleton height="40px" borderRadius="var(--radius-md)" />
    </div>
  )
}
