'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Search, Edit, Trash2, MoreVertical, Eye } from 'lucide-react'
import { products as mockProducts, categories } from '@/lib/data'
import { formatPrice } from '@/lib/utils'

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [products] = useState(mockProducts)

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category.handle === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="display-md mb-2">Products</h1>
          <p className="text-slate-warm">Manage your product catalog</p>
        </div>
        <Link href="/admin/products/new" className="btn btn-primary">
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-border p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Search products..."
              className="input pl-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className="input w-full sm:w-48"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.handle} value={cat.handle}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-linen/50">
                <th className="text-left p-4 text-sm font-medium text-muted">Product</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Category</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Artist</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Price</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Status</th>
                <th className="text-right p-4 text-sm font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-cream/50">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-linen rounded flex items-center justify-center">
                        <span className="text-lg">
                          {product.category.handle === 'jewelry' && '💎'}
                          {product.category.handle === 'pottery-ceramics' && '🏺'}
                          {product.category.handle === 'art-paintings' && '🎨'}
                          {product.category.handle === 'houseware' && '🕯️'}
                          {product.category.handle === 'knick-knacks' && '🎁'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{product.title}</p>
                        <p className="text-sm text-muted">{product.variants.length} variants</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-warm">{product.category.name}</td>
                  <td className="p-4 text-slate-warm">{product.artist.name}</td>
                  <td className="p-4 font-medium">{formatPrice(product.price)}</td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      product.inStock 
                        ? 'bg-sage/10 text-sage' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/product/${product.handle}`}
                        className="p-2 hover:bg-linen rounded transition-colors"
                        target="_blank"
                      >
                        <Eye className="w-4 h-4 text-muted" />
                      </Link>
                      <Link 
                        href={`/admin/products/${product.id}`}
                        className="p-2 hover:bg-linen rounded transition-colors"
                      >
                        <Edit className="w-4 h-4 text-muted" />
                      </Link>
                      <button className="p-2 hover:bg-red-50 rounded transition-colors">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted mb-4">No products found</p>
            <Link href="/admin/products/new" className="btn btn-primary">
              Add Your First Product
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}