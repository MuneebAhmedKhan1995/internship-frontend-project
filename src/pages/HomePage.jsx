import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import HeroCarousel from '../components/HeroCarousel'
import PopularCollections from '../components/CategoryCard'
import Footer from '../components/Footer'
import { ShoppingBag } from 'lucide-react'
import { fetchCategories } from '../Redux/Slice/categorySlice'
import { fetchProducts } from '../Redux/Slice/productSlice'

const HomePage = ({ searchTerm = '' }) => {
  const dispatch = useDispatch()
  const { products, loading: productsLoading } = useSelector(state => state.products)
  const { categories } = useSelector(state => state.categories)
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    let filtered = [...products]

    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category?._id === selectedCategory)
    }

    setFilteredProducts(filtered)
  }, [products, searchTerm, selectedCategory])

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId)
    setTimeout(() => {
      const productsSection = document.getElementById('products-section')
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  if (productsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <HeroCarousel />
      
      {/* Popular Collections - Shows Categories with Images */}
      <PopularCollections />
      
      <div className="container mx-auto px-4 py-12">
        {/* Category Filter Bar - Simple buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => handleCategoryClick(category._id)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category._id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid Section */}
        <div id="products-section">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedCategory === 'All' ? 'All Products' : categories.find(c => c._id === selectedCategory)?.name || 'Products'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Discover our amazing collection
              </p>
            </div>
            <div className="bg-blue-50 px-4 py-2 rounded-full">
              <p className="text-blue-600 font-semibold text-sm">
                {filteredProducts.length} products found
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <ShoppingBag size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500 text-lg">No products found in this category</p>
              <button
                onClick={() => setSelectedCategory('All')}
                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
              >
                View all products
              </button>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default HomePage