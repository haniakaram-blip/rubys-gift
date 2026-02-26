'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { formatPrice, cn } from '@/lib/utils'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getItemCount } = useCartStore()
  const subtotal = getSubtotal()
  const itemCount = getItemCount()

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-cream z-50 shadow-xl flex flex-col animate-slide-in-left">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="heading-md flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            Your Cart
            {itemCount > 0 && (
              <span className="text-sm font-body font-normal text-muted">
                ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </span>
            )}
          </h2>
          <button 
            onClick={closeCart}
            className="p-2 hover:bg-linen transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <ShoppingBag className="w-16 h-16 text-muted mb-6" />
              <h3 className="heading-md mb-2">Your cart is empty</h3>
              <p className="body-sm text-slate-warm mb-8">
                Discover unique handcrafted treasures from local artists.
              </p>
              <button 
                onClick={closeCart}
                className="btn btn-primary"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="p-6 space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-linen border border-border flex-shrink-0 flex items-center justify-center">
                    <span className="text-2xl opacity-50">
                      {item.product.category.handle === 'jewelry' && '💎'}
                      {item.product.category.handle === 'pottery-ceramics' && '🏺'}
                      {item.product.category.handle === 'art-paintings' && '🎨'}
                      {item.product.category.handle === 'houseware' && '🕯️'}
                      {item.product.category.handle === 'knick-knacks' && '🎁'}
                    </span>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link 
                      href={`/product/${item.product.handle}`}
                      onClick={closeCart}
                      className="font-display text-base hover:text-amber transition-colors line-clamp-1"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-xs text-muted mt-1">{item.variant.title}</p>
                    <p className="text-sm text-amber mt-1">
                      {formatPrice(item.variant.price)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-linen transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-linen transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-muted hover:text-amber transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <span className="text-sm font-medium">
                      {formatPrice(item.variant.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6 space-y-6">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="body-md text-slate-warm">Subtotal</span>
              <span className="heading-md">{formatPrice(subtotal)}</span>
            </div>

            {/* Shipping Note */}
            <p className="text-xs text-muted text-center">
              Shipping and taxes calculated at checkout
            </p>

            {/* Actions */}
            <div className="space-y-3">
              <Link 
                href="/checkout"
                onClick={closeCart}
                className="btn btn-primary w-full"
              >
                Checkout <ArrowRight className="w-4 h-4" />
              </Link>
              <button 
                onClick={closeCart}
                className="btn btn-outline w-full"
              >
                Continue Shopping
              </button>
            </div>

            {/* Local Pickup Note */}
            <p className="text-xs text-center text-slate-warm">
              📍 Free local pickup available in Charlotte, NC
            </p>
          </div>
        )}
      </div>
    </>
  )
}