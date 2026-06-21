import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../Redux/Slice/productSlice'
import { addToCart } from '../Redux/Slice/cartSlice'
import { ShoppingCart, Heart, Star, ArrowLeft, Check, Truck, Shield, RotateCcw } from 'lucide-react'

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { products } = useSelector(state => state.products)
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, products.length])

  useEffect(() => {
    const foundProduct = products.find(p => p._id === id)
    setProduct(foundProduct)
  }, [products, id])

  const handleAddToCart = () => {
    if (!product) return
    
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.imageUrl,
      description: product.description,
      quantity: quantity
    }))
    
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    setTimeout(() => navigate('/cart'), 500)
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading product...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
            <Check size={16} className="inline mr-2" />
            Product added to cart!
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {/* Product Details */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
                <img
                  src={product.imageUrl || 'https://via.placeholder.com/400x400?text=Product'}
                  alt={product.name}
                  className="max-w-full max-h-[350px] object-contain"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x400?text=Product'
                  }}
                />
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Category */}
              <div className="mb-4">
                <span className="text-sm text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-full">
                  {product.category?.name || 'General'}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={18} className="text-yellow-400 fill-current" />
                    <span className="font-semibold">{product.rating}</span>
                  </div>
                  <span className="text-gray-400">|</span>
                  <span className="text-gray-500">{product.reviews || 0} reviews</span>
                </div>
              )}

              {/* Price */}
              <div className="mb-4">
                <span className="text-3xl font-bold text-blue-600">${product.price}</span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <span className="text-lg text-gray-400 line-through ml-3">
                    ${product.oldPrice}
                  </span>
                )}
                {product.discount && (
                  <span className="ml-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    -{product.discount}%
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <span className="text-green-600 font-semibold">✓ In Stock ({product.stock} available)</span>
                ) : (
                  <span className="text-red-600 font-semibold">✗ Out of Stock</span>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Quantity</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                  <span className="text-gray-500 text-sm ml-2">
                    {product.stock} pieces available
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                    product.stock > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                    product.stock > 0
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Buy Now
                </button>
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="p-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  <Heart size={20} className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                </button>
              </div>

              {/* Features */}
              <div className="border-t pt-6 space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Truck size={18} />
                  <span>Free shipping on all orders</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Shield size={18} />
                  <span>2 year warranty</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <RotateCcw size={18} />
                  <span>30 days return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.filter(p => p._id !== id && p.category?._id === product.category?._id).slice(0, 4).map(relatedProduct => (
              <div
                key={relatedProduct._id}
                onClick={() => navigate(`/product/${relatedProduct._id}`)}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer"
              >
                <img
                  src={relatedProduct.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}
                  alt={relatedProduct.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x200?text=Product'
                  }}
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">{relatedProduct.name}</h3>
                  <p className="text-blue-600 font-bold mt-2">${relatedProduct.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage