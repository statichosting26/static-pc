import { useState, useMemo } from 'react'
import { Search, Filter, Download, ChevronUp, ChevronDown, X, Package, MapPin, CreditCard, Truck } from 'lucide-react'
import { orders, Order, OrderStatus, orderStatusMeta } from '../../data/orders'

type SortKey = 'id' | 'customer' | 'total' | 'createdAt' | 'status'

export default function AdminOrders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [sortKey, setSortKey] = useState<SortKey>('createdAt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [detail, setDetail] = useState<Order | null>(null)

  const filtered = useMemo(() => {
    let list = [...orders]
    if (search) list = list.filter(o => o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase()) || o.email.toLowerCase().includes(search.toLowerCase()))
    if (statusFilter !== 'all') list = list.filter(o => o.status === statusFilter)
    list.sort((a, b) => {
      let va: any = a[sortKey], vb: any = b[sortKey]
      if (sortKey === 'total') { va = Number(va); vb = Number(vb) }
      if (sortKey === 'createdAt') { va = new Date(va).getTime(); vb = new Date(vb).getTime() }
      if (va < vb) return sortDir === 'asc' ? -1 : 1
      if (va > vb) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [search, statusFilter, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  const selectAll = () => {
    if (selected.size === filtered.length) setSelected(new Set())
    else setSelected(new Set(filtered.map(o => o.id)))
  }

  const exportCSV = () => {
    const rows = [['Order ID', 'Customer', 'Email', 'Status', 'Total', 'Date']]
    filtered.forEach(o => rows.push([o.id, o.customer, o.email, o.status, String(o.total), o.createdAt]))
    const csv = rows.map(r => r.join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'orders.csv'
    a.click()
  }

  const SortIcon = ({ k }: { k: SortKey }) => sortKey === k
    ? (sortDir === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />)
    : <span style={{ opacity: 0.3 }}><ChevronDown size={11} /></span>

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: orders.length }
    orders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1 })
    return counts
  }, [])

  return (
    <div style={{ padding: '24px', color: '#F0F0FF' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#F0F0FF', margin: 0, letterSpacing: '-0.02em' }}>Orders</h1>
          <p style={{ fontSize: '13px', color: '#8888AA', margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>
            {filtered.length} orders {statusFilter !== 'all' ? `· ${statusFilter}` : ''}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {selected.size > 0 && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.4)', borderRadius: '10px', padding: '8px 14px', color: '#6C63FF', fontSize: '13px', cursor: 'pointer' }}>
              Bulk Actions ({selected.size})
            </button>
          )}
          <button onClick={exportCSV} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '10px', padding: '8px 14px', color: '#8888AA', fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#6C63FF'; (e.currentTarget as HTMLElement).style.color = '#6C63FF' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2A2A3D'; (e.currentTarget as HTMLElement).style.color = '#8888AA' }}
          >
            <Download size={13} /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: '1', minWidth: '200px', maxWidth: '320px' }}>
          <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#8888AA', pointerEvents: 'none' }} />
          <input type="search" placeholder="Search by order ID, customer…" aria-label="Search orders" value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '10px', padding: '8px 12px 8px 30px', fontSize: '13px', color: '#F0F0FF', outline: 'none', boxSizing: 'border-box' }}
            onFocus={e => { e.target.style.borderColor = '#6C63FF'; e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)' }}
            onBlur={e => { e.target.style.borderColor = '#2A2A3D'; e.target.style.boxShadow = 'none' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['all', 'processing', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              style={{
                background: statusFilter === s ? (s === 'all' ? '#6C63FF' : orderStatusMeta[s as OrderStatus]?.bg || '#6C63FF') : '#13131F',
                border: `1px solid ${statusFilter === s ? (s === 'all' ? '#6C63FF' : orderStatusMeta[s as OrderStatus]?.text || '#6C63FF') : '#2A2A3D'}`,
                borderRadius: '8px', padding: '6px 12px', fontSize: '12px', cursor: 'pointer',
                color: statusFilter === s ? (s === 'all' ? '#fff' : orderStatusMeta[s as OrderStatus]?.text || '#fff') : '#8888AA',
                fontFamily: "'JetBrains Mono', monospace", transition: 'all 0.15s',
              }}
            >
              {s === 'all' ? 'All' : orderStatusMeta[s as OrderStatus]?.label} {statusCounts[s] !== undefined ? `(${statusCounts[s]})` : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: '60px 24px', textAlign: 'center' }}>
            <Package size={40} style={{ color: '#2A2A3D', marginBottom: '12px' }} />
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#F0F0FF', marginBottom: '6px' }}>No orders found</div>
            <div style={{ fontSize: '13px', color: '#8888AA' }}>Try adjusting your search or filter</div>
            <button onClick={() => { setSearch(''); setStatusFilter('all') }} style={{ marginTop: '16px', background: '#6C63FF', border: 'none', borderRadius: '10px', padding: '8px 16px', color: '#fff', fontSize: '13px', cursor: 'pointer' }}>
              Clear filters
            </button>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1A1A2E' }}>
                <th style={{ padding: '11px 16px', width: '40px' }}>
                  <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0} onChange={selectAll} aria-label="Select all orders"
                    style={{ accentColor: '#6C63FF', cursor: 'pointer' }} />
                </th>
                {([['#', null], ['Order', 'id'], ['Customer', 'customer'], ['Status', 'status'], ['Items', null], ['Total', 'total'], ['Date', 'createdAt']] as [string, SortKey | null][]).map(([label, key]) => (
                  <th key={label} onClick={key ? () => toggleSort(key) : undefined}
                    style={{ padding: '11px 16px', textAlign: 'left', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#8888AA', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid #2A2A3D', cursor: key ? 'pointer' : 'default', userSelect: 'none', whiteSpace: 'nowrap' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      {label} {key && <SortIcon k={key} />}
                    </span>
                  </th>
                ))}
                <th style={{ padding: '11px 16px', borderBottom: '1px solid #2A2A3D' }} />
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => {
                const sm = orderStatusMeta[order.status]
                const isSelected = selected.has(order.id)
                return (
                  <tr key={order.id}
                    style={{ borderBottom: '1px solid #2A2A3D', background: isSelected ? 'rgba(108,99,255,0.06)' : 'transparent', transition: 'background 0.1s', cursor: 'pointer' }}
                    onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)' }}
                    onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <td style={{ padding: '11px 16px' }} onClick={e => e.stopPropagation()}>
                      <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(order.id)} aria-label={`Select order ${order.id}`} style={{ accentColor: '#6C63FF', cursor: 'pointer' }} />
                    </td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#2A2A3D' }}>{String(i + 1).padStart(2, '0')}</span>
                    </td>
                    <td style={{ padding: '11px 16px' }} onClick={() => setDetail(order)}>
                      <span style={{ fontSize: '13px', color: '#6C63FF', fontFamily: "'JetBrains Mono', monospace" }}>{order.id}</span>
                    </td>
                    <td style={{ padding: '11px 16px' }} onClick={() => setDetail(order)}>
                      <div style={{ fontSize: '13px', color: '#F0F0FF' }}>{order.customer}</div>
                      <div style={{ fontSize: '11px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace" }}>{order.email}</div>
                    </td>
                    <td style={{ padding: '11px 16px' }} onClick={() => setDetail(order)}>
                      <span style={{ background: sm.bg, color: sm.text, borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
                        {sm.label}
                      </span>
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: '12px', color: '#8888AA' }} onClick={() => setDetail(order)}>
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </td>
                    <td style={{ padding: '11px 16px' }} onClick={() => setDetail(order)}>
                      <span style={{ fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color: '#F0F0FF', fontWeight: 600 }}>
                        ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: '12px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace" }} onClick={() => setDetail(order)}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' })}
                    </td>
                    <td style={{ padding: '11px 16px' }}>
                      <button onClick={() => setDetail(order)} style={{ background: 'none', border: 'none', color: '#8888AA', cursor: 'pointer', fontSize: '12px', padding: '4px 8px', borderRadius: '6px', transition: 'all 0.15s' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#6C63FF'; (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.1)' }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#8888AA'; (e.currentTarget as HTMLElement).style.background = 'none' }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Order detail slide-over */}
      {detail && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}
          onClick={() => setDetail(null)}>
          <div style={{ width: '480px', height: '100%', background: '#13131F', borderLeft: '1px solid #2A2A3D', overflowY: 'auto', padding: '24px' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#F0F0FF' }}>{detail.id}</div>
                <div style={{ fontSize: '12px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace", marginTop: '2px' }}>
                  {new Date(detail.createdAt).toLocaleString()}
                </div>
              </div>
              <button onClick={() => setDetail(null)} style={{ background: '#1A1A2E', border: '1px solid #2A2A3D', borderRadius: '8px', padding: '6px', color: '#8888AA', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <span style={{ background: orderStatusMeta[detail.status].bg, color: orderStatusMeta[detail.status].text, borderRadius: '6px', padding: '4px 10px', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
                {orderStatusMeta[detail.status].label}
              </span>
            </div>

            <Section icon={<Package size={14} color="#6C63FF" />} title="Customer">
              <Row label="Name" value={detail.customer} />
              <Row label="Email" value={detail.email} />
              <Row label="Payment" value={detail.paymentMethod} />
            </Section>

            <Section icon={<MapPin size={14} color="#6C63FF" />} title="Shipping">
              <div style={{ fontSize: '13px', color: '#F0F0FF', padding: '8px 0' }}>{detail.shippingAddress}</div>
              {detail.trackingNumber && <Row label="Tracking" value={detail.trackingNumber} mono />}
            </Section>

            <Section icon={<Package size={14} color="#6C63FF" />} title="Order Items">
              {detail.items.map(item => (
                <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(42,42,61,0.5)' }}>
                  <div>
                    <div style={{ fontSize: '13px', color: '#F0F0FF' }}>{item.name}</div>
                    <div style={{ fontSize: '11px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace" }}>Qty: {item.qty}</div>
                  </div>
                  <span style={{ fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color: '#F0F0FF', fontWeight: 600 }}>
                    ${(item.price * item.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>Total</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#6C63FF', fontFamily: "'JetBrains Mono', monospace" }}>
                  ${detail.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </Section>

            <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
              <button style={{ flex: 1, background: '#6C63FF', border: 'none', borderRadius: '10px', padding: '10px', color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>
                Update Status
              </button>
              <button style={{ flex: 1, background: 'transparent', border: '1px solid #2A2A3D', borderRadius: '10px', padding: '10px', color: '#8888AA', fontSize: '13px', cursor: 'pointer' }}>
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', paddingBottom: '8px', borderBottom: '1px solid #2A2A3D' }}>
        {icon}
        <span style={{ fontSize: '12px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, color: '#8888AA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
      </div>
      {children}
    </div>
  )
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(42,42,61,0.5)' }}>
      <span style={{ fontSize: '12px', color: '#8888AA' }}>{label}</span>
      <span style={{ fontSize: '12px', color: '#F0F0FF', fontFamily: mono ? "'JetBrains Mono', monospace" : 'inherit' }}>{value}</span>
    </div>
  )
}
