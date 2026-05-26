export type CustomerSegment = 'VIP' | 'Regular' | 'New' | 'At-Risk'

export interface Customer {
  id: string
  name: string
  email: string
  joinedAt: string
  totalOrders: number
  totalSpent: number
  segment: CustomerSegment
  lastOrderAt: string
  location: string
}

export const customers: Customer[] = [
  { id: 'CUS-001', name: 'Marcus Chen',    email: 'marcus.chen@email.com',      joinedAt: '2023-06-15', totalOrders: 5, totalSpent: 8942.45, segment: 'VIP',     lastOrderAt: '2024-01-14', location: 'San Francisco, CA' },
  { id: 'CUS-002', name: 'Sarah Kim',      email: 'sarah.kim@techcorp.io',       joinedAt: '2023-09-20', totalOrders: 3, totalSpent: 2890.45, segment: 'Regular', lastOrderAt: '2024-01-09', location: 'Austin, TX' },
  { id: 'CUS-003', name: 'David Okonkwo',  email: 'd.okonkwo@gmail.com',         joinedAt: '2023-12-01', totalOrders: 2, totalSpent: 9999.98, segment: 'VIP',     lastOrderAt: '2024-01-03', location: 'New York, NY' },
  { id: 'CUS-004', name: 'Emma Rodriguez', email: 'emma.r@designstudio.com',     joinedAt: '2023-11-10', totalOrders: 2, totalSpent: 1429.97, segment: 'Regular', lastOrderAt: '2024-01-05', location: 'Portland, OR' },
  { id: 'CUS-005', name: 'Tyler Nguyen',   email: 'tyler.nguyen@proton.me',      joinedAt: '2024-01-01', totalOrders: 1, totalSpent: 359.98,  segment: 'New',     lastOrderAt: '2024-01-11', location: 'Denver, CO' },
  { id: 'CUS-006', name: 'Priya Sharma',   email: 'priya.sharma@outlook.com',    joinedAt: '2023-07-22', totalOrders: 4, totalSpent: 1840.92, segment: 'Regular', lastOrderAt: '2024-01-08', location: 'Seattle, WA' },
  { id: 'CUS-007', name: 'James Whitfield',email: 'james.w@company.net',         joinedAt: '2023-03-14', totalOrders: 1, totalSpent: 0,       segment: 'At-Risk', lastOrderAt: '2024-01-07', location: 'Chicago, IL' },
  { id: 'CUS-008', name: 'Aisha Patel',    email: 'aisha.patel@gmail.com',       joinedAt: '2023-10-05', totalOrders: 3, totalSpent: 2180.92, segment: 'Regular', lastOrderAt: '2023-12-28', location: 'Miami, FL' },
  { id: 'CUS-009', name: 'Lena Fischer',   email: 'lena.fischer@web.de',         joinedAt: '2023-08-30', totalOrders: 2, totalSpent: 3499.98, segment: 'Regular', lastOrderAt: '2023-12-20', location: 'Berlin, DE' },
  { id: 'CUS-010', name: 'Ryan Park',      email: 'ryan.park@startup.ai',        joinedAt: '2023-05-01', totalOrders: 0, totalSpent: 0,       segment: 'At-Risk', lastOrderAt: '2023-05-01', location: 'Los Angeles, CA' },
]

export const segmentMeta: Record<CustomerSegment, { bg: string; text: string }> = {
  VIP:      { bg: 'rgba(108,99,255,0.2)',  text: '#A78BFA' },
  Regular:  { bg: 'rgba(31,157,85,0.15)', text: '#1F9D55' },
  New:      { bg: 'rgba(59,130,246,0.15)', text: '#60A5FA' },
  'At-Risk':{ bg: 'rgba(214,69,69,0.15)', text: '#D64545' },
}
