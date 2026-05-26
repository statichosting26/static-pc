
import { useState, useMemo } from 'react'
import { Search, Grid, List, Plus, Edit2, X, AlertTriangle, Package } from 'lucide-react'
import { products, Product, ProductCategory } from '../../data/products'

const categories: (ProductCategory | 'All')[] = ['All', 'GPU', 'CPU', 'Motherboard', 'RAM', 'Storage', 'Cooling', 'PSU', 'Case', 'Pre-built']

export default function AdminProducts() {
  const [view, setView] = useState<'table' | 'grid'>('table')
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState<ProductCategory | 'All'>('All')
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [editStock, setEditStock] = useState<Record<string, string>>({})

  const filtered = useMemo(() => {
    let list = [...products]
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    if (cat !== 'All') list = list.filter(p => p.category === cat)
    return list
  }, [search, cat])

  return (
    <div style={{ padding: '24px', color: '#F0F0FF' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#F0F0FF', margin: 0, letterSpacing: '-0.02em' }}>Products</h1>
          <p style={{ fontSize: '13px', color: '#8888AA', margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>{filtered.length} products</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ display: 'flex', background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '10px', overflow: 'hidden' }}>
            {(['table', 'grid'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                style={{ padding: '7px 12px', background: view === v ? '#6C63FF' : 'transparent', border: 'none', color: view === v ? '#fff' : '#8888AA', cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center' }}>
                {v === 'table' ? <List size={14} /> : <Grid size={14} />}
              </button>
            ))}
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#6C63FF', border: 'none', borderRadius: '10px', padding: '8px 14px', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={14} /> Add Product
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)}
            style={{ background: cat === c ? '#6C63FF' : '#13131F', border: `1px solid ${cat === c ? '#6C63FF' : '#2A2A3D'}`, borderRadius: '8px', padding: '5px 12px', fontSize: '12px', color: cat === c ? '#fff' : '#8888AA', cursor: 'pointer', transition: 'all 0.15s', fontFamily: "'JetBrains Mono', monospace" }}>
            {c}
          </button>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: 'relative', maxWidth: '320px', marginBottom: '16px' }}>
        <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#8888AA', pointerEvents: 'none' }} />
        <input type="search" placeholder="Search products, SKUs…" aria-label="Search products" value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '10px', padding: '8px 12px 8px 30px', fontSize: '13px', color: '#F0F0FF', outline: 'none', boxSizing: 'border-box' }}
          onFocus={e => { e.target.style.borderColor = '#6C63FF'; e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)' }}
          onBlur={e => { e.target.style.borderColor = '#2A2A3D'; e.target.style.boxShadow = 'none' }}
        />
      </div>

      {view === 'table' ? (
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '60px 24px', textAlign: 'center' }}>
              <Package size={40} style={{ color: '#2A2A3D', marginBottom: '12px' }} />
              <div style={{ fontSize: '16px', fontWeight: 600, color: '#F0F0FF', marginBottom: '6px' }}>No products found</div>
              <div style={{ fontSize: '13px', color: '#8888AA' }}>Try adjusting your search or category filter</div>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#1A1A2E' }}>
                  {['#', 'Product', 'SKU', 'Category', 'Price', 'Stock', 'Status', ''].map(h => (
                    <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#8888AA', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid #2A2A3D' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const isLow = p.stock <= p.reorderThreshold
                  const isOut = p.stock === 0
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid #2A2A3D', transition: 'background 0.1s' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                    >
                      <td style={{ padding: '11px 16px' }}>
                        <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#2A2A3D' }}>{String(i + 1).padStart(2, '0')}</span>
                      </td>
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#1A1A2E', border: '1px solid #2A2A3D', overflow: 'hidden', flexShrink: 0 }}>
                            <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <div>
                            <div style={{ fontSize: '13px', color: '#F0F0FF', fontWeight: 500 }}>{p.name}</div>
                            {p.featured && <span style={{ fontSize: '10px', background: 'rgba(108,99,255,0.15)', color: '#6C63FF', borderRadius: '4px', padding: '1px 6px', fontFamily: "'JetBrains Mono', monospace" }}>Featured</span>}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '11px 16px', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace", color: '#8888AA' }}>{p.sku}</td>
                      <td style={{ padding: '11px 16px', fontSize: '12px', color: '#8888AA' }}>{p.category}</td>
                      <td style={{ padding: '11px 16px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color: '#F0F0FF', fontWeight: 600 }}>
                        ${p.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                      <td style={{ padding: '11px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color: isOut ? '#D64545' : isLow ? '#F59E0B' : '#1F9D55', fontWeight: 600 }}>
                            {p.stock}
                          </span>
                          <div style={{ width: '48px', height: '4px', background: '#2A2A3D', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', borderRadius: '2px', width: `${Math.min(100, (p.stock / Math.max(p.stock, p.reorderThreshold * 2)) * 100)}%`, background: isOut ? '#D64545' : isLow ? '#F59E0B' : '#1F9D55' }} />
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '11px 16px' }}>
                        <span style={{
                          background: isOut ? 'rgba(214,69,69,0.15)' : isLow ? 'rgba(245,158,11,0.15)' : 'rgba(31,157,85,0.15)',
                          color: isOut ? '#D64545' : isLow ? '#F59E0B' : '#1F9D55',
                          borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600,
                        }}>
                          {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock'}
                        </span>
                      </td>
                      <td style={{ padding: '11px 16px' }}>
                        <button onClick={() => setEditProduct(p)} style={{ background: 'none', border: 'none', color: '#8888AA', cursor: 'pointer', padding: '4px', borderRadius: '6px', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#6C63FF'; (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.1)' }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#8888AA'; (e.currentTarget as HTMLElement).style.background = 'none' }}
                        >
                          <Edit2 size={13} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      ) :