import { useState } from 'react'
import {
  TrendingUp, TrendingDown, ShoppingBag, Users, DollarSign,
  Package, AlertTriangle, CheckCircle, Clock, Zap, ArrowRight,
  RefreshCw, BarChart2, Activity
} from 'lucide-react'
import { orders, orderStatusMeta } from '../../data/orders'
import { customers } from '../../data/customers'
import { tickets, statusMeta, priorityMeta } from '../../data/tickets'
import { products } from '../../data/products'
import { announcements, announcementMeta } from '../../data/announcements'
import { useNavigate } from 'react-router-dom'

const totalRevenue = orders.filter(o => o.status !== 'cancelled' && o.status !== 'refunded').reduce((s, o) => s + o.total, 0)
const totalOrders = orders.length
const processingCount = orders.filter(o => o.status === 'processing').length
const openTicketCount = tickets.filter(t => t.status === 'open').length
const lowStockProducts = products.filter(p => p.stock <= p.reorderThreshold)

const revenueData = [3200, 4100, 3800, 5200, 4700, 6100, 5800, 7200, 6500, 8100, 7400, 9200]
const orderData = [12, 18, 14, 22, 19, 26, 23, 31, 27, 35, 29, 38]

function Sparkline({ data, color, height = 40 }: { data: number[]; color: string; height?: number }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 120, h = height
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / range) * (h - 4) - 2
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={points.split(' ').pop()!.split(',')[0]} cy={points.split(' ').pop()!.split(',')[1]} r="3" fill={color} />
    </svg>
  )
}

function StatCard({ label, value, sub, trend, trendUp, color, icon: Icon, sparkData }: {
  label: string; value: string; sub: string; trend: string; trendUp: boolean;
  color: string; icon: any; sparkData?: number[]
}) {
  return (
    <div style={{
      background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px',
      padding: '20px 24px', position: 'relative', overflow: 'hidden',
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={color} />
        </div>
        {sparkData && <Sparkline data={sparkData} color={color} />}
      </div>
      <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#F0F0FF', letterSpacing: '-0.02em', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: '13px', color: '#8888AA', marginTop: '4px' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '10px' }}>
        {trendUp ? <TrendingUp size={12} color="#1F9D55" /> : <TrendingDown size={12} color="#D64545" />}
        <span style={{ fontSize: '12px', color: trendUp ? '#1F9D55' : '#D64545', fontFamily: "'JetBrains Mono', monospace" }}>{trend}</span>
        <span style={{ fontSize: '12px', color: '#8888AA' }}>{sub}</span>
      </div>
    </div>
  )
}

const activityLog = [
  { id: 1, type: 'order', msg: 'New order ORD-9201 placed by Marcus Chen', time: '2 min ago', color: '#6C63FF' },
  { id: 2, type: 'ticket', msg: 'Ticket TKT-0008 opened — PSU defect reported', time: '18 min ago', color: '#D64545' },
  { id: 3, type: 'order', msg: 'Order ORD-8821 status updated to Shipped', time: '34 min ago', color: '#60A5FA' },
  { id: 4, type: 'customer', msg: 'New customer Tyler Nguyen registered', time: '1h ago', color: '#1F9D55' },
  { id: 5, type: 'ticket', msg: 'Ticket TKT-0003 escalated — duplicate billing', time: '2h ago', color: '#D64545' },
  { id: 6, type: 'order', msg: 'Order ORD-7743 refunded — $4,999.99', time: '3h ago', color: '#F59E0B' },
  { id: 7, type: 'product', msg: 'Ryzen 9 7950X3D stock dropped to 3 units', time: '4h ago', color: '#F59E0B' },
  { id: 8, type: 'order', msg: 'Order ORD-9055 delivered to Priya Sharma', time: '5h ago', color: '#1F9D55' },
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1200)
  }

  const activeAnnouncements = announcements.filter(a => a.active)

  return (
    <div style={{ padding: '24px', color: '#F0F0FF', maxWidth: '1400px' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: '#F0F0FF', margin: 0, letterSpacing: '-0.02em' }}>
            Dashboard
          </h1>
          <p style={{ fontSize: '13px', color: '#8888AA', margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace" }}>
            Live overview — Static PC Admin
          </p>
        </div>
        <button
          onClick={handleRefresh}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: '#13131F', border: '1px solid #2A2A3D',
            borderRadius: '10px', padding: '8px 14px', color: '#8888AA',
            fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#6C63FF'; (e.currentTarget as HTMLElement).style.color = '#6C63FF' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2A2A3D'; (e.currentTarget as HTMLElement).style.color = '#8888AA' }}
        >
          <RefreshCw size={13} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
          Refresh
        </button>
      </div>

      {/* Active announcements */}
      {activeAnnouncements.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
          {activeAnnouncements.map(ann => {
            const meta = announcementMeta[ann.type]
            return (
              <div key={ann.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '10px',
                background: meta.bg, border: `1px solid ${meta.border}`,
                borderRadius: '10px', padding: '12px 16px',
              }}>
                <span style={{ fontSize: '14px', flexShrink: 0 }}>{meta.icon}</span>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: meta.text }}>{ann.title}: </span>
                  <span style={{ fontSize: '13px', color: '#8888AA' }}>{ann.body}</span>
                </div>
                <span style={{ fontSize: '11px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>
                  {ann.createdBy}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <StatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`} sub="vs last month" trend="+18.4%" trendUp color="#6C63FF" icon={DollarSign} sparkData={revenueData} />
        <StatCard label="Total Orders" value={String(totalOrders)} sub="vs last month" trend="+12.1%" trendUp color="#1F9D55" icon={ShoppingBag} sparkData={orderData} />
        <StatCard label="Active Customers" value={String(customers.filter(c => c.totalOrders > 0).length)} sub="vs last month" trend="+5.3%" trendUp color="#60A5FA" icon={Users} />
        <StatCard label="Avg Order Value" value={`$${(totalRevenue / totalOrders).toFixed(0)}`} sub="vs last month" trend="-2.1%" trendUp={false} color="#F59E0B" icon={BarChart2} />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', marginBottom: '16px' }}>
        {/* Recent orders */}
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #2A2A3D', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag size={15} color="#6C63FF" />
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>Recent Orders</span>
            </div>
            <button
              onClick={() => navigate('/admin/orders')}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#6C63FF', fontSize: '12px', cursor: 'pointer', padding: '4px 0' }}
            >
              View all <ArrowRight size={11} />
            </button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1A1A2E' }}>
                {['Order', 'Customer', 'Status', 'Total', 'Date'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#8888AA', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase', borderBottom: '1px solid #2A2A3D' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 6).map((order, i) => {
                const sm = orderStatusMeta[order.status]
                return (
                  <tr
                    key={order.id}
                    style={{ borderBottom: '1px solid #2A2A3D', cursor: 'pointer', transition: 'background 0.1s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                  >
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#8888AA' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{ fontSize: '13px', color: '#6C63FF', fontFamily: "'JetBrains Mono', monospace", marginLeft: '8px' }}>{order.id}</span>
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: '13px', color: '#F0F0FF' }}>{order.customer}</td>
                    <td style={{ padding: '11px 16px' }}>
                      <span style={{ background: sm.bg, color: sm.text, borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace', fontWeight: 600 }}>
                        {sm.label}
                      </span>
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace", color: '#F0F0FF' }}>
                      ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td style={{ padding: '11px 16px', fontSize: '12px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace" }}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Activity log */}
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #2A2A3D', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={15} color="#6C63FF" />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>Live Activity</span>
            <div style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#1F9D55', boxShadow: '0 0 6px #1F9D55' }} />
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
            {activityLog.map((item, i) => (
              <div key={item.id} style={{ padding: '10px 16px', display: 'flex', gap: '10px', alignItems: 'flex-start', borderBottom: i < activityLog.length - 1 ? '1px solid rgba(42,42,61,0.5)' : 'none' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: item.color, marginTop: '5px', flexShrink: 0, boxShadow: `0 0 4px ${item.color}` }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#F0F0FF', lineHeight: 1.4 }}>{item.msg}</div>
                  <div style={{ fontSize: '11px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace", marginTop: '2px' }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
        {/* Open tickets */}
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #2A2A3D', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={15} color="#F59E0B" />
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>Open Tickets</span>
            </div>
            <span style={{ background: 'rgba(214,69,69,0.15)', color: '#D64545', borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
              {openTicketCount} open
            </span>
          </div>
          <div style={{ padding: '8px 0' }}>
            {tickets.filter(t => t.status === 'open').slice(0, 4).map(t => {
              const pm = priorityMeta[t.priority]
              return (
                <div key={t.id} style={{ padding: '10px 16px', display: 'flex', gap: '10px', alignItems: 'center', borderBottom: '1px solid rgba(42,42,61,0.5)', cursor: 'pointer' }}
                  onClick={() => navigate('/admin/tickets')}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                >
                  <div style={{ width: '3px', height: '32px', borderRadius: '2px', background: pm.border, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '12px', color: '#F0F0FF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.subject}</div>
                    <div style={{ fontSize: '11px', color: '#8888AA', fontFamily: "'JetBrains Mono', monospace", marginTop: '2px' }}>{t.customer}</div>
                  </div>
                  <span style={{ background: pm.bg, color: pm.text, borderRadius: '6px', padding: '2px 6px', fontSize: '10px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, flexShrink: 0 }}>
                    {pm.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Low stock */}
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #2A2A3D', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Package size={15} color="#F59E0B" />
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>Low Stock</span>
            </div>
            <span style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B', borderRadius: '6px', padding: '2px 8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
              {lowStockProducts.length} items
            </span>
          </div>
          <div style={{ padding: '8px 0' }}>
            {lowStockProducts.map(p => (
              <div key={p.id} style={{ padding: '10px 16px', borderBottom: '1px solid rgba(42,42,61,0.5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#F0F0FF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, marginRight: '8px' }}>{p.name}</span>
                  <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: p.stock === 0 ? '#D64545' : '#F59E0B', flexShrink: 0 }}>
                    {p.stock}/{p.reorderThreshold}
                  </span>
                </div>
                <div style={{ height: '4px', background: '#2A2A3D', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: '2px',
                    width: `${Math.min(100, (p.stock / p.reorderThreshold) * 100)}%`,
                    background: p.stock === 0 ? '#D64545' : p.stock <= p.reorderThreshold / 2 ? '#F59E0B' : '#1F9D55',
                    transition: 'width 0.3s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System health */}
        <div style={{ background: '#13131F', border: '1px solid #2A2A3D', borderRadius: '16px', padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Zap size={15} color="#6C63FF" />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#F0F0FF', fontFamily: "'Space Grotesk', sans-serif" }}>System Health</span>
          </div>
          {[
            { label: 'API Gateway', status: 'Operational', ok: true },
            { label: 'Database', status: 'Operational', ok: true },
            { label: 'Payment Gateway', status: 'Degraded', ok: false },
            { label: 'CDN / Assets', status: 'Operational', ok: true },
            { label: 'Email Service', status: 'Operational', ok: true },
            { label: 'Shipping API', status: 'Operational', ok: true },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(42,42,61,0.5)' }}>
              <span style={{ fontSize: '13px', color: '#8888AA' }}>{item.label}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                {item.ok ? <CheckCircle size={12} color="#1F9D55" /> : <AlertTriangle size={12} color="#F59E0B" />}
                <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: item.ok ? '#1F9D55' : '#F59E0B' }}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
