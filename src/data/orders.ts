export type OrderStatus = 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'

export interface OrderItem {
  productId: string
  name: string
  qty: number
  price: number
}

export interface Order {
  id: string
  customer: string
  email: string
  status: OrderStatus
  items: OrderItem[]
  total: number
  shippingAddress: string
  createdAt: string
  updatedAt: string
  trackingNumber?: string
  paymentMethod: string
}

export const orders: Order[] = [
  {
    id: 'ORD-9201',
    customer: 'Marcus Chen',
    email: 'marcus.chen@email.com',
    status: 'shipped',
    items: [{ productId: 'gpu-001', name: 'RTX 4090 Founders Edition', qty: 1, price: 1899.99 }],
    total: 1899.99,
    shippingAddress: '123 Oak St, San Francisco, CA 94102',
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-15T08:00:00Z',
    trackingNumber: '1Z999AA10123456784',
    paymentMethod: 'Visa ••4242',
  },
  {
    id: 'ORD-9102',
    customer: 'Sarah Kim',
    email: 'sarah.kim@techcorp.io',
    status: 'processing',
    items: [
      { productId: 'cpu-002', name: 'Ryzen 9 7950X3D', qty: 1, price: 699.99 },
      { productId: 'ram-001', name: 'Trident Z5 RGB DDR5-7200', qty: 1, price: 289.99 },
      { productId: 'storage-001', name: '990 Pro NVMe SSD 2TB', qty: 1, price: 179.99 },
    ],
    total: 1169.97,
    shippingAddress: '456 Tech Blvd, Austin, TX 78701',
    createdAt: '2024-01-09T14:00:00Z',
    updatedAt: '2024-01-14T09:00:00Z',
    paymentMethod: 'Mastercard ••8881',
  },
  {
    id: 'ORD-9055',
    customer: 'Priya Sharma',
    email: 'priya.sharma@outlook.com',
    status: 'delivered',
    items: [{ productId: 'cooling-001', name: 'Kraken Elite 360 AIO', qty: 1, price: 249.99 }],
    total: 249.99,
    shippingAddress: '789 Maple Ave, Seattle, WA 98101',
    createdAt: '2024-01-08T09:00:00Z',
    updatedAt: '2024-01-12T16:00:00Z',
    trackingNumber: '1Z999AA10123456785',
    paymentMethod: 'PayPal',
  },
  {
    id: 'ORD-8890',
    customer: 'Tyler Nguyen',
    email: 'tyler.nguyen@proton.me',
    status: 'processing',
    items: [{ productId: 'storage-001', name: '990 Pro NVMe SSD 2TB', qty: 2, price: 179.99 }],
    total: 359.98,
    shippingAddress: '321 Pine Rd, Denver, CO 80201',
    createdAt: '2024-01-11T16:00:00Z',
    updatedAt: '2024-01-13T10:00:00Z',
    paymentMethod: 'Visa ••1234',
  },
  {
    id: 'ORD-8821',
    customer: 'Marcus Chen',
    email: 'marcus.chen@email.com',
    status: 'shipped',
    items: [
      { productId: 'gpu-001', name: 'RTX 4090 Founders Edition', qty: 1, price: 1899.99 },
      { productId: 'psu-001', name: 'Seasonic PRIME TX-1000', qty: 1, price: 299.99 },
    ],
    total: 2199.98,
    shippingAddress: '123 Oak St, San Francisco, CA 94102',
    createdAt: '2024-01-10T11:00:00Z',
    updatedAt: '2024-01-13T14:00:00Z',
    trackingNumber: '1Z999AA10123456786',
    paymentMethod: 'Visa ••4242',
  },
  {
    id: 'ORD-8710',
    customer: 'Emma Rodriguez',
    email: 'emma.r@designstudio.com',
    status: 'delivered',
    items: [
      { productId: 'mobo-001', name: 'ROG Maximus Z790 Apex', qty: 1, price: 699.99 },
      { productId: 'cpu-001', name: 'Core i9-14900K', qty: 1, price: 549.99 },
      { productId: 'case-001', name: 'Lian Li O11 Dynamic EVO', qty: 1, price: 179.99 },
    ],
    total: 1429.97,
    shippingAddress: '654 Design St, Portland, OR 97201',
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-01-09T12:00:00Z',
    trackingNumber: '1Z999AA10123456787',
    paymentMethod: 'Amex ••0005',
  },
  {
    id: 'ORD-8601',
    customer: 'James Whitfield',
    email: 'james.w@company.net',
    status: 'cancelled',
    items: [{ productId: 'prebuilt-001', name: 'Static Titan X — Flagship Build', qty: 1, price: 4999.99 }],
    total: 4999.99,
    shippingAddress: '987 Corp Ave, Chicago, IL 60601',
    createdAt: '2024-01-07T13:00:00Z',
    updatedAt: '2024-01-08T10:00:00Z',
    paymentMethod: 'Wire Transfer',
  },
  {
    id: 'ORD-7743',
    customer: 'David Okonkwo',
    email: 'd.okonkwo@gmail.com',
    status: 'refunded',
    items: [{ productId: 'prebuilt-001', name: 'Static Titan X — Flagship Build', qty: 1, price: 4999.99 }],
    total: 4999.99,
    shippingAddress: '246 Elm St, New York, NY 10001',
    createdAt: '2024-01-03T09:00:00Z',
    updatedAt: '2024-01-15T07:30:00Z',
    paymentMethod: 'Visa ••9999',
  },
  {
    id: 'ORD-7201',
    customer: 'Aisha Patel',
    email: 'aisha.patel@gmail.com',
    status: 'delivered',
    items: [
      { productId: 'psu-001', name: 'Seasonic PRIME TX-1000', qty: 1, price: 299.99 },
      { productId: 'ram-001', name: 'Trident Z5 RGB DDR5-7200', qty: 1, price: 289.99 },
    ],
    total: 589.98,
    shippingAddress: '135 Birch Lane, Miami, FL 33101',
    createdAt: '2023-12-28T10:00:00Z',
    updatedAt: '2024-01-02T14:00:00Z',
    trackingNumber: '1Z999AA10123456788',
    paymentMethod: 'Mastercard ••3344',
  },
  {
    id: 'ORD-6980',
    customer: 'Lena Fischer',
    email: 'lena.fischer@web.de',
    status: 'delivered',
    items: [{ productId: 'prebuilt-002', name: 'Static Phantom — Creator Build', qty: 1, price: 2999.99 }],
    total: 2999.99,
    shippingAddress: '77 Hauptstrasse, Berlin, DE 10115',
    createdAt: '2023-12-20T12:00:00Z',
    updatedAt: '2023-12-27T16:00:00Z',
    trackingNumber: '1Z999AA10123456789',
    paymentMethod: 'Visa ••7766',
  },
]

export const orderStatusMeta: Record<OrderStatus, { bg: string; text: string; label: string }> = {
  processing: { bg: 'rgba(245,158,11,0.15)',  text: '#F59E0B', label: 'Processing' },
  confirmed:  { bg: 'rgba(108,99,255,0.15)',  text: '#6C63FF', label: 'Confirmed' },
  shipped:    { bg: 'rgba(59,130,246,0.15)',   text: '#60A5FA', label: 'Shipped' },
  delivered:  { bg: 'rgba(31,157,85,0.15)',    text: '#1F9D55', label: 'Delivered' },
  cancelled:  { bg: 'rgba(255,255,255,0.06)', text: '#8888AA', label: 'Cancelled' },
  refunded:   { bg: 'rgba(214,69,69,0.15)',    text: '#D64545', label: 'Refunded' },
}
