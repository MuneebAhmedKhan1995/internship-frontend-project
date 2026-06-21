// import { useDispatch, useSelector } from 'react-redux'
// import { Link } from 'react-router-dom'
// import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice'
// import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Check } from 'lucide-react'
// import { useState } from 'react'

// const CartPage = () => {
//   const dispatch = useDispatch()
//   const cartItems = useSelector(state => state.cart.items)
//   const [showClearSuccess, setShowClearSuccess] = useState(false)
//   const [showRemoveSuccess, setShowRemoveSuccess] = useState(false)
//   const [removedItemName, setRemovedItemName] = useState('')

//   const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
//   const shipping = subtotal > 0 ? 0 : 0
//   const tax = subtotal * 0.08
//   const total = subtotal + shipping + tax

//   const handleRemoveItem = (id, name) => {
//     dispatch(removeFromCart(id))
//     setRemovedItemName(name)
//     setShowRemoveSuccess(true)
//     setTimeout(() => setShowRemoveSuccess(false), 2000)
//   }

//   const handleClearCart = () => {
//     dispatch(clearCart())
//     setShowClearSuccess(true)
//     setTimeout(() => setShowClearSuccess(false), 2000)
//   }

//   const handleUpdateQuantity = (id, quantity) => {
//     dispatch(updateQuantity({ id, quantity }))
//   }

//   if (cartItems.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 py-12">
//         <div className="container mx-auto px-4">
//           {/* Success Message for Clear Cart */}
//           {showClearSuccess && (
//             <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
//               <Check size={16} className="inline mr-2" />
//               Cart cleared successfully!
//             </div>
//           )}
          
//           <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
//             <ShoppingBag size={80} className="mx-auto text-gray-300 mb-4" />
//             <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
//             <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet</p>
//             <Link
//               to="/"
//               className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               <ArrowLeft size={20} />
//               Continue Shopping
//             </Link>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         {/* Success Messages */}
//         {showRemoveSuccess && (
//           <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
//             <Check size={16} className="inline mr-2" />
//             {removedItemName} removed from cart!
//           </div>
//         )}
        
//         {showClearSuccess && (
//           <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
//             <Check size={16} className="inline mr-2" />
//             Cart cleared successfully!
//           </div>
//         )}

//         {/* Page Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
//           <p className="text-gray-500 mt-1">{cartItems.length} items in your cart</p>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Cart Items Section */}
//           <div className="flex-1">
//             <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
//               <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b font-semibold text-gray-600">
//                 <div className="col-span-6">Product</div>
//                 <div className="col-span-2 text-center">Price</div>
//                 <div className="col-span-2 text-center">Quantity</div>
//                 <div className="col-span-2 text-right">Total</div>
//               </div>

//               {cartItems.map(item => (
//                 <div key={item.id} className="border-b border-gray-100 p-4 hover:bg-gray-50 transition-colors">
//                   <div className="flex flex-col md:grid md:grid-cols-12 gap-4">
//                     {/* Product Info */}
//                     <div className="col-span-6 flex gap-4">
//                       <img 
//                         src={item.image || 'https://via.placeholder.com/96x96?text=Product'} 
//                         alt={item.name} 
//                         className="w-24 h-24 object-cover rounded-lg"
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/96x96?text=Product'
//                         }}
//                       />
//                       <div className="flex-1">
//                         <h3 className="font-semibold text-gray-800">{item.name}</h3>
//                         <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description || 'High quality product'}</p>
//                         <button
//                           onClick={() => handleRemoveItem(item.id, item.name)}
//                           className="text-red-500 hover:text-red-700 text-sm mt-2 inline-flex items-center gap-1 transition-colors"
//                         >
//                           <Trash2 size={14} />
//                           Remove
//                         </button>
//                       </div>
//                     </div>

//                     {/* Price */}
//                     <div className="col-span-2 flex items-center justify-center">
//                       <span className="font-semibold text-gray-800">${item.price.toLocaleString()}</span>
//                     </div>

//                     {/* Quantity */}
//                     <div className="col-span-2 flex items-center justify-center">
//                       <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1">
//                         <button
//                           onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
//                           className="p-1 hover:bg-white rounded transition-colors"
//                           disabled={item.quantity <= 1}
//                         >
//                           <Minus size={16} className={item.quantity <= 1 ? "text-gray-400" : "text-gray-600"} />
//                         </button>
//                         <span className="w-8 text-center font-semibold">{item.quantity}</span>
//                         <button
//                           onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
//                           className="p-1 hover:bg-white rounded transition-colors"
//                         >
//                           <Plus size={16} className="text-gray-600" />
//                         </button>
//                       </div>
//                     </div>

//                     {/* Total */}
//                     <div className="col-span-2 flex items-center justify-end">
//                       <span className="font-bold text-blue-600">${(item.price * item.quantity).toLocaleString()}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* Clear Cart Button */}
//               {cartItems.length > 0 && (
//                 <div className="p-4 bg-gray-50 border-t">
//                   <button
//                     onClick={handleClearCart}
//                     className="text-red-500 hover:text-red-700 font-semibold inline-flex items-center gap-2 transition-colors"
//                   >
//                     <Trash2 size={18} />
//                     Clear Cart
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Continue Shopping Link */}
//             <div className="mt-6">
//               <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold">
//                 <ArrowLeft size={20} />
//                 Continue Shopping
//               </Link>
//             </div>
//           </div>

//           {/* Order Summary Section */}
//           <div className="lg:w-96">
//             <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-4">
//               <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
//               <div className="space-y-3 border-b pb-4">
//                 <div className="flex justify-between text-gray-600">
//                   <span>Subtotal ({cartItems.length} items)</span>
//                   <span>${subtotal.toLocaleString()}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Shipping</span>
//                   <span className="text-green-600">Free</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Tax (8%)</span>
//                   <span>${tax.toLocaleString()}</span>
//                 </div>
//               </div>
              
//               <div className="flex justify-between mt-4 pb-4 border-b">
//                 <span className="text-lg font-bold text-gray-800">Total</span>
//                 <span className="text-2xl font-bold text-blue-600">${total.toLocaleString()}</span>
//               </div>

//               <Link to="/checkout">
//                 <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold mt-6">
//                   Proceed to Checkout
//                 </button>
//               </Link>

//               <p className="text-xs text-gray-500 text-center mt-4">
//                 Free shipping on all orders
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CartPage





import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { removeFromCart, updateQuantity, incrementQuantity, decrementQuantity, clearCart } from '../Redux/Slice/cartSlice'

const CartPage = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart?.items || [])
  
  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }
  
  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id))
  }
  
  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id))
  }
  
  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart())
    }
  }
  
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0)
  }
  
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added any items to your cart yet.</p>
          <Link
            to="/all-products"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b font-semibold text-gray-600">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-center">Total</div>
              </div>
              
              {cartItems.map((item) => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50 transition-all">
                  {/* Product Info */}
                  <div className="md:col-span-5 flex gap-4">
                    <img 
                      src={item.image || 'https://via.placeholder.com/100x100?text=Product'} 
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100x100?text=Product'
                      }}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-500 text-sm mt-2 hover:text-red-700 flex items-center gap-1"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-center">
                    <span className="text-gray-800 font-semibold">${item.price}</span>
                  </div>
                  
                  {/* Quantity */}
                  <div className="md:col-span-3 flex items-center justify-start md:justify-center">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleDecrement(item.id)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-all"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => handleIncrement(item.id)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-all"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Total */}
                  <div className="md:col-span-2 flex items-center justify-start md:justify-center">
                    <span className="text-blue-600 font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex justify-between items-center">
              <Link
                to="/all-products"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Continue Shopping
              </Link>
              <button
                onClick={handleClearCart}
                className="text-red-600 hover:text-red-700 font-medium"
              >
                Clear Cart
              </button>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="space-y-3 border-b pb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                  <span className="font-semibold">${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
              </div>
              
              <div className="flex justify-between mt-4 pb-4 border-b">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-blue-600">${calculateTotal().toFixed(2)}</span>
              </div>
              
              <Link
                to="/checkout"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all text-center block mt-6"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage