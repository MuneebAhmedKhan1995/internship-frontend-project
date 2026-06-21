// import { useState, useEffect } from 'react'
// import { Link, useLocation } from 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux'
// import { Heart, Eye, ShoppingBag, Star } from 'lucide-react'
// import { fetchProducts } from '../Redux/Slice/productSlice'
// import { fetchCategories } from '../Redux/Slice/categorySlice'

// const AllProductsPage = ({ searchTerm = '' }) => {
//   const dispatch = useDispatch()
//   const location = useLocation()
//   const { products, loading } = useSelector(state => state.products)
//   const { categories } = useSelector(state => state.categories)
//   const [filteredProducts, setFilteredProducts] = useState([])
//   const [selectedCategory, setSelectedCategory] = useState('all')
//   const [sortBy, setSortBy] = useState('default')
//   const [hoveredId, setHoveredId] = useState(null)

//   // Get category from URL query parameter
//   useEffect(() => {
//     const queryParams = new URLSearchParams(location.search)
//     const categoryId = queryParams.get('category')
//     if (categoryId) {
//       setSelectedCategory(categoryId)
//     } else {
//       setSelectedCategory('all')
//     }
//   }, [location.search])

//   useEffect(() => {
//     dispatch(fetchProducts())
//     dispatch(fetchCategories())
//   }, [dispatch])

//   // Filter and sort products
//   useEffect(() => {
//     let result = [...products]

//     // Filter by search term
//     if (searchTerm) {
//       result = result.filter(product =>
//         (product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
//         (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//         (product.category?.name && product.category.name.toLowerCase().includes(searchTerm.toLowerCase()))
//       )
//     }

//     // Filter by selected category
//     if (selectedCategory !== 'all') {
//       result = result.filter(product => product.category?._id === selectedCategory)
//     }

//     // Sort products
//     if (sortBy === 'price-low') {
//       result.sort((a, b) => (a.price || 0) - (b.price || 0))
//     } else if (sortBy === 'price-high') {
//       result.sort((a, b) => (b.price || 0) - (a.price || 0))
//     } else if (sortBy === 'rating') {
//       result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
//     }

//     setFilteredProducts(result)
//   }, [products, searchTerm, selectedCategory, sortBy])

//   const getDiscountPercent = (price, oldPrice) => {
//     if (oldPrice && oldPrice > price) {
//       return Math.round(((oldPrice - price) / oldPrice) * 100)
//     }
//     return 0
//   }

//   // Handle category click - update URL and filter
//   const handleCategoryClick = (categoryId) => {
//     setSelectedCategory(categoryId)
//     // Update URL without reloading the page
//     const newUrl = categoryId === 'all' 
//       ? '/all-products' 
//       : `/all-products?category=${categoryId}`
//     window.history.pushState({}, '', newUrl)
//   }

//   // Get current category name for display
//   const getCurrentCategoryName = () => {
//     if (selectedCategory === 'all') return 'All Products'
//     const category = categories.find(c => c._id === selectedCategory)
//     return category ? category.name : 'Products'
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading products...</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-2xl font-bold text-gray-800">{getCurrentCategoryName()}</h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Showing {filteredProducts.length} products
//           </p>
//         </div>

//         {/* Filters Bar */}
//         <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
//           <div className="flex flex-wrap gap-4 items-center justify-between">
//             <div className="flex flex-wrap gap-2">
//               <button
//                 onClick={() => handleCategoryClick('all')}
//                 className={`px-3 py-1 text-xs rounded-full transition-all ${
//                   selectedCategory === 'all'
//                     ? 'bg-blue-600 text-white'
//                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                 }`}
//               >
//                 All
//               </button>
//               {categories.map(cat => (
//                 <button
//                   key={cat._id}
//                   onClick={() => handleCategoryClick(cat._id)}
//                   className={`px-3 py-1 text-xs rounded-full transition-all ${
//                     selectedCategory === cat._id
//                       ? 'bg-blue-600 text-white'
//                       : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                   }`}
//                 >
//                   {cat.name}
//                 </button>
//               ))}
//             </div>

//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="px-3 py-1 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//             >
//               <option value="default">Sort by: Default</option>
//               <option value="price-low">Price: Low to High</option>
//               <option value="price-high">Price: High to Low</option>
//               <option value="rating">Top Rated</option>
//             </select>
//           </div>
//         </div>

//         {/* Products Grid */}
//         {filteredProducts.length === 0 ? (
//           <div className="text-center py-12">
//             <p className="text-gray-500">No products found in {getCurrentCategoryName()}</p>
//             <button
//               onClick={() => handleCategoryClick('all')}
//               className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
//             >
//               View all products
//             </button>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
//             {filteredProducts.map((product) => {
//               const discountPercent = getDiscountPercent(product.price, product.oldPrice)
              
//               return (
//                 <Link
//                   key={product._id}
//                   to={`/product/${product._id}`}
//                   className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
//                   onMouseEnter={() => setHoveredId(product._id)}
//                   onMouseLeave={() => setHoveredId(null)}
//                 >
//                   <div className="relative bg-gray-100 h-48 flex items-center justify-center p-3">
//                     {discountPercent > 0 && (
//                       <div className="absolute top-2 right-2 z-10">
//                         <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg">
//                           -{discountPercent}%
//                         </span>
//                       </div>
//                     )}
//                     <img
//                       src={product.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}
//                       alt={product.name}
//                       className="max-h-full max-w-full object-contain"
//                       onError={(e) => {
//                         e.target.src = "https://via.placeholder.com/200x200?text=Product"
//                       }}
//                     />
//                     <div className={`absolute inset-0 bg-black/50 flex items-center justify-center gap-2 transition-all duration-300 ${
//                       hoveredId === product._id ? 'opacity-100' : 'opacity-0'
//                     }`}>
//                       <button className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg">
//                         <Heart size={14} />
//                       </button>
//                       <button className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg">
//                         <Eye size={14} />
//                       </button>
//                       <button className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg">
//                         <ShoppingBag size={14} />
//                       </button>
//                     </div>
//                   </div>

//                   <div className="p-3">
//                     <div className="flex items-center justify-between mb-1">
//                       <span className="text-xs text-blue-600 font-semibold">
//                         {product.category?.name || 'General'}
//                       </span>
//                     </div>

//                     <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1">
//                       {product.name}
//                     </h3>

//                     <p className="text-xs text-gray-500 mb-2 line-clamp-2">
//                       {product.description || ''}
//                     </p>

//                     <div className="flex items-center gap-2 mt-2">
//                       <span className="text-sm font-bold text-blue-600">
//                         ${(product.price || 0).toLocaleString()}
//                       </span>
//                       {product.oldPrice > 0 && product.oldPrice > product.price && (
//                         <span className="text-xs text-gray-400 line-through">
//                           ${product.oldPrice.toLocaleString()}
//                         </span>
//                       )}
//                     </div>

//                     {product.stock > 0 ? (
//                       <span className="text-xs text-green-600 mt-1 inline-block">In Stock</span>
//                     ) : (
//                       <span className="text-xs text-red-600 mt-1 inline-block">Out of Stock</span>
//                     )}
//                   </div>
//                 </Link>
//               )
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default AllProductsPage




import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react'
import { fetchProducts } from '../Redux/Slice/productSlice'
import { fetchCategories } from '../Redux/Slice/categorySlice'

const AllProductsPage = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const { products, loading } = useSelector(state => state.products)
  const { categories } = useSelector(state => state.categories)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')
  const [hoveredId, setHoveredId] = useState(null)

  // Get category from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const categoryId = params.get('category')
    if (categoryId) {
      setSelectedCategory(categoryId)
    } else {
      setSelectedCategory('all')
    }
  }, [location.search])

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  // Filter and sort products
  useEffect(() => {
    let result = [...products]

    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category?._id === selectedCategory)
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0))
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0))
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }

    setFilteredProducts(result)
  }, [products, selectedCategory, sortBy])

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    // Update URL with category parameter
    if (categoryId === 'all') {
      navigate('/all-products')
    } else {
      navigate(`/all-products?category=${categoryId}`)
    }
  }

  const getDiscountPercent = (price, oldPrice) => {
    if (oldPrice && oldPrice > price) {
      return Math.round(((oldPrice - price) / oldPrice) * 100)
    }
    return 0
  }

  // Get current category name for display
  const getCurrentCategoryName = () => {
    if (selectedCategory === 'all') return 'All Products'
    const category = categories.find(c => c._id === selectedCategory)
    return category?.name || 'Products'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">{getCurrentCategoryName()}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {/* Filters Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryChange('all')}
                className={`px-3 py-1 text-xs rounded-full transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat._id}
                  onClick={() => handleCategoryChange(cat._id)}
                  className={`px-3 py-1 text-xs rounded-full transition-all ${
                    selectedCategory === cat._id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="default">Sort by: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found in this category</p>
            <button
              onClick={() => handleCategoryChange('all')}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              View all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => {
              const discountPercent = getDiscountPercent(product.price, product.oldPrice)

              return (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  onMouseEnter={() => setHoveredId(product._id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="relative bg-gray-100 h-48 flex items-center justify-center p-3">
                    {discountPercent > 0 && (
                      <div className="absolute top-2 right-2 z-10">
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg">
                          -{discountPercent}%
                        </span>
                      </div>
                    )}
                    <img
                      src={product.imageUrl || 'https://via.placeholder.com/200x200?text=Product'}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/200x200?text=Product"
                      }}
                    />
                    <div className={`absolute inset-0 bg-black/50 flex items-center justify-center gap-2 transition-all duration-300 ${
                      hoveredId === product._id ? 'opacity-100' : 'opacity-0'
                    }`}>
                      <button 
                        className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg"
                        onClick={(e) => {
                          e.preventDefault()
                          // Add wishlist functionality here
                        }}
                      >
                        <Heart size={14} />
                      </button>
                      <button 
                        className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg"
                        onClick={(e) => {
                          e.preventDefault()
                          // View details is already handled by Link
                        }}
                      >
                        <Eye size={14} />
                      </button>
                      <button 
                        className="bg-white p-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-lg"
                        onClick={(e) => {
                          e.preventDefault()
                          // Add to cart functionality here
                        }}
                      >
                        <ShoppingBag size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-blue-600 font-semibold">
                        {product.category?.name || 'General'}
                      </span>
                    </div>

                    <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1">
                      {product.name}
                    </h3>

                    <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                      {product.description || ''}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm font-bold text-blue-600">
                        ${(product.price || 0).toLocaleString()}
                      </span>
                      {product.oldPrice > 0 && product.oldPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">
                          ${product.oldPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {product.stock > 0 ? (
                      <span className="text-xs text-green-600 mt-1 inline-block">In Stock</span>
                    ) : (
                      <span className="text-xs text-red-600 mt-1 inline-block">Out of Stock</span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default AllProductsPage