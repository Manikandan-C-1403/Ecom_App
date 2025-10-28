import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CreditCard, Truck, Shield, Loader } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'sonner'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  })
  const [billingAddress, setBillingAddress] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  })
  const [sameAsShipping, setSameAsShipping] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const { items, getCartSummary, clearCart } = useCart()
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const summary = getCartSummary()

  // Pre-fill form with user data
  useEffect(() => {
    if (user) {
      setShippingAddress(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      }))
    }
  }, [user])

  // Redirect if not logged in or cart is empty
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      toast.error('Please login to checkout')
      return
    }
    if (items.length === 0) {
      navigate('/products')
      toast.error('Your cart is empty')
      return
    }
  }, [isAuthenticated, items, navigate])

  const validateForm = () => {
    const newErrors = {}

    // Required fields validation
    if (!shippingAddress.name.trim()) newErrors.name = 'Name is required'
    if (!shippingAddress.email.trim()) newErrors.email = 'Email is required'
    if (!shippingAddress.phone.trim()) newErrors.phone = 'Phone is required'
    if (!shippingAddress.address.trim()) newErrors.address = 'Address is required'
    if (!shippingAddress.city.trim()) newErrors.city = 'City is required'
    if (!shippingAddress.state.trim()) newErrors.state = 'State is required'
    if (!shippingAddress.zipCode.trim()) newErrors.zipCode = 'Zip code is required'
    if (!shippingAddress.country.trim()) newErrors.country = 'Country is required'

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (shippingAddress.email && !emailRegex.test(shippingAddress.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Phone validation (basic)
    if (shippingAddress.phone && !/^[+]?[0-9-\s()]{10,15}$/.test(shippingAddress.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please fix the errors in the form')
      return
    }

    setLoading(true)
    try {
      // Prepare order data
      const orderData = {
        orderItems: items.map(item => ({
          product: item.product._id,
          name: item.product.name,
          price: item.price,
          quantity: item.quantity,
          image: item.product.images?.[0]?.url || ''
        })),
        shippingAddress: {
          ...shippingAddress,
          phone: shippingAddress.phone
        },
        paymentInfo: {
          method: paymentMethod,
          status: 'pending'
        },
        itemsPrice: summary.itemsPrice,
        taxPrice: summary.taxPrice,
        shippingPrice: summary.shippingPrice,
        totalPrice: summary.totalPrice,
        orderNotes: ''
      }

      // Create order
      const response = await axios.post(`${API_URL}/orders`, orderData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      if (response.data.success) {
        // Clear cart after successful order
        clearCart()

        toast.success('Order placed successfully!')
        navigate(`/order-success/${response.data.order._id}`)
      } else {
        toast.error(response.data.message || 'Failed to place order')
      }
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error(error.response?.data?.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const handleShippingChange = (e) => {
    const { name, value } = e.target
    setShippingAddress(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Redirect if not logged in or cart is empty
  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Login Required</h1>
          <p className="text-gray-600 mb-8">Please login to proceed with checkout</p>
          <Link to="/login" className="btn btn-primary">
            Login Now
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add some products to your cart to proceed</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Address */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Truck className="w-5 h-5 mr-2" />
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className={`input ${errors.name ? 'border-red-500' : ''}`}
                      placeholder="Enter full name"
                      value={shippingAddress.name}
                      onChange={handleShippingChange}
                      required
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className={`input ${errors.email ? 'border-red-500' : ''}`}
                      placeholder="Enter email address"
                      value={shippingAddress.email}
                      onChange={handleShippingChange}
                      required
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    className={`input ${errors.phone ? 'border-red-500' : ''}`}
                    placeholder="Enter phone number"
                    value={shippingAddress.phone}
                    onChange={handleShippingChange}
                    required
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="form-label">Address *</label>
                  <input
                    type="text"
                    name="address"
                    className={`input ${errors.address ? 'border-red-500' : ''}`}
                    placeholder="Street address"
                    value={shippingAddress.address}
                    onChange={handleShippingChange}
                    required
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      className={`input ${errors.city ? 'border-red-500' : ''}`}
                      placeholder="City"
                      value={shippingAddress.city}
                      onChange={handleShippingChange}
                      required
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      name="state"
                      className={`input ${errors.state ? 'border-red-500' : ''}`}
                      placeholder="State"
                      value={shippingAddress.state}
                      onChange={handleShippingChange}
                      required
                    />
                    {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                  </div>
                  <div>
                    <label className="form-label">Zip Code *</label>
                    <input
                      type="text"
                      name="zipCode"
                      className={`input ${errors.zipCode ? 'border-red-500' : ''}`}
                      placeholder="Zip code"
                      value={shippingAddress.zipCode}
                      onChange={handleShippingChange}
                      required
                    />
                    {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                  </div>
                </div>
                <div>
                  <label className="form-label">Country</label>
                  <input
                    type="text"
                    name="country"
                    className="input"
                    placeholder="Country"
                    value={shippingAddress.country}
                    onChange={handleShippingChange}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Payment Method
              </h2>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  Credit/Debit Card
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  UPI Payment
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  Cash on Delivery
                </label>
              </div>
            </div>

            {/* Place Order Button */}
            <div className="card p-6">
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full py-4 text-lg flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Place Order - ${summary.totalPrice.toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="card p-6 sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {items.map((item, index) => (
                <div key={`${item.product._id}-${index}`} className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({items.length} items)</span>
                <span className="font-medium">${summary.itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {summary.shippingPrice === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${summary.shippingPrice.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${summary.taxPrice.toFixed(2)}</span>
              </div>
              {!summary.freeShippingEligible && (
                <div className="text-sm text-gray-600 bg-yellow-50 p-2 rounded">
                  Add ${(500 - summary.itemsPrice).toFixed(2)} more for free shipping
                </div>
              )}
            </div>

            <div className="border-t pt-4 mt-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-primary-600">${summary.totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Security Features */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Secure SSL encryption</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-600" />
                <span>100% secure payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
