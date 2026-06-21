// import { useDispatch } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import { addToCart } from '../store/cartSlice'
// import { ShoppingCart, Heart, Eye, Star } from 'lucide-react'
// import { useState } from 'react'

// const ProductCard = ({ product }) => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const [isLiked, setIsLiked] = useState(false)
//   const [imgError, setImgError] = useState(false)

//   // Fix: Use imageUrl (not images array) from backend
//   const getImageUrl = () => {
//     // Check for imageUrl from Cloudinary (backend schema)
//     if (product.imageUrl) {
//       return product.imageUrl  // Cloudinary URL is already full URL
//     }
    
//     // Fallback for any other format
//     if (product.images && product.images.length > 0) {
//       let imageUrl = product.images[0]
//       if (typeof imageUrl === 'object' && imageUrl.url) {
//         return imageUrl.url
//       }
//       if (typeof imageUrl === 'string') {
//         if (imageUrl.startsWith('http')) return imageUrl
//         return `http://localhost:3000/uploads/${imageUrl}`
//       }
//     }
    
//     return 'https://via.placeholder.com/300x300?text=No+Image'
//   }

//   const productImage = imgError ? 'https://via.placeholder.com/300x300?text=Image+Error' : getImageUrl()

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCart({
//       id: product._id,
//       name: product.name,
//       price: product.price,
//       image: productImage,
//       description: product.description,
//       quantity: 1
//     }))
//   }

//   const handleViewDetails = (e) => {
//     e.stopPropagation()
//     navigate(`/product/${product._id}`)
//   }

//   const handleImageError = () => {
//     setImgError(true)
//   }


//   return (
//     <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group relative">
//       <button
//         onClick={() => setIsLiked(!isLiked)}
//         className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
//       >
//         <Heart 
//           size={18} 
//           className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}
//         />
//       </button>

//       <div className="relative overflow-hidden cursor-pointer" onClick={handleViewDetails}>
//         <img 
//           src={productImage} 
//           alt={product.name}
//           className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
//           onError={handleImageError}
//         />
//         {product.badge && (
//           <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
//             {product.badge}
//           </span>
//         )}
//         <span className="absolute bottom-3 left-3 bg-gray-900/70 text-white text-xs px-2 py-1 rounded-full">
//           {product.category?.name || 'General'}
//         </span>
//       </div>

//       <div className="p-4">
//         <h3 className="text-lg font-semibold text-gray-800 mt-1 mb-2 line-clamp-1">
//           {product.name}
//         </h3>
//         <p className="text-gray-600 text-sm line-clamp-2 mb-3">{product.description}</p>
        
//         <div className="flex items-center justify-between mb-3">
//           <div>
//             <span className="text-2xl font-bold text-blue-600">${product.price}</span>
//             {product.oldPrice && product.oldPrice > product.price && (
//               <span className="text-sm text-gray-400 line-through ml-2">${product.oldPrice}</span>
//             )}
//           </div>
//           {product.rating && (
//             <div className="flex items-center gap-1">
//               <Star size={14} className="text-yellow-400 fill-current" />
//               <span className="text-xs font-semibold">{product.rating}</span>
//             </div>
//           )}
//         </div>
        
//         <div className="flex gap-2">
//           <button
//             onClick={handleViewDetails}
//             className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition-all"
//           >
//             <Eye size={16} />
//             <span className="text-sm">Details</span>
//           </button>
//           <button
//             onClick={handleAddToCart}
//             disabled={product.stock === 0}
//             className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
//               product.stock > 0 
//                 ? 'bg-blue-600 text-white hover:bg-blue-700' 
//                 : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//             }`}
//           >
//             <ShoppingCart size={16} />
//             <span className="text-sm">{product.stock > 0 ? 'Add to Cart' : 'Sold Out'}</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProductCard






import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addToCart } from '../Redux/Slice/cartSlice'
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react'
import { useState } from 'react'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(false)
  const [imgError, setImgError] = useState(false)

  // Get image URL from product
  const getImageUrl = () => {
    if (product.imageUrl) {
      return product.imageUrl
    }
    if (product.images && product.images.length > 0) {
      return product.images[0]
    }
    return 'https://via.placeholder.com/300x300?text=No+Image'
  }

  const productImage = imgError ? 'https://via.placeholder.com/300x300?text=Image+Error' : getImageUrl()

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: productImage,
      description: product.description
    }))
  }

  const handleViewDetails = (e) => {
    e.stopPropagation()
    navigate(`/product/${product._id}`)
  }

  const handleImageError = () => {
    console.log('Image failed to load for product:', product.name)
    setImgError(true)
  }

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group relative">
      <button
        onClick={() => setIsLiked(!isLiked)}
        className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
      >
        <Heart 
          size={18} 
          className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}
        />
      </button>

      <div className="relative overflow-hidden cursor-pointer" onClick={handleViewDetails}>
        <img 
          src={productImage} 
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          onError={handleImageError}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 left-3 bg-gray-900/70 text-white text-xs px-2 py-1 rounded-full">
          {product.category?.name || 'General'}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mt-1 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold text-blue-600">${product.price}</span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-sm text-gray-400 line-through ml-2">${product.oldPrice}</span>
            )}
          </div>
          {product.rating && (
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-400 fill-current" />
              <span className="text-xs font-semibold">{product.rating}</span>
            </div>
          )}
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleViewDetails}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 transition-all"
          >
            <Eye size={16} />
            <span className="text-sm">Details</span>
          </button>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
              product.stock > 0 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart size={16} />
            <span className="text-sm">{product.stock > 0 ? 'Add to Cart' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard