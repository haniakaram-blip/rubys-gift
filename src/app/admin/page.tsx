'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  Package, 
  ShoppingCart, 
  Users, 
  Palette, 
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

interface DashboardStats {
  totalProducts: number
  totalOrders: number
  totalCustomers: number
  totalArtists: number
  revenue: number
  pendingOrders: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 8,
    totalOrders: 24,
    totalCustomers: 18,
    totalArtists: 8,
    revenue: 4250,
    pendingOrders: 5,
  })

  const recentOrders = [
    { id: 'RG-12345678', customer: 'Sarah Johnson', total: 125.00, status: 'pending', date: '2024-02-26' },
    { id: 'RG-12345679', customer: 'Mike Chen', total: 89.50, status: 'processing', date: '2024-02-25' },
    { id: 'RG-12345680', customer: 'Emma Davis', total: 245.00, status: 'shipped', date: '2024-02-25' },
    { id: 'RG-12345681', customer: 'James Wilson', total: 67.00, status: 'delivered', date: '2024-02-24' },
  ]

  const topProducts = [
    { name: 'Beaded Earrings', sales: 12, revenue: 384 },
    { name: 'Crystal Bracelet', sales: 8, revenue: 360 },
    { name: 'Ceramic Mug', sales: 15, revenue: 420 },
    { name: 'Raku Vase', sales: 3, revenue: 375 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber/10 text-amber'
      case 'processing': return 'bg-blue-100 text-blue-700'
      case 'shipped': return 'bg-purple-100 text-purple-700'
      case 'delivered': return 'bg-sage/10 text-sage'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="display-md mb-2">Dashboard</h1>
        <p className="text-slate-warm">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-amber" />
            </div>
            <span className="flex items-center text-sage text-sm">
              <ArrowUpRight className="w-4 h-4" />
              +12%
            </span>
          </div>
          <p className="text-2xl font-display mb-1">${stats.revenue.toLocaleString()}</p>
          <p className="text-sm text-muted">Total Revenue</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-blue-600" />
            </div>
            <span className="flex items-center text-sage text-sm">
              <ArrowUpRight className="w-4 h-4" />
              +8%
            </span>
          </div>
          <p className="text-2xl font-display mb-1">{stats.totalOrders}</p>
          <p className="text-sm text-muted">Total Orders</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-2xl font-display mb-1">{stats.totalProducts}</p>
          <p className="text-sm text-muted">Products</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-sage/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-sage" />
            </div>
          </div>
          <p className="text-2xl font-display mb-1">{stats.totalCustomers}</p>
          <p className="text-sm text-muted">Customers</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-border">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="heading-md">Recent Orders</h2>
              <Link href="/admin/orders" className="text-sm text-amber hover:underline">
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 text-sm font-medium text-muted">Order</th>
                    <th className="text-left p-4 text-sm font-medium text-muted">Customer</th>
                    <th className="text-left p-4 text-sm font-medium text-muted">Status</th>
                    <th className="text-right p-4 text-sm font-medium text-muted">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-cream/50">
                      <td className="p-4">
                        <Link href={`/admin/orders/${order.id}`} className="font-medium hover:text-amber">
                          {order.id}
                        </Link>
                      </td>
                      <td className="p-4 text-slate-warm">{order.customer}</td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-right font-medium">${order.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="heading-md mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/admin/products/new" className="btn btn-primary w-full">
                Add New Product
              </Link>
              <Link href="/admin/artists/new" className="btn btn-outline w-full">
                Add New Artist
              </Link>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-lg border border-border p-6">
            <h2 className="heading-md mb-4">Top Products</h2>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center gap-4">
                  <span className="w-6 h-6 rounded-full bg-linen flex items-center justify-center text-sm text-muted">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{product.name}</p>
                    <p className="text-sm text-muted">{product.sales} sales</p>
                  </div>
                  <span className="text-sm font-medium">${product.revenue}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Orders Alert */}
          {stats.pendingOrders > 0 && (
            <div className="bg-amber/10 border border-amber/20 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <ShoppingCart className="w-5 h-5 text-amber" />
                <span className="font-medium text-amber">{stats.pendingOrders} Pending Orders</span>
              </div>
              <p className="text-sm text-amber/80 mb-4">
                You have orders waiting to be processed.
              </p>
              <Link href="/admin/orders?status=pending" className="text-sm font-medium text-amber hover:underline">
                View Pending Orders →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}