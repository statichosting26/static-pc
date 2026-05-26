
import { useState } from 'react'
import { Check, Cpu, Zap, Award, ChevronDown, ChevronUp, ShoppingCart } from 'lucide-react'
import Button from '../components/ui/Button'
import Tag from '../components/Tag'
import Badge from '../components/ui/Badge'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const builds = [
  {
    id: 'titan',
    tier: 'TITAN X',
    tagline: 'The Absolute Pinnacle',
    price: 4999.99,
    badge: 'FLAGSHIP',
    badgeVariant: 'accent' as const,
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Zero compromises. The Titan X is our magnum opus — engineered for those who demand the absolute best in every dimension.',
    highlight: true,
    specs: {
      CPU: { value: 'Intel Core i9-14900K', sub: '24-Core, 6.0 GHz Boost, 125W TDP' },
      GPU: { value: 'NVIDIA RTX 4090 FE', sub: '24GB GDDR6X, 16,384 CUDA Cores' },
      RAM: { value: '64GB G.Skill Trident Z5', sub: 'DDR5-7200 CL34, Dual Channel' },
      Storage: { value: '4TB Samsung 990 Pro', sub: 'PCIe 4.0 NVMe RAID 0 Array' },
      Cooling: { value: 'NZXT Kraken Elite 360', sub: '360mm AIO, LCD Pump Head' },
      Motherboard: { value: 'ASUS ROG Maximus Z790 Apex', sub: 'Z790 Chipset, DDR5' },
      PSU: { value: 'Seasonic PRIME TX-1000', sub: '1000W, 80+ Titanium, Fully Modular' },
      Case: { value: 'Lian Li O11 Dynamic EVO', sub: 'Mid Tower, Tempered Glass' },
    },
    features: ['Hand-assembled & stress tested', '5-year full system warranty', 'Priority white-glove shipping', 'Custom cable management', 'Free lifetime tech support', 'RGB synchronization setup'],
    productId: 'prebuilt-001',
  },
  {
    id: 'phantom',
    tier: 'PHANTOM',
    tagline: 'Creator & Streamer Elite',
    price: 2999.99,
    badge: 'BEST SELLER',
    badgeVariant: 'success' as const,
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Built for creators, streamers, and power users who need exceptional multi-threaded performance alongside top-tier gaming capability.',
    highlight: false,
    specs: {
      CPU: { value: 'AMD Ryzen 9 7950X3D', sub: '16-Core, 5.7 GHz Boost, 3D V-Cache' },
      GPU: { value: 'NVIDIA RTX 4080 Super', sub: '16GB GDDR6X, 10,240 CUDA Cores' },
      RAM: { value: '32GB Corsair Dominator', sub: 'DDR5-6000 CL30, Dual Channel' },
      Storage: { value: '2TB Samsung 990 Pro', sub: 'PCIe 4.0 NVMe, 7,450 MB/s Read' },
      Cooling: { value: 'Corsair H150i Elite', sub: '360mm AIO, iCUE RGB' },
      Motherboard: { value: 'ASUS ProArt X670E', sub: 'X670E Chipset, PCIe 5.0' },
      PSU: { value: 'Corsair HX850i', sub: '850W, 80+ Platinum, Fully Modular' },
      Case: { value: 'Fractal Design Torrent', sub: 'Mid Tower, High-Airflow' },
    },
    features: ['Hand-assembled & stress tested', '3-year full system warranty', 'Standard insured shipping', 'Custom cable management', '1-year tech support'],
    productId: 'prebuilt-002',
  },
  {
    id: 'apex',
    tier: 'APEX',
    tagline: 'High-Performance Gaming',
    price: 1799.99,
    badge: 'GREAT VALUE',
    badgeVariant: 'warning' as const,
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'The Apex delivers serious gaming performance at a more accessible price point. No sacrifices on the parts that matter.',
    highlight: false,
    specs: {
      CPU: { value: 'Intel Core i7-14700K', sub: '20-Core, 5.6 GHz Boost' },
      GPU: { value: 'NVIDIA RTX 4070 Ti Super', sub: '16GB GDDR6X, 8,448 CUDA Cores' },
      RAM: { value: '32GB Corsair Vengeance', sub: 'DDR5-5600 CL36, Dual Channel' },
      Storage: { value: '2TB WD Black SN850X', sub: 'PCIe 4.0 NVMe, 7,300 MB/s Read' },
      Cooling: { value: 'be quiet! Dark Rock Pro 5', sub: '250W TDP Air Cooler' },
      Motherboard: { value: 'MSI MAG Z790 Tomahawk', sub: 'Z790 Chipset, DDR5' },
      PSU: { value: 'EVGA SuperNOVA 750 G6', sub: '750W, 80+ Gold, Fully Modular' },
      Case: { value: 'NZXT H7 Flow', sub: 'Mid Tower, High-Airflow' },
    },
    features: ['Hand-assembled & stress tested', '2-year full system warranty', 'Standard insured shipping', '6-month tech support'],
    productId: 'prebuilt-002',
  },
]

export default function Builds() {
  const [expandedBuild, setExpandedBuild] = useState<string | null>('titan')
  const { addItem } = useCart()

  const handleAddBuild = (build: typeof builds[0]) => {
    const product = products.find(p => p.id === build.productId)
    if (product) {
      addItem({ id: build.id, name: `Static ${build.tier}`, price: build.price, image: build.image, category: 'Prebuilt' })
    }
  }

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', textAlign: 'center' }}>
          <Tag label="SIGNATURE BUILDS" variant="accent" size="md" />
          <h1 style={{ marginTop: '16px', marginBottom: '16px', fontSize: 'clamp(32px, 5vw, 52px)' }}>
            Engineered for Supremacy
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            Three tiers. One standard of excellence. Every Static build is hand-assembled, stress-tested, and shipped with care.
          </p>
        </div>
      </div>

      {/* Builds */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 24px' }}>
        {/* Tier comparison strip */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '48px',
        }}>
          {builds.map(b => (
            <button
              key={b.id}
              onClick={() => setExpandedBuild(expandedBuild === b.id ? null : b.id)}
              style={{
                background: expandedBuild === b.id ? 'var(--accent-subtle)' : 'var(--surface)',
                border: `1px solid ${expandedBuild === b.id ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
            >
              <Badge variant={b.badgeVariant}>{b.badge}</Badge>
              <h3 style={{ marginTop: '10px', marginBottom: '4px', fontFamily: 'var(--font-heading)', color: expandedBuild === b.id ? 'var(--accent)' : 'var(--text)' }}>
                Static {b.tier}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>{b.tagline}</p>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>
                ${b.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </button>
          ))}
        </div>

        {/* Expanded build detail */}
        {builds.map(build => (
          expandedBuild === build.id && (
            <div
              key={build.id}
              style={{
                background: 'var(--surface)',
                border: `1px solid ${build.highlight ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                animation: 'scaleIn 0.25s ease',
                boxShadow: build.highlight ? '0 0 40px rgba(108,99,255,0.1)' : 'none',
                marginBottom: '32px',
              }}
            >
              {/* Top accent bar */}
              {build.highlight && (
                <div style={{ height: '3px', background: 'var(--accent)' }} aria-hidden="true" />
              )}

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '0',
              }}>
                {/* Image */}
                <div style={{ position: 'relative', minHeight: '320px' }}>
                  <img
                    src={build.image}
                    alt={`Static ${build.tier} build`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: '320px' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, transparent, var(--surface))',
                  }} aria-hidden="true" />
                </div>

                {/* Content */}
                <div style={{ padding: '40px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <Badge variant={build.badgeVariant}>{build.badge}</Badge>
                    {build.highlight && <Award size={16} color="var(--accent)" />}
                  </div>
                  <h2 style={{ marginBottom: '8px' }}>Static {build.tier}</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
                    {build.description}
                  </p>

                  {/* Spec table */}
                  <div style={{ marginBottom: '24px' }}>
                    {Object.entries(build.specs).map(([component, spec]) => (
                      <div key={component} style={{
                        display: 'flex',
                        gap: '16px',
                        padding: '10px 0',
                        borderBottom: '1px solid var(--border)',
                        alignItems: 'flex-start',
                      }}>
                        <span style={{ width: '110px', flexShrink: 0, fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase', paddingTop: '2px' }}>
                          {component}
                        </span>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{spec.value}</div>
                          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{spec.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {build.features.map(f => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <Check size={13} color="var(--success)" />
                        {f}
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                      ${build.price.toLocaleString('en-US', { minimumFraction