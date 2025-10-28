import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle, Package, Truck, Home } from 'lucide-react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const OrderSuccess = () => {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [id])

  const fetchOrder = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
      setOrder(response.data.order)
    } catch (error) {
      console.error('Error fetching order:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Not Found</h1>
              <p className="text-gray-600 mb-8">The order you're looking for doesn't exist</p>
              <Link to="/products" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="space-y-6">
          <div>
            <CheckCircle className="w-24 h-24 text-green-500 mx-auto" />
            <h1 className="mt-6 text-3xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>
            <p className="mt-2 text-gray-600">
              Thank you for your order. We'll send you shipping updates at your email address.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 space-y-4">
            <div className="flex items-center space-x-3 text-left">
              <Package className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-sm text-gray-600">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <Truck className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">Estimated Delivery</p>
                <p className="text-sm text-gray-600">
                  {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric'
                  })} - {new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-left">
              <Package className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium">Order Total</p>
                <p className="text-sm text-gray-600">${order.totalPrice?.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Link to={`/orders/${order._id}`} className="btn btn-primary w-full">
              View Order Details
            </Link>
            <Link to="/products" className="btn btn-outline w-full inline-flex items-center justify-center">
              <Home className="w-5 h-5 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccess
