import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X, AlertCircle } from 'lucide-react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Tag from '../components/Tag'
import ProductCard from '../components/ProductCard'
import Modal from '../components/ui/Modal'
import { SkeletonCard } from '../components/ui/Skeleton'
import { products, type Category, type Product } from '../data/products'

const categories: Category[] = ['GPU', 'CPU', 'RAM', 'Storage', 'Cooling', 'PSU', 'Case', 'Motherboard', 'Prebuilt']
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
]

export default function Shop() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All')
  const [sort, setSort] = useState('featured')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [loading] = useState(false)
  const [error] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory)
    if (search) list = list.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    )
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating': list.sort((a, b) => b.rating - a.rating); break
      case 'newest': list.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0)); break
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break
    }
    return list
  }, [search, activeCategory, sort])

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '40px 24px',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <Tag label="COMPONENT STORE" variant="accent" size="md" />
          <h1 style={{ marginTop: '12px', marginBottom: '8px' }}>Shop PC Components</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
            {products.length} premium components, hand-selected and in stock.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Filters */}
        <div style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '24px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}>
          <div style={{ flex: '1', minWidth: '240px', maxWidth: '400px' }}>
            <Input
              placeholder="Search components..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              leftIcon={<Search size={16} />}
              rightIcon={search ? (
                <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', display: 'flex', padding: 0 }}>
                  <X size={14} />
                </button>
              ) : undefined}
              aria-label="Search components"
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SlidersHorizontal size={16} color="var(--text-secondary)" aria-hidden="true" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              aria-label="Sort products"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text)',
                padding: '10px 14px',
                fontSize: '14px',
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {sortOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div
          role="group"
          aria-label="Filter by category"
          style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}
        >
          {(['All', ...categories] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              style={{
                padding: '6px 16px',
                borderRadius: '999px',
                border: `1px solid ${activeCategory === cat ? 'var(--accent)' : 'var(--border)'}`,
                background: activeCategory === cat ? 'var(--accent-subtle)' : 'transparent',
                color: activeCategory === cat ? 'var(--accent)' : 'var(--text-secondary)',
                fontSize: '13px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px', fontFamily: 'var(--font-mono)' }}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          {search ? ` for "${search}"` : ''}
        </p>

        {/* States */}
        {error ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            padding: '80px 24px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
          }} role="alert">
            <AlertCircle size={48} color="var(--error)" />
            <h3>Failed to load products</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Something went wrong. Please try again.</p>
            <Button variant="primary">Retry</Button>
          </div>
        ) : loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            padding: '80px 24px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '48px' }}>🔍</div>
            <h3>No components found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Try adjusting your search or clearing the category filter.
            </p>
            <Button variant="secondary" onClick={() => { setSearch(''); setActiveCategory('All') }}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <Modal
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        title={quickViewProduct?.name}
        maxWidth="700px"
      >
        {quickViewProduct && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <img src={quickViewProduct.image} alt={quickViewProduct.name} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Tag label={quickViewProduct.category} category={quickViewProduct.category} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)', padding: '3px 10px', background: 'var(--surface-elevated)', borderRadius: '999px' }}>{quickViewProduct.partNumber}</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{quickViewProduct.description}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '8px' }}>
              {Object.entries(quickViewProduct.specs).map(([k, v]) => (
                <div key={k} style={{ background: 'var(--surface-elevated)', borderRadius: 'var(--radius-md)', padding: '10px 14px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>{k}</div>
                  <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>${quickViewProduct.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              <Button variant="primary" onClick={() => setQuickViewProduct(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
