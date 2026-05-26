import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Cpu, Zap, Shield, Truck, Star, Award, ChevronRight } from 'lucide-react'
import Button from '../components/ui/Button'
import Tag from '../components/Tag'
import ProductCard from '../components/ProductCard'
import Modal from '../components/ui/Modal'
import { products, type Product } from '../data/products'

const featuredProducts = products.filter(p => p.featured)

const stats = [
  { value: '12,000+', label: 'Builds Completed' },
  { value: '99.8%', label: 'Satisfaction Rate' },
  { value: '48hr', label: 'Avg Build Time' },
  { value: '5-Year', label: 'Warranty Available' },
]

const features = [
  { icon: <Cpu size={24} />, title: 'Hand-Selected Components', desc: 'Every part is tested and validated before assembly. We only stock tier-1 components from the world\'s best manufacturers.' },
  { icon: <Zap size={24} />, title: 'Performance Optimized', desc: 'Each build is stress-tested, benchmarked, and tuned for maximum performance before it leaves our facility.' },
  { icon: <Shield size={24} />, title: 'Comprehensive Warranty', desc: 'Full 3-year warranty on all pre-built systems with lifetime technical support from our certified engineers.' },
  { icon: <Truck size={24} />, title: 'White-Glove Shipping', desc: 'Military-grade packaging with real-time tracking and full insurance on every shipment.' },
]

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {/* Hero */}
      <section
        aria-label="Hero"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '100px 24px 80px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background grid */}
        <div aria-hidden="true" style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />
        {/* Radial glow */}
        <div aria-hidden="true" style={{
          position: 'absolute',
          top: '20%',
          left: '60%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(108,99,255,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '64px',
            alignItems: 'center',
          }}>
            {/* Left: Text */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.6s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Tag label="NEW 2026 LINEUP" variant="accent" />
                <Tag label="IN STOCK" variant="success" />
              </div>
              <h1 style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}>
                Precision Built.{' '}
                <span style={{ color: 'var(--accent)' }}>Performance</span>{' '}
                Driven.
              </h1>
              <p style={{ fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '480px' }}>
                Static Technology crafts the world's finest custom PCs and stocks the most elite components. Every build is a masterpiece of engineering.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/builds">
                  <Button variant="primary" size="lg">
                    Explore Builds <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/shop">
                  <Button variant="secondary" size="lg">
                    Shop Components
                  </Button>
                </Link>
              </div>

              {/* Stats strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '16px',
                marginTop: '16px',
                paddingTop: '24px',
                borderTop: '1px solid var(--border)',
              }}>
                {stats.map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--accent)' }}>{s.value}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hero card with circuit trace */}
            <div
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease 0.2s',
              }}
            >
              <div className="hero-card" style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--accent)',
                  opacity: 0.4,
                  pointerEvents: 'none',
                  animation: 'pulseGlow 3s ease-in-out infinite',
                }} aria-hidden="true" />
                <img
                  src="https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Static Technology Titan X flagship PC build — illuminated in midnight indigo"
                  style={{ width: '100%', height: '360px', objectFit: 'cover' }}
                />
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <Tag label="Prebuilt" category="Prebuilt" />
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="var(--warning)" color="var(--warning)" />)}
                    </div>
                  </div>
                  <h3 style={{ marginBottom: '4px' }}>Static Titan X</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
                    i9-14900K · RTX 4090 · 64GB DDR5 · 4TB NVMe
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '28px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>$4,999.99</span>
                    <Link to="/builds">
                      <Button variant="primary" size="sm">
                        Configure <ChevronRight size={14} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Static Technology */}
      <section aria-labelledby="why-heading" style={{ padding: '80px 24px', background: 'var(--surface)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <Tag label="WHY CHOOSE US" variant="accent" size="md" />
            <h2 id="why-heading" style={{ marginTop: '16px', marginBottom: '12px' }}>
              The Static Technology Standard
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '17px', maxWidth: '540px', margin: '0 auto' }}>
              We don't just sell parts. We engineer experiences.
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {features.map((f, i) => (
              <div
                key={f.title}
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-medium)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: 'var(--accent-subtle)',
                  border: '1px solid rgba(108,99,255,0.3)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '17px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section aria-labelledby="featured-heading" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <Tag label="HAND PICKED" variant="featured" size="md" />
              <h2 id="featured-heading" style={{ marginTop: '12px' }}>Featured Components</h2>
            </div>
            <Link to="/shop">
              <Button variant="secondary">
                View All <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}>
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section aria-label="Custom build CTA" style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--accent)',
            borderRadius: 'var(--radius-lg)',
            padding: '56px 48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
            flexWrap: 'wrap',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 0 60px rgba(108,99,255,0.08)',
          }}>
            <div aria-hidden="true" style={{
              position: 'absolute',
              right: '-80px',
              top: '-80px',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            <div style={{ maxWidth: '560px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Award size={20} color="var(--accent)" />
                <Tag label="CUSTOM BUILD SERVICE" variant="accent" />
              </div>
              <h2 style={{ marginBottom: '12px', fontSize: '32px' }}>
                Your Dream PC, Built by Experts
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: 1.7 }}>
                Tell us your use case, budget, and preferences. Our engineers will design the perfect system, hand-assemble every component, and ship it to your door ready to power on.
              </p>
            </div>
            <Link to="/builds">
              <Button variant="primary" size="lg">
                Start Your Build <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <Modal
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        title={quickViewProduct?.name}
        maxWidth="700px"
      >
        {quickViewProduct && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
            />
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Tag label={quickViewProduct.category} category={quickViewProduct.category} />
              {quickViewProduct.new && <Tag label="NEW" variant="new" />}
              {quickViewProduct.featured && <Tag label="FEATURED" variant="featured" />}
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{quickViewProduct.description}</p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '8px',
            }}>
              {Object.entries(quickViewProduct.specs).map(([k, v]) => (
                <div key={k} style={{
                  background: 'var(--surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 14px',
                  border: '1px solid var(--border)',
                }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>{k}</div>
                  <div style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
              <span style={{ fontSize: '28px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                ${quickViewProduct.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button variant="secondary" onClick={() => setQuickViewProduct(null)}>Close</Button>
                <Link to="/shop">
                  <Button variant="primary">View in Shop</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
