import { Link } from 'react-router-dom'
import Logo, { useLogoDownload } from './Logo'
import { Download, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  const downloadLogo = useLogoDownload()

  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        marginTop: '80px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 24px 32px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Logo size={40} showText={true} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, maxWidth: '260px' }}>
              Precision-built custom PCs and premium components. Hand-assembled by experts, shipped with care.
            </p>
            <button
              onClick={downloadLogo}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                background: 'var(--accent-subtle)',
                border: '1px solid rgba(108,99,255,0.3)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--accent)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                width: 'fit-content',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(108,99,255,0.2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--accent-subtle)'}
            >
              <Download size={14} />
              Download Logo SVG
            </button>
          </div>

          {/* Shop */}
          <div>
            <h4 style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '16px' }}>Shop</h4>
            <nav aria-label="Shop links">
              {['GPUs', 'CPUs', 'Memory', 'Storage', 'Cooling', 'Cases', 'Pre-built Systems'].map(item => (
                <Link key={item} to="/shop" style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '14px', padding: '4px 0', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                >{item}</Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '16px' }}>Services</h4>
            <nav aria-label="Service links">
              {['Custom Builds', 'PC Assembly', 'Shipping & Delivery', 'Warranty & Support', 'Returns Policy'].map(item => (
                <Link key={item} to="/shipping" style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '14px', padding: '4px 0', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                >{item}</Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '16px' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: <Mail size={14} />, text: 'support@statictechnology.com' },
                { icon: <Phone size={14} />, text: '+1 (800) STATIC-1' },
                { icon: <MapPin size={14} />, text: 'Silicon Valley, CA 94025' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0 }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
            © 2026 Static Technology. All rights reserved.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
            PRECISION BUILT. PERFORMANCE DRIVEN.
          </p>
        </div>
      </div>
    </footer>
  )
}
