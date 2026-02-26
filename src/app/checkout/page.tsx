'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Lock, CreditCard, Truck, MapPin, CheckCircle } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCartStore()
  const subtotal = getSubtotal()
  const shipping = subtotal >= 75 ? 0 : 8.99
  const tax = subtotal * 0.0725 // NC sales tax
  const total = subtotal + shipping + tax

  const [step, setStep] = useState<'information' | 'shipping' | 'payment'>('information')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address1: '',
    address2: '',
    city: '',
    state: 'NC',
    zipCode: '',
    phone: '',
    shippingMethod: 'standard',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    billingSame: true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (step === 'information') {
      setStep('shipping')
    } else if (step === 'shipping') {
      setStep('payment')
    } else {
      setIsProcessing(true)
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsProcessing(false)
      setIsComplete(true)
      clearCart()
    }
  }

  if (items.length === 0 && !isComplete) {
    return (
      <div className="section">
        <div className="container container-narrow text-center">
          <h1 className="display-md mb-6">Your cart is empty</h1>
          <p className="body-md text-slate-warm mb-8">
            Add some beautiful handcrafted items to your cart before checking out.
          </p>
          <Link href="/category/all" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  if (isComplete) {
    return (
      <div className="section">
        <div className="container container-narrow text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-sage/20 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-sage" />
          </div>
          <h1 className="display-md mb-4">Thank You for Your Order!</h1>
          <p className="body-md text-slate-warm mb-8 max-w-md mx-auto">
            Your order has been placed successfully. We'll send you an email confirmation with your order details and tracking information.
          </p>
          <div className="bg-linen p-6 mb-8 max-w-sm mx-auto">
            <p className="text-sm text-muted mb-2">Order Number</p>
            <p className="heading-md">RG-{Date.now().toString().slice(-8)}</p>
          </div>
          <Link href="/category/all" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section">
      <div className="container">
        {/* Back Link */}
        <Link href="/category/all" className="inline-flex items-center gap-2 text-sm text-muted hover:text-amber transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Checkout Form */}
          <div>
            <h1 className="display-md mb-8">Checkout</h1>

            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-8">
              {['information', 'shipping', 'payment'].map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    step === s ? 'bg-espresso text-cream' : 
                    ['information', 'shipping', 'payment'].indexOf(step) > i 
                      ? 'bg-sage text-cream' 
                      : 'bg-linen text-muted'
                  }`}>
                    {i + 1}
                  </div>
                  <span className={`text-sm capitalize hidden sm:inline ${
                    step === s ? 'text-foreground' : 'text-muted'
                  }`}>
                    {s}
                  </span>
                  {i < 2 && <div className="w-8 h-px bg-border" />}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Information */}
              {step === 'information' && (
                <div className="space-y-6">
                  <h2 className="heading-md">Contact Information</h2>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      className="input"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <h2 className="heading-md">Shipping Address</h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label" htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        className="input"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        className="input"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="address1">Address *</label>
                    <input
                      type="text"
                      id="address1"
                      className="input"
                      required
                      value={formData.address1}
                      onChange={(e) => setFormData({ ...formData, address1: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="address2">Apartment, suite, etc. (optional)</label>
                    <input
                      type="text"
                      id="address2"
                      className="input"
                      value={formData.address2}
                      onChange={(e) => setFormData({ ...formData, address2: e.target.value })}
                    />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="form-group">
                      <label className="form-label" htmlFor="city">City *</label>
                      <input
                        type="text"
                        id="city"
                        className="input"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="state">State *</label>
                      <select
                        id="state"
                        className="input"
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      >
                        <option value="NC">North Carolina</option>
                        <option value="SC">South Carolina</option>
                        <option value="VA">Virginia</option>
                        <option value="GA">Georgia</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="zipCode">ZIP Code *</label>
                      <input
                        type="text"
                        id="zipCode"
                        className="input"
                        required
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone (optional)</label>
                    <input
                      type="tel"
                      id="phone"
                      className="input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* Shipping Method */}
              {step === 'shipping' && (
                <div className="space-y-6">
                  <h2 className="heading-md">Shipping Method</h2>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 border border-border cursor-pointer hover:border-amber transition-colors">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="shippingMethod"
                          value="pickup"
                          checked={formData.shippingMethod === 'pickup'}
                          onChange={() => setFormData({ ...formData, shippingMethod: 'pickup' })}
                          className="w-4 h-4 accent-amber"
                        />
                        <div>
                          <p className="font-medium flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Local Pickup
                          </p>
                          <p className="text-sm text-muted">Pick up at our Charlotte location</p>
                        </div>
                      </div>
                      <span className="text-sage font-medium">FREE</span>
                    </label>

                    <label className="flex items-center justify-between p-4 border border-border cursor-pointer hover:border-amber transition-colors">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="shippingMethod"
                          value="standard"
                          checked={formData.shippingMethod === 'standard'}
                          onChange={() => setFormData({ ...formData, shippingMethod: 'standard' })}
                          className="w-4 h-4 accent-amber"
                        />
                        <div>
                          <p className="font-medium flex items-center gap-2">
                            <Truck className="w-4 h-4" />
                            Standard Shipping
                          </p>
                          <p className="text-sm text-muted">5-7 business days</p>
                        </div>
                      </div>
                      <span className="font-medium">
                        {subtotal >= 75 ? 'FREE' : formatPrice(8.99)}
                      </span>
                    </label>
                  </div>

                  {subtotal < 75 && formData.shippingMethod === 'standard' && (
                    <p className="text-sm text-amber">
                      Add {formatPrice(75 - subtotal)} more to qualify for free shipping!
                    </p>
                  )}
                </div>
              )}

              {/* Payment */}
              {step === 'payment' && (
                <div className="space-y-6">
                  <h2 className="heading-md flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Payment
                  </h2>

                  <div className="p-4 bg-linen border border-border">
                    <p className="text-sm text-slate-warm">
                      This is a demo checkout. In production, this would integrate with Stripe for secure payment processing.
                    </p>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="cardNumber">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        id="cardNumber"
                        className="input pl-12"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label" htmlFor="cardExpiry">Expiry Date</label>
                      <input
                        type="text"
                        id="cardExpiry"
                        className="input"
                        placeholder="MM/YY"
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="cardCvc">CVC</label>
                      <input
                        type="text"
                        id="cardCvc"
                        className="input"
                        placeholder="123"
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-4">
                {step !== 'information' && (
                  <button
                    type="button"
                    onClick={() => setStep(step === 'payment' ? 'shipping' : 'information')}
                    className="btn btn-outline"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="btn btn-primary flex-1"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processing...' : 
                   step === 'payment' ? 'Place Order' : 
                   'Continue'}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8">
            <div className="bg-linen p-6 lg:p-8 sticky top-24">
              <h2 className="heading-md mb-6">Order Summary</h2>

              {/* Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-cream-dark border border-border flex-shrink-0 flex items-center justify-center">
                      <span className="text-xl opacity-50">
                        {item.product.category.handle === 'jewelry' && '💎'}
                        {item.product.category.handle === 'pottery-ceramics' && '🏺'}
                        {item.product.category.handle === 'art-paintings' && '🎨'}
                        {item.product.category.handle === 'houseware' && '🕯️'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                      <p className="text-xs text-muted">{item.variant.title} × {item.quantity}</p>
                    </div>
                    <span className="text-sm">
                      {formatPrice(item.variant.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-border pt-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-warm">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-warm">Shipping</span>
                  <span>
                    {formData.shippingMethod === 'pickup' || subtotal >= 75 
                      ? 'Free' 
                      : formatPrice(8.99)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-warm">Tax</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between heading-md pt-3 border-t border-border">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-slate-warm mb-2">
                  <Lock className="w-4 h-4" />
                  Secure checkout powered by Stripe
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-warm">
                  <Truck className="w-4 h-4" />
                  Free shipping on orders over $75
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}