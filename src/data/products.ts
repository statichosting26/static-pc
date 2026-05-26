export type ProductCategory = 'GPU' | 'CPU' | 'Motherboard' | 'RAM' | 'Storage' | 'Cooling' | 'PSU' | 'Case' | 'Pre-built'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  stock: number
  reorderThreshold: number
  sku: string
  featured: boolean
  description: string
  image: string
}

export const products: Product[] = [
  { id: 'gpu-001',      name: 'RTX 4090 Founders Edition',        category: 'GPU',          price: 1899.99, stock: 8,   reorderThreshold: 5,  sku: 'NV-4090-FE',    featured: true,  description: 'NVIDIA flagship consumer GPU, 24GB GDDR6X', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'gpu-002',      name: 'RX 7900 XTX Reference',            category: 'GPU',          price: 999.99,  stock: 12,  reorderThreshold: 5,  sku: 'AMD-7900XTX',   featured: false, description: 'AMD flagship GPU, 24GB GDDR6', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'cpu-001',      name: 'Core i9-14900K',                   category: 'CPU',          price: 549.99,  stock: 15,  reorderThreshold: 8,  sku: 'INT-14900K',    featured: true,  description: 'Intel 14th Gen flagship, 24 cores', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'cpu-002',      name: 'Ryzen 9 7950X3D',                  category: 'CPU',          price: 699.99,  stock: 3,   reorderThreshold: 5,  sku: 'AMD-7950X3D',   featured: true,  description: 'AMD top-tier 3D V-Cache CPU, 16 cores', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'mobo-001',     name: 'ROG Maximus Z790 Apex',            category: 'Motherboard',  price: 699.99,  stock: 6,   reorderThreshold: 3,  sku: 'ASUS-Z790-APX', featured: false, description: 'ASUS ROG flagship Z790 board for LGA1700', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'ram-001',      name: 'Trident Z5 RGB DDR5-7200',         category: 'RAM',          price: 289.99,  stock: 2,   reorderThreshold: 10, sku: 'GS-TZ5-7200',   featured: false, description: 'G.Skill 32GB DDR5-7200 CL34 kit', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'storage-001',  name: '990 Pro NVMe SSD 2TB',             category: 'Storage',      price: 179.99,  stock: 22,  reorderThreshold: 10, sku: 'SAM-990P-2T',   featured: false, description: 'Samsung 990 Pro PCIe 4.0 NVMe SSD', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'cooling-001',  name: 'Kraken Elite 360 AIO',             category: 'Cooling',      price: 249.99,  stock: 9,   reorderThreshold: 5,  sku: 'NZXT-KE360',    featured: false, description: 'NZXT 360mm AIO with LCD display', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'psu-001',      name: 'Seasonic PRIME TX-1000',           category: 'PSU',          price: 299.99,  stock: 7,   reorderThreshold: 5,  sku: 'SEA-TX1000',    featured: false, description: 'Seasonic 1000W 80+ Titanium fully modular', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'case-001',     name: 'Lian Li O11 Dynamic EVO',          category: 'Case',         price: 179.99,  stock: 11,  reorderThreshold: 5,  sku: 'LL-O11EVO',     featured: false, description: 'Lian Li dual-chamber mid-tower case', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'prebuilt-001', name: 'Static Titan X — Flagship Build',  category: 'Pre-built',   price: 4999.99, stock: 2,   reorderThreshold: 1,  sku: 'SPC-TITAN-X',   featured: true,  description: 'Our most powerful pre-built: i9-14900K + RTX 4090', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'prebuilt-002', name: 'Static Phantom — Creator Build',   category: 'Pre-built',   price: 2999.99, stock: 4,   reorderThreshold: 2,  sku: 'SPC-PHANTOM',   featured: true,  description: 'Creator-focused build: Ryzen 9 7950X3D + RX 7900 XTX', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=400' },
]
