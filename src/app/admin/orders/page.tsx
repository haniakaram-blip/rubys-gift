'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Eye, Truck, Package, CheckCircle, XCircle, Clock } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface Order {
  id: string
  orderNumber: string
  customer: {
    name: string
    email: string
  }
  items: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingMethod: 'pickup' | 'standard'
  createdAt: string
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'RG-12345678',
    customer: { name: 'Sarah Johnson', email: 'sarah@email.com' },
    items: 3,
    total: 125.00,
    status: 'pending',
    shippingMethod: 'standard',
    createdAt: '2024-02-26T14:30:00',
  },
  {
    id: '2',
    orderNumber: 'RG-12345679',
    customer: { name: 'Mike Chen', email: 'mike@email.com' },
    items: 2,
    total: 89.50,
    status: 'processing',
    shippingMethod: 'pickup',
    createdAt: '2024-02-25T10:15:00',
  },
  {
    id: '3',
    orderNumber: 'RG-12345680',
    customer: { name: 'Emma Davis', email: 'emma@email.com' },
    items: 5,
    total: 245.00,
    status: 'shipped',
    shippingMethod: 'standard',
    createdAt: '2024-02-25T09:00:00',
  },
  {
    id: '4',
    orderNumber: 'RG-12345681',
    customer: { name: 'James Wilson', email: 'james@email.com' },
    items: 1,
    total: 67.00,
    status: 'delivered',
    shippingMethod: 'standard',
    createdAt: '2024-02-24T16:45:00',
  },
  {
    id: '5',
    orderNumber: 'RG-12345682',
    customer: { name: 'Lisa Brown', email: 'lisa@email.com' },
    items: 4,
    total: 156.00,
    status: 'pending',
    shippingMethod: 'pickup',
    createdAt: '2024-02-24T11:20:00',
  },
]

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [orders] = useState(mockOrders)

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />
      case 'processing': return <Package className="w-4 h-4" />
      case 'shipped': return <Truck className="w-4 h-4" />
      case 'delivered': return <CheckCircle className="w-4 h-4" />
      case 'cancelled': return <XCircle className="w-4 h-4" />
      default: return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber/10 text-amber'
      case 'processing': return 'bg-blue-100 text-blue-700'
      case 'shipped': return 'bg-purple-100 text-purple-700'
      case 'delivered': return 'bg-sage/10 text-sage'
      case 'cancelled': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="display-md mb-2">Orders</h1>
        <p className="text-slate-warm">Manage and track customer orders</p>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(statusCounts).map(([status, count]) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedStatus === status
                ? 'bg-espresso text-cream'
                : 'bg-white border border-border text-slate-warm hover:border-amber'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            <span className={`ml-2 ${selectedStatus === status ? 'text-cream/60' : 'text-muted'}`}>
              ({count})
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg border border-border p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search by order number, customer name, or email..."
            className="input pl-12"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-linen/50">
                <th className="text-left p-4 text-sm font-medium text-muted">Order</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Customer</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Items</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Total</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Shipping</th>
                <th className="text-left p-4 text-sm font-medium text-muted">Date</th>
                <th className="text-right p-4 text-sm font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-border last:border-0 hover:bg-cream/50">
                  <td className="p-4">
                    <Link href={`/admin/orders/${order.id}`} className="font-medium hover:text-amber">
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="p-4">
                    <p className="font-medium">{order.customer.name}</p>
                    <p className="text-sm text-muted">{order.customer.email}</p>
                  </td>
                  <td className="p-4 text-slate-warm">{order.items} items</td>
                  <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-sm ${order.shippingMethod === 'pickup' ? 'text-sage' : 'text-slate-warm'}`}>
                      {order.shippingMethod === 'pickup' ? '📍 Local Pickup' : '📦 Standard'}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-warm">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/admin/orders/${order.id}`}
                        className="p-2 hover:bg-linen rounded transition-colors"
                      >
                        <Eye className="w-4 h-4 text-muted" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted">No orders found</p>
          </div>
        )}
      </div>
    </div>
  )
}