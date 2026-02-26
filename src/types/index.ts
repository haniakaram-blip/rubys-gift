// Product Types
export interface Product {
  id: string
  title: string
  handle: string
  description: string
  price: number
  compareAtPrice?: number
  images: ProductImage[]
  category: Category
  artist: Artist
  variants: ProductVariant[]
  tags: string[]
  featured: boolean
  inStock: boolean
  createdAt: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  width: number
  height: number
}

export interface ProductVariant {
  id: string
  title: string
  price: number
  inStock: boolean
  options: Record<string, string>
}

// Category Types
export interface Category {
  id: string
  name: string
  handle: string
  description: string
  image?: string
  productCount: number
}

// Artist Types
export interface Artist {
  id: string
  name: string
  handle: string
  bio: string
  image?: string
  categories: string[]
  productCount: number
  location: string
  website?: string
  instagram?: string
}

// Cart Types
export interface CartItem {
  id: string
  product: Product
  variant: ProductVariant
  quantity: number
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  itemCount: number
}

// Order Types
export interface Order {
  id: string
  orderNumber: string
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: OrderStatus
  customer: Customer
  shippingAddress: Address
  billingAddress: Address
  createdAt: string
}

export type OrderStatus = 
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface Customer {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
}

export interface Address {
  firstName: string
  lastName: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}