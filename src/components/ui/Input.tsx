import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  id,
  className = '',
  style,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).slice(2)}`
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--text)',
            fontFamily: 'var(--font-body)',
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leftIcon && (
          <span style={{
            position: 'absolute',
            left: '12px',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'none',
          }} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-describedby={[error ? errorId : '', hint ? hintId : ''].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ? 'true' : undefined}
          className={`st-input ${className}`}
          style={{
            width: '100%',
            background: 'var(--surface)',
            border: `1px solid ${error ? 'var(--error)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-md)',
            padding: leftIcon ? '10px 14px 10px 40px' : rightIcon ? '10px 40px 10px 14px' : '10px 14px',
            color: 'var(--text)',
            fontSize: '15px',
            fontFamily: 'var(--font-body)',
            outline: 'none',
            transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
            ...style,
          }}
          {...props}
        />
        {rightIcon && (
          <span style={{
            position: 'absolute',
            right: '12px',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
          }} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>
      {error && (
        <span id={errorId} role="alert" style={{ fontSize: '13px', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          {error}
        </span>
      )}
      {hint && !error && (
        <span id={hintId} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {hint}
        </span>
      )}
      <style>{`
        .st-input::placeholder { color: var(--text-secondary); }
        .st-input:focus {
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 3px rgba(108,99,255,0.2);
        }
        .st-input:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
})

Input.displayName = 'Input'
export default Input
