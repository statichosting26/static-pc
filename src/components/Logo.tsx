import { useCallback } from 'react'

interface LogoProps {
  size?: number
  showText?: boolean
  className?: string
}

export default function Logo({ size = 36, showText = true, className = '' }: LogoProps) {
  const downloadLogo = useCallback(() => {
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" width="400" height="120">
  <defs>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6C63FF"/>
      <stop offset="100%" stop-color="#8B83FF"/>
    </linearGradient>
  </defs>
  <!-- Hexagon icon -->
  <polygon points="30,4 52,16 52,40 30,52 8,40 8,16" fill="#13131F" stroke="#6C63FF" stroke-width="2"/>
  <!-- PCB trace lines inside hex -->
  <line x1="16" y1="28" x2="22" y2="28" stroke="#6C63FF" stroke-width="1" opacity="0.4"/>
  <line x1="38" y1="28" x2="44" y2="28" stroke="#6C63FF" stroke-width="1" opacity="0.4"/>
  <line x1="30" y1="14" x2="30" y2="20" stroke="#6C63FF" stroke-width="1" opacity="0.4"/>
  <line x1="30" y1="36" x2="30" y2="42" stroke="#6C63FF" stroke-width="1" opacity="0.4"/>
  <!-- ST monogram -->
  <text x="30" y="34" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18" fill="url(#accentGrad)" text-anchor="middle">ST</text>
  <!-- Wordmark -->
  <text x="62" y="27" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18" fill="#F0F0FF">STATIC</text>
  <text x="62" y="46" font-family="Space Grotesk, sans-serif" font-weight="400" font-size="13" fill="#8888AA" letter-spacing="4">TECHNOLOGY</text>
</svg>`
    const blob = new Blob([svgContent], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'static-technology-logo.svg'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [])

  return (
    <div className={`logo-wrapper ${className}`} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Static Technology logo icon"
        role="img"
      >
        <polygon
          points="28,3 51,15.5 51,40.5 28,53 5,40.5 5,15.5"
          fill="#13131F"
          stroke="#6C63FF"
          strokeWidth="2"
        />
        {/* PCB trace accents */}
        <line x1="12" y1="28" x2="18" y2="28" stroke="#6C63FF" strokeWidth="1" opacity="0.5"/>
        <line x1="38" y1="28" x2="44" y2="28" stroke="#6C63FF" strokeWidth="1" opacity="0.5"/>
        <line x1="28" y1="12" x2="28" y2="18" stroke="#6C63FF" strokeWidth="1" opacity="0.5"/>
        <line x1="28" y1="38" x2="28" y2="44" stroke="#6C63FF" strokeWidth="1" opacity="0.5"/>
        {/* Corner dots */}
        <circle cx="18" cy="28" r="1.5" fill="#6C63FF" opacity="0.7"/>
        <circle cx="38" cy="28" r="1.5" fill="#6C63FF" opacity="0.7"/>
        <circle cx="28" cy="18" r="1.5" fill="#6C63FF" opacity="0.7"/>
        <circle cx="28" cy="38" r="1.5" fill="#6C63FF" opacity="0.7"/>
        {/* ST text */}
        <text
          x="28"
          y="33"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
          fontSize="16"
          fill="#6C63FF"
          textAnchor="middle"
        >ST</text>
      </svg>

      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'var(--text)',
            letterSpacing: '0.02em'
          }}>STATIC</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 400,
            fontSize: '9px',
            color: 'var(--text-secondary)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase'
          }}>TECHNOLOGY</span>
        </div>
      )}

      <button
        onClick={downloadLogo}
        title="Download Logo SVG"
        aria-label="Download Static Technology logo as SVG"
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
          color: 'var(--text-secondary)'
        }}
        className="logo-download-btn"
      >
      </button>
    </div>
  )
}

export function useLogoDownload() {
  return useCallback(() => {
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 72" width="480" height="144">
  <defs>
    <style>@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&amp;family=JetBrains+Mono&amp;display=swap');</style>
  </defs>
  <rect width="240" height="72" fill="#0D0D14" rx="8"/>
  <!-- Hexagon -->
  <polygon points="36,6 58,18.5 58,43.5 36,56 14,43.5 14,18.5" fill="#13131F" stroke="#6C63FF" stroke-width="2"/>
  <line x1="20" y1="31" x2="26" y2="31" stroke="#6C63FF" stroke-width="1" opacity="0.5"/>
  <line x1="46" y1="31" x2="52" y2="31" stroke="#6C63FF" stroke-width="1" opacity="0.5"/>
  <line x1="36" y1="15" x2="36" y2="21" stroke="#6C63FF" stroke-width="1" opacity="0.5"/>
  <line x1="36" y1="41" x2="36" y2="47" stroke="#6C63FF" stroke-width="1" opacity="0.5"/>
  <circle cx="26" cy="31" r="2" fill="#6C63FF" opacity="0.7"/>
  <circle cx="46" cy="31" r="2" fill="#6C63FF" opacity="0.7"/>
  <circle cx="36" cy="21" r="2" fill="#6C63FF" opacity="0.7"/>
  <circle cx="36" cy="41" r="2" fill="#6C63FF" opacity="0.7"/>
  <text x="36" y="37" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18" fill="#6C63FF" text-anchor="middle">ST</text>
  <!-- Wordmark -->
  <text x="72" y="32" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="20" fill="#F0F0FF">STATIC</text>
  <text x="72" y="50" font-family="JetBrains Mono, monospace" font-weight="400" font-size="11" fill="#8888AA" letter-spacing="5">TECHNOLOGY</text>
  <!-- Tagline -->
  <text x="72" y="64" font-family="JetBrains Mono, monospace" font-size="9" fill="#6C63FF" letter-spacing="2" opacity="0.8">PRECISION BUILT. PERFORMANCE DRIVEN.</text>
</svg>`
    const blob = new Blob([svgContent], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'static-technology-logo-full.svg'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [])
}
