
import { useState, useEffect } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, Package, Users, Warehouse,
  Ticket, ChevronLeft, ChevronRight, Bell, Search,
  TrendingUp, Settings, LogOut, Activity, AlertCircle
} from 'lucide-react'
import Logo from '../../components/Logo'
import { tickets } from '../../data/tickets'
import { orders } from '../../data/orders'

const openTickets = tickets.filter(t => t.status === 'open').length
const processingOrders = orders.filter(o => o.status === 'processing').length

const navSections = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { label: 'Orders', href: '/admin/orders', icon: ShoppingBag, badge: processingOrders > 0 ? processingOrders : undefined },
      { label: 'Products', href: '/admin/products', icon: Package },
      { label: 'Inventory', href: '/admin/inventory', icon: Warehouse },
    ],
  },
  {
    label: 'Customers',
    items: [
      { label: 'Customers', href: '/admin/customers', icon: Users },
    ],
  },
  {
    label: 'Support',
    items: [
      { label: 'Tickets', href: '/admin/tickets', icon: Ticket, badge: openTickets > 0 ? openTickets : undefined },
    ],
  },
]

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [time, setTime] = useState(new Date())
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const location = useLocation()

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })

  const formatDate = (d: Date) =>
    d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside
        role="navigation"
        aria-label="Admin navigation"
        style={{
          width: collapsed ? '64px' : '240px',
          minWidth: collapsed ? '64px' : '240px',
          background: 'var(--bg)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          transition: 'width 0.25s ease, min-width 0.25s ease',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Sidebar header */}
        <div style={{
          height: '60px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          padding: collapsed ? '0 16px' : '0 16px',
          justifyContent: collapsed ? 'center' : 'space-between',
          flexShrink: 0,
        }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
              <Logo size={28} showText={false} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text)', whiteSpace: 'nowrap' }}>Static Admin</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>v2.4.1</div>
              </div>
            </div>
          )}
          {collapsed && <Logo size={28} showText={false} />}
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '12px 0' }}>
          {navSections.map(section => (
            <div key={section.label} style={{ marginBottom: '4px' }}>
              {!collapsed && (
                <div style={{
                  padding: '8px 16px 4px',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                  userSelect: 'none',
                }}>
                  {section.label}
                </div>
              )}
              {section.items.map(item => {
                const isActive = item.exact
                  ? location.pathname === item.href
                  : location.pathname.startsWith(item.href)
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    title={collapsed ? item.label : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: collapsed ? '10px 0' : '9px 16px',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      margin: '1px 8px',
                      borderRadius: 'var(--radius-md)',
                      borderLeft: isActive && !collapsed ? '3px solid var(--accent)' : '3px solid transparent',
                      paddingLeft: collapsed ? undefined : isActive ? '13px' : '13px',
                      background: isActive ? 'rgba(108,99,255,0.12)' : 'transparent',
                      color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 400,
                      transition: 'all 0.15s ease',
                      position: 'relative',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                        e.currentTarget.style.color = 'var(--text)'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.color = 'var(--text-secondary)'
                      }
                    }}
                  >
                    <Icon size={16} style={{ flexShrink: 0 }} />
                    {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
                    {!collapsed && item.badge !== undefined && (
                      <span style={{
                        background: 'var(--accent)',
                        color: '#fff',
                        borderRadius: '10px',
                        padding: '1px 7px',
                        fontSize: '11px',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        minWidth: '20px',
                        textAlign: 'center',
                      }}>
                        {item.badge}
                      </span>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        background: 'var(--accent)',
                        borderRadius: '50%',
                        width: '8px',
                        height: '8px',
                      }} />
                    )}
                  </NavLink>
                )
              })}
              {!collapsed && <div style={{ height: '1px', background: 'var(--border)', margin: '8px 16px' }} />}
            </div>
          ))}
        </nav>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(v => !v)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            position: 'absolute',
            top: '50%',
            right: '-12px',
            transform: 'translateY(-50%)',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'var(--surface-elevated)',
            border: '1px solid var(--border)',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 20,
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--accent)'
            e.currentTarget.style.color = '#fff'
            e.currentTarget.style.borderColor = 'var(--accent)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--surface-elevated)'
            e.currentTarget.style.color = 'var(--text-secondary)'
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>

        {/* Bottom status */}
        <div style={{
          borderTop: '1px solid var(--border)',
          padding: collapsed ? '12px 8px' : '12px 16px',
          flexShrink: 0,
        }}>
          {!collapsed && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                <Activity size={12} style={{ color: 'var(--success)' }} />
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--success)' }}>System Online</span>
              </div>
              <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {formatTime(time)}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {formatDate(time)}
              </div>
            </>
          )}
          {collapsed && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Activity size={14} style={{ color: 'var(--success)' }} />
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top header */}
        <header style={{
          height: '60px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          gap: '12px',
          background: 'var(--bg)',
          flexShrink: 0,
        }}>
          {/* Search */}
          <div style={{ flex: 1, maxWidth: '400px', position: 'relative' }}>
            <Search size={14} style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)',
              pointerEvents: 'none',
            }} />
            <input
              type="search"
              placeholder="Search orders, customers, tickets…"
              aria-label="Global search"
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              style={{
                width: '100%',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '7px 12px 7px 32px',
                fontSize: '13px',
                color: 'var(--text)',
                outline: 'none',
                transition: 'border-color 0.15s',
              }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <div style={{ flex: 1 }} />

          {/* Alerts badge */}
          <div style={{ position: 'relative' }}>
            <button
              aria-label={`${openTickets} open alerts`}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-secondary)',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--accent)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              <Bell size={16} />
              {openTickets > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: 'var(--error)',
                  color: '#fff',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {openTickets}
                </span>
              )}
            </button>
          </div>

          {/* Alerts banner */}
          {(openTickets > 0 || processingOrders > 0) && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(214,69,69,0.1)',
              border: '1px solid rgba(214,69,69,0.3)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 12px',
              fontSize: '12px',
              color: '#D64545',
              fontFamily: 'var(--font-mono)',
            }}>
              <AlertCircle size={12} />
              {openTickets} open tickets
            </div>
          )}

          {/* Admin avatar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 10