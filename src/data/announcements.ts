export type AnnouncementType = 'info' | 'warning' | 'critical' | 'success'

export interface Announcement {
  id: string
  title: string
  body: string
  type: AnnouncementType
  active: boolean
  createdAt: string
  createdBy: string
}

export const announcements: Announcement[] = [
  {
    id: 'ANN-001',
    title: 'RTX 4090 Restock Incoming',
    body: 'We\'re receiving a shipment of 20 RTX 4090 FE units on Jan 18th. Update inventory and notify waitlisted customers.',
    type: 'info',
    active: true,
    createdAt: '2024-01-15T08:00:00Z',
    createdBy: 'Admin',
  },
  {
    id: 'ANN-002',
    title: 'Carrier Delays — FedEx Ground',
    body: 'FedEx Ground is experiencing 2-3 day delays in the Pacific Northwest region. Notify affected customers proactively.',
    type: 'warning',
    active: true,
    createdAt: '2024-01-14T12:00:00Z',
    createdBy: 'Ops Team',
  },
  {
    id: 'ANN-003',
    title: 'CRITICAL: Payment Gateway Intermittent Failures',
    body: 'Stripe is reporting intermittent failures on 3DS authentication. Monitor checkout conversion rate closely.',
    type: 'critical',
    active: true,
    createdAt: '2024-01-15T06:30:00Z',
    createdBy: 'Dev Team',
  },
  {
    id: 'ANN-004',
    title: 'Q4 Revenue Target Achieved',
    body: 'We hit $2.4M in Q4 revenue, 18% above target. Team bonus payouts will be processed by Jan 31st.',
    type: 'success',
    active: false,
    createdAt: '2024-01-10T09:00:00Z',
    createdBy: 'Finance',
  },
]

export const announcementMeta: Record<AnnouncementType, { bg: string; border: string; text: string; icon: string }> = {
  info:     { bg: 'rgba(96,165,250,0.1)',  border: 'rgba(96,165,250,0.3)',  text: '#60A5FA', icon: 'ℹ' },
  warning:  { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', text: '#F59E0B', icon: '⚠' },
  critical: { bg: 'rgba(214,69,69,0.1)',  border: 'rgba(214,69,69,0.3)',  text: '#D64545', icon: '🚨' },
  success:  { bg: 'rgba(31,157,85,0.1)',  border: 'rgba(31,157,85,0.3)',  text: '#1F9D55', icon: '✓' },
}
