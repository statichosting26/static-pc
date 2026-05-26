import { useState } from 'react'
import { ShoppingCart, Star, Eye } from 'lucide-react'
import { type Product } from '../data/products'
import Tag from './Tag'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { useCart } from '../context/CartContext'

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        boxShadow: hovered ? 'var(--shadow-medium)' : 'none',
        position: 'relative',
      }}
    >
      {/* Top accent trace on hover */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'var(--accent)',
        transform: `scaleX(${hovered ? 1 : 0})`,
        transformOrigin: 'left',
        transition: 'transform 0.3s ease',
        zIndex: 1,
      }} aria-hidden="true" />

      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '200px', background: 'var(--surface-elevated)' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.4s ease',
          }}
        />
        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {product.new && <Badge variant="success">NEW</Badge>}
          {product.featured && <Badge variant="accent">FEATURED</Badge>}
          {discount && <Badge variant="warning">-{discount}%</Badge>}
        </div>
        {/* Quick view */}
        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(13,13,20,0.85)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text)',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.2s ease',
            }}
          >
            <Eye size={16} />
          </button>
        )}
        {/* Stock warning */}
        {product.stock <= 5 && (
          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            background: 'rgba(214,69,69,0.9)',
            color: '#fff',
            borderRadius: 'var(--radius-sm)',
            padding: '3px 8px',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
          }}>
            Only {product.stock} left
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <Tag label={product.category} category={product.category} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)' }}>
            {product.partNumber}
          </span>
        </div>

        <div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '2px' }}>{product.brand}</p>
          <h3 style={{ fontSize: '15px', fontWeight: 600, lineHeight: 1.3, color: 'var(--text)' }}>{product.name}</h3>
        </div>

        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ display: 'flex', gap: '2px' }}>
            {[1,2,3,4,5].map(i => (
              <Star key={i} size={12} fill={i <= Math.round(product.rating) ? 'var(--warning)' : 'none'} color={i <= Math.round(product.rating) ? 'var(--warning)' : 'var(--border)'} />
            ))}
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 'auto' }}>
          <span style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text)' }}>
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)', textDecoration: 'line-through', fontFamily: 'var(--font-mono)' }}>
              ${product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>

        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={handleAdd}
          disabled={product.stock === 0}
          style={{ marginTop: '4px' }}
        >
          <ShoppingCart size={14} />
          {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added to Cart' : 'Add to Cart'}
        </Button>
      </div>
    </article>
  )
}
