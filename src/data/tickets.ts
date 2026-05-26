export type TicketStatus = 'open' | 'pending' | 'resolved' | 'closed'
export type TicketPriority = 'critical' | 'high' | 'medium' | 'low'
export type TicketCategory = 'order' | 'shipping' | 'product' | 'billing' | 'general'

export interface TicketMessage {
  id: string
  author: string
  authorType: 'customer' | 'agent'
  content: string
  timestamp: string
}

export interface Ticket {
  id: string
  subject: string
  customer: string
  email: string
  status: TicketStatus
  priority: TicketPriority
  category: TicketCategory
  messages: TicketMessage[]
  createdAt: string
  updatedAt: string
  assignedTo: string | null
  orderId?: string
  tags: string[]
}

export const tickets: Ticket[] = [
  {
    id: 'TKT-0001',
    subject: 'RTX 4090 arrived with damaged packaging',
    customer: 'Marcus Chen',
    email: 'marcus.chen@email.com',
    status: 'open',
    priority: 'critical',
    category: 'shipping',
    orderId: 'ORD-8821',
    tags: ['damaged', 'gpu', 'urgent'],
    createdAt: '2024-01-15T09:23:00Z',
    updatedAt: '2024-01-15T11:45:00Z',
    assignedTo: 'Alex Rivera',
    messages: [
      { id: 'm1', author: 'Marcus Chen', authorType: 'customer', content: 'My RTX 4090 arrived today and the box is completely crushed on one corner. The GPU itself looks okay but I\'m worried about internal damage. Order #ORD-8821. I need a replacement or refund ASAP.', timestamp: '2024-01-15T09:23:00Z' },
      { id: 'm2', author: 'Alex Rivera', authorType: 'agent', content: 'Hi Marcus, I\'m so sorry to hear about the damaged packaging. I\'ve escalated this to our shipping team and we\'re opening a claim with the carrier immediately. Could you please send photos of the damaged packaging and the GPU itself?', timestamp: '2024-01-15T10:15:00Z' },
      { id: 'm3', author: 'Marcus Chen', authorType: 'customer', content: 'I\'ve sent the photos to this email. The corner of the GPU shroud does look slightly bent. I\'m very concerned about this.', timestamp: '2024-01-15T11:45:00Z' },
    ],
  },
  {
    id: 'TKT-0002',
    subject: 'Order ORD-9102 stuck in processing for 5 days',
    customer: 'Sarah Kim',
    email: 'sarah.kim@techcorp.io',
    status: 'pending',
    priority: 'high',
    category: 'order',
    orderId: 'ORD-9102',
    tags: ['delay', 'processing'],
    createdAt: '2024-01-14T14:10:00Z',
    updatedAt: '2024-01-15T08:30:00Z',
    assignedTo: 'Jordan Lee',
    messages: [
      { id: 'm1', author: 'Sarah Kim', authorType: 'customer', content: 'My order has been in "processing" status for 5 days now. I ordered a Ryzen 9 7950X3D and two other components. When will this ship?', timestamp: '2024-01-14T14:10:00Z' },
      { id: 'm2', author: 'Jordan Lee', authorType: 'agent', content: 'Hi Sarah, I apologize for the delay. One of the components (the Trident Z5 RAM kit) is on a brief backorder. Expected restock is in 2 business days. Would you like us to ship the available items now and the RAM separately at no extra shipping cost?', timestamp: '2024-01-14T16:30:00Z' },
      { id: 'm3', author: 'Sarah Kim', authorType: 'customer', content: 'Yes please, ship what\'s available now. I need the CPU urgently.', timestamp: '2024-01-15T08:30:00Z' },
    ],
  },
  {
    id: 'TKT-0003',
    subject: 'Billing charge discrepancy — charged twice',
    customer: 'David Okonkwo',
    email: 'd.okonkwo@gmail.com',
    status: 'open',
    priority: 'critical',
    category: 'billing',
    orderId: 'ORD-7743',
    tags: ['billing', 'duplicate-charge', 'refund'],
    createdAt: '2024-01-15T07:00:00Z',
    updatedAt: '2024-01-15T07:00:00Z',
    assignedTo: null,
    messages: [
      { id: 'm1', author: 'David Okonkwo', authorType: 'customer', content: 'I was charged $4,999.99 TWICE for my Titan X build order. I can see two identical charges on my bank statement from yesterday. This is a serious issue and I need the duplicate charge refunded immediately. Please escalate this.', timestamp: '2024-01-15T07:00:00Z' },
    ],
  },
  {
    id: 'TKT-0004',
    subject: 'Question about compatibility for my build',
    customer: 'Emma Rodriguez',
    email: 'emma.r@designstudio.com',
    status: 'open',
    priority: 'medium',
    category: 'product',
    tags: ['compatibility', 'pre-sale'],
    createdAt: '2024-01-13T11:00:00Z',
    updatedAt: '2024-01-14T09:20:00Z',
    assignedTo: 'Alex Rivera',
    messages: [
      { id: 'm1', author: 'Emma Rodriguez', authorType: 'customer', content: 'Hi, I\'m planning to build a system with the ROG Maximus Z790 Apex and the Core i9-14900K. Will the Kraken Elite 360 AIO fit in the Lian Li O11 Dynamic EVO case?', timestamp: '2024-01-13T11:00:00Z' },
      { id: 'm2', author: 'Alex Rivera', authorType: 'agent', content: 'Great build choice, Emma! Yes, the Kraken Elite 360 fits perfectly in the O11 Dynamic EVO. The case supports 360mm radiators on the top, side, and front.', timestamp: '2024-01-13T13:45:00Z' },
      { id: 'm3', author: 'Emma Rodriguez', authorType: 'customer', content: 'That\'s perfect, thank you! One more question — does the 14900K come with thermal paste or do I need to buy it separately?', timestamp: '2024-01-14T09:20:00Z' },
    ],
  },
  {
    id: 'TKT-0005',
    subject: 'Return request — wrong item received',
    customer: 'Tyler Nguyen',
    email: 'tyler.nguyen@proton.me',
    status: 'pending',
    priority: 'high',
    category: 'order',
    orderId: 'ORD-8890',
    tags: ['wrong-item', 'return', 'exchange'],
    createdAt: '2024-01-12T16:00:00Z',
    updatedAt: '2024-01-13T10:00:00Z',
    assignedTo: 'Jordan Lee',
    messages: [
      { id: 'm1', author: 'Tyler Nguyen', authorType: 'customer', content: 'I ordered the Samsung 990 Pro 2TB but received a 1TB model instead. Please arrange a return and send the correct item.', timestamp: '2024-01-12T16:00:00Z' },
      { id: 'm2', author: 'Jordan Lee', authorType: 'agent', content: 'Tyler, I sincerely apologize for this fulfillment error. I\'ve created a prepaid return label and emailed it to you. As compensation, I\'ve also applied a $30 store credit to your account.', timestamp: '2024-01-13T10:00:00Z' },
    ],
  },
  {
    id: 'TKT-0006',
    subject: 'Tracking number not updating for 3 days',
    customer: 'Priya Sharma',
    email: 'priya.sharma@outlook.com',
    status: 'resolved',
    priority: 'low',
    category: 'shipping',
    orderId: 'ORD-9055',
    tags: ['tracking', 'shipping'],
    createdAt: '2024-01-10T12:00:00Z',
    updatedAt: '2024-01-12T14:00:00Z',
    assignedTo: 'Alex Rivera',
    messages: [
      { id: 'm1', author: 'Priya Sharma', authorType: 'customer', content: 'My tracking number hasn\'t updated in 3 days. It still says "label created". Is my order lost?', timestamp: '2024-01-10T12:00:00Z' },
      { id: 'm2', author: 'Alex Rivera', authorType: 'agent', content: 'Hi Priya, this is a known delay with the carrier\'s scanning system. Your package is in transit — the tracking should update within 24 hours.', timestamp: '2024-01-10T14:30:00Z' },
      { id: 'm3', author: 'Priya Sharma', authorType: 'customer', content: 'The tracking updated and my package arrived today. Thank you!', timestamp: '2024-01-12T14:00:00Z' },
    ],
  },
  {
    id: 'TKT-0007',
    subject: 'Discount code not applying at checkout',
    customer: 'James Whitfield',
    email: 'james.w@company.net',
    status: 'closed',
    priority: 'low',
    category: 'billing',
    tags: ['discount', 'checkout'],
    createdAt: '2024-01-09T10:00:00Z',
    updatedAt: '2024-01-09T15:00:00Z',
    assignedTo: 'Jordan Lee',
    messages: [
      { id: 'm1', author: 'James Whitfield', authorType: 'customer', content: 'The code STATIC15 isn\'t working at checkout. It says invalid.', timestamp: '2024-01-09T10:00:00Z' },
      { id: 'm2', author: 'Jordan Lee', authorType: 'agent', content: 'Hi James, that code expired on Jan 8th. I\'ve sent you a new code STATIC20 which gives you 20% off your next order. Valid for 30 days!', timestamp: '2024-01-09T15:00:00Z' },
    ],
  },
  {
    id: 'TKT-0008',
    subject: 'PSU fan making loud noise after 2 weeks',
    customer: 'Aisha Patel',
    email: 'aisha.patel@gmail.com',
    status: 'open',
    priority: 'high',
    category: 'product',
    orderId: 'ORD-7201',
    tags: ['defective', 'psu', 'warranty'],
    createdAt: '2024-01-15T13:00:00Z',
    updatedAt: '2024-01-15T13:00:00Z',
    assignedTo: null,
    messages: [
      { id: 'm1', author: 'Aisha Patel', authorType: 'customer', content: 'My Seasonic PRIME TX-1000 started making a loud grinding noise from the fan after only 2 weeks of use. This is clearly a defect. I need a warranty replacement.', timestamp: '2024-01-15T13:00:00Z' },
    ],
  },
]

export const agents = ['Alex Rivera', 'Jordan Lee', 'Sam Torres', 'Casey Morgan']

export const priorityMeta: Record<TicketPriority, { border: string; bg: string; text: string; label: string }> = {
  critical: { border: '#D64545', bg: 'rgba(214,69,69,0.12)', text: '#D64545', label: 'Critical' },
  high:     { border: '#F59E0B', bg: 'rgba(245,158,11,0.12)', text: '#F59E0B', label: 'High' },
  medium:   { border: '#6C63FF', bg: 'rgba(108,99,255,0.12)', text: '#6C63FF', label: 'Medium' },
  low:      { border: '#2A2A3D', bg: 'rgba(255,255,255,0.04)', text: '#8888AA', label: 'Low' },
}

export const statusMeta: Record<TicketStatus, { bg: string; text: string; label: string }> = {
  open:     { bg: 'rgba(108,99,255,0.15)', text: '#6C63FF', label: 'Open' },
  pending:  { bg: 'rgba(245,158,11,0.15)', text: '#F59E0B', label: 'Pending' },
  resolved: { bg: 'rgba(31,157,85,0.15)',  text: '#1F9D55', label: 'Resolved' },
  closed:   { bg: 'rgba(255,255,255,0.06)', text: '#8888AA', label: 'Closed' },
}
