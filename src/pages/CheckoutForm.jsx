import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../Redux/Slice/cartSlice'
import { createOrder, createStripeOrder, createPaymentIntent } from '../Redux/Action/orderAction.js'
import { ArrowLeft, CreditCard, MapPin, Phone, User, Mail, CheckCircle, AlertCircle, Truck } from 'lucide-react'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import StripePaymentForm from '../components/StripePaymentForm'  // ✅ IMPORT ADDED

// Initialize Stripe with correct Vite env variable
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const cartItems = useSelector(state => state.cart?.items || [])
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [clientSecret, setClientSecret] = useState(null)
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState('')
  const [orderSuccess, setOrderSuccess] = useState(null)

  // Load saved form data
  useEffect(() => {
    const savedFormData = localStorage.getItem('checkoutFormData')
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData))
    }
  }, [])

  // Save form data
  const handleChange = (e) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value
    }
    setFormData(newFormData)
    localStorage.setItem('checkoutFormData', JSON.stringify(newFormData))
  }

  // Create payment intent for Stripe
  useEffect(() => {
    if (paymentMethod === 'stripe' && totalPrice > 0) {
      dispatch(createPaymentIntent(totalPrice)).then((result) => {
        if (result.success) {
          setClientSecret(result.clientSecret)
        } else {
          setError('Failed to initialize payment')
        }
      })
    }
  }, [paymentMethod, totalPrice, dispatch])

  const validateForm = () => {
    if (!formData.fullName) return 'Please enter your full name'
    if (!formData.email) return 'Please enter your email'
    if (!formData.phone) return 'Please enter your phone number'
    if (!formData.address) return 'Please enter your address'
    if (!formData.city) return 'Please enter your city'
    if (!formData.zipCode) return 'Please enter your zip code'
    return null
  }

  const handleCODOrder = async () => {
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return false
    }

    setIsSubmitting(true)
    setError('')

    const orderData = {
      items: cartItems.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      customerInfo: formData,
      paymentMethod: 'cod',
      totalAmount: totalPrice
    }

    const result = await dispatch(createOrder(orderData))
    
    if (result.success) {
      localStorage.removeItem('checkoutFormData')
      dispatch(clearCart())
      setOrderSuccess(result.order)
      setShowSuccess(true)
      setTimeout(() => navigate('/orders'), 2000)
      return true
    } else {
      setError(result.error || 'Failed to place order')
      setIsSubmitting(false)
      return false
    }
  }

  const handleStripePaymentSuccess = async (paymentIntent) => {
    setIsSubmitting(true)
    
    const orderData = {
      items: cartItems.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      customerInfo: formData,
      paymentMethod: 'stripe',
      totalAmount: totalPrice,
      paymentIntentId: paymentIntent.id
    }

    const result = await dispatch(createStripeOrder(orderData))
    
    if (result.success) {
      localStorage.removeItem('checkoutFormData')
      dispatch(clearCart())
      setOrderSuccess(result.order)
      setShowSuccess(true)
      setTimeout(() => navigate('/orders'), 2000)
    } else {
      setError(result.error || 'Failed to place order')
      setIsSubmitting(false)
    }
  }

  const handleStripePaymentError = (errorMsg) => {
    setError(errorMsg)
    setIsSubmitting(false)
  }

  if (cartItems.length === 0 && !showSuccess) {
    navigate('/cart')
    return null
  }

  if (showSuccess && orderSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8 text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Order Placed Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order has been confirmed.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 font-medium">Order ID: <span className="text-blue-600">{orderSuccess.orderId}</span></p>
              <p className="text-sm text-gray-600 mt-2">Payment Method: <span className="font-semibold">{orderSuccess.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Stripe'}</span></p>
              <p className="text-sm text-gray-600 mt-2">Total Amount: <span className="text-green-600 font-bold text-lg">${totalPrice.toLocaleString()}</span></p>
            </div>
            <p className="text-blue-600 text-sm">Redirecting to orders page...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate('/cart')}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-6"
        >
          <ArrowLeft size={20} />
          Back to Cart
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout Information</h2>
              
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                  <AlertCircle size={20} />
                  <span>{error}</span>
                </div>
              )}
              
              {/* Payment Method Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck size={24} className={paymentMethod === 'cod' ? 'text-blue-600' : 'text-gray-400'} />
                      <div>
                        <p className="font-semibold">Cash on Delivery</p>
                        <p className="text-sm text-gray-500">Pay when you receive the order</p>
                      </div>
                    </div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('stripe')}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      paymentMethod === 'stripe'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard size={24} className={paymentMethod === 'stripe' ? 'text-blue-600' : 'text-gray-400'} />
                      <div>
                        <p className="font-semibold">Credit/Debit Card</p>
                        <p className="text-sm text-gray-500">Pay securely with Stripe</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
              
              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <User size={20} className="text-blue-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="+92 300 1234567" />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <MapPin size={20} className="text-blue-600" />
                    Shipping Address
                  </h3>
                  <div className="space-y-4">
                    <input type="text" name="address" required value={formData.address} onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="Street Address" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input type="text" name="city" required value={formData.city} onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="City" />
                      <input type="text" name="zipCode" required value={formData.zipCode} onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        placeholder="ZIP Code" />
                    </div>
                  </div>
                </div>

                {/* Payment Section */}
                {paymentMethod === 'cod' ? (
                  <button
                    type="button"
                    onClick={handleCODOrder}
                    disabled={isSubmitting}
                    className={`w-full py-3 rounded-lg font-semibold transition-all ${
                      isSubmitting ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {isSubmitting ? 'Processing...' : 'Place Order (Cash on Delivery)'}
                  </button>
                ) : (
                  clientSecret && (
                    <Elements stripe={stripePromise} options={{ clientSecret }}>
                      <StripePaymentForm
                        onSuccess={handleStripePaymentSuccess}
                        onError={handleStripePaymentError}
                        amount={totalPrice}
                      />
                    </Elements>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto mb-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-3 pb-3 border-b">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                      <p className="text-blue-600 font-semibold text-sm">${item.price.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-xl text-blue-600">${totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutForm