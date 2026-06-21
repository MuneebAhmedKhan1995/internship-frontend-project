import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const PopularCollections = () => {
  const scrollContainerRef = useRef(null)
  const navigate = useNavigate()
  const { categories, loading } = useSelector(state => state.categories)
  const [hoveredId, setHoveredId] = useState(null)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [showControls, setShowControls] = useState(false)
  const autoScrollInterval = useRef(null)

  // REMOVED: dispatch(fetchCategories()) - categories already fetched in HomePage

  // Auto-scroll function
  useEffect(() => {
    if (isAutoScrolling && scrollContainerRef.current && categories && categories.length > 0) {
      autoScrollInterval.current = setInterval(() => {
        const container = scrollContainerRef.current
        if (container) {
          const scrollAmount = container.scrollLeft + 400
          if (scrollAmount >= container.scrollWidth - container.clientWidth) {
            container.scrollTo({ left: 0, behavior: 'smooth' })
          } else {
            container.scrollBy({ left: 400, behavior: 'smooth' })
          }
        }
      }, 3000)
    }

    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }, [isAutoScrolling, categories])

  // Stop auto-scroll on hover
  const handleMouseEnter = () => {
    setIsAutoScrolling(false)
    setShowControls(true)
  }

  const handleMouseLeave = () => {
    setIsAutoScrolling(true)
    setShowControls(false)
  }

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const toggleAutoScroll = () => {
    setIsAutoScrolling(!isAutoScrolling)
  }

  const handleCategoryClick = (categoryId) => {
    navigate(`/all-products?category=${categoryId}`)
  }

  // Show loading only if categories are not available yet
  if (loading && (!categories || categories.length === 0)) {
    return (
      <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
        </div>
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return null // Don't show anything if no categories
  }

  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Shop by Category
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-3">
            Categories Collections
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Explore our wide range of categories and find what you love
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Auto-scroll Toggle Button */}
        {categories.length > 3 && (
          <div className="flex justify-end mb-4">
            <button
              onClick={toggleAutoScroll}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
            >
              {isAutoScrolling ? (
                <>
                  <Pause size={16} className="text-blue-600" />
                  <span className="text-sm text-gray-600">Pause Auto-Scroll</span>
                </>
              ) : (
                <>
                  <Play size={16} className="text-blue-600" />
                  <span className="text-sm text-gray-600">Start Auto-Scroll</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Navigation Arrows & Categories */}
        <div 
          className="relative group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Left Arrow */}
          {categories.length > 3 && (
            <button
              onClick={() => scroll('left')}
              className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-xl hover:bg-blue-600 hover:text-white transition-all duration-300 ${
                showControls ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
              }`}
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Horizontal Scroll Container - Categories from Database */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-6 pb-8 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {categories.map((category) => (
              <div
                key={category._id}
                className="flex-none w-72 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group"
                onMouseEnter={() => setHoveredId(category._id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleCategoryClick(category._id)}
              >
                {/* Image Container */}
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 h-64 flex items-center justify-center p-4">
                  {/* Category Image from Cloudinary */}
                  <img
                    src={category.imageUrl || 'https://via.placeholder.com/300x300?text=Category'}
                    alt={category.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      console.log("Image error for:", category.name)
                      e.target.src = "https://via.placeholder.com/300x300?text=No+Image"
                    }}
                  />

                  {/* Hover Overlay */}
                  <div className={`absolute inset-0 bg-black/60 flex items-center justify-center gap-3 transition-all duration-300 ${
                    hoveredId === category._id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <button 
                      className="bg-white px-6 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-all font-semibold text-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCategoryClick(category._id)
                      }}
                    >
                      Shop Now →
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 text-center">
                  <h3 className="font-bold text-gray-800 text-lg mb-2">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {category.description}
                    </p>
                  )}
                  <div className="mt-3 text-blue-600 text-sm font-semibold flex items-center justify-center gap-1">
                    <span>View Collection</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {categories.length > 3 && (
            <button
              onClick={() => scroll('right')}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-xl hover:bg-blue-600 hover:text-white transition-all duration-300 ${
                showControls ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        {/* Progress Indicator */}
        {categories.length > 3 && (
          <div className="flex justify-center gap-2 mt-6">
            {categories.slice(0, 5).map((_, idx) => (
              <div 
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === 0 ? 'bg-blue-600 w-4' : 'bg-gray-300'
                }`}
              ></div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-8">
          <button 
            onClick={() => navigate('/all-products')}
            className="group inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-3 rounded-full border-2 border-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-xl"
          >
            View All Products
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .scroll-smooth {
          scroll-behavior: smooth;
        }
        .flex-none {
          flex-shrink: 0;
        }
      `}</style>
    </div>
  )
}

export default PopularCollections