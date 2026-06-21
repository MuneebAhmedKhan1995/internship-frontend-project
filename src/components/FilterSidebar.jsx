import { useState } from 'react'

const FilterSidebar = ({ onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [priceRange, setPriceRange] = useState(500)
  const [showInStock, setShowInStock] = useState(false)

  const categories = ['All', 'Electronics', 'Clothing', 'Home', 'Accessories']

  const handleCategoryChange = (category) => {
    const newCategory = category === 'All' ? '' : category
    setSelectedCategory(newCategory)
    onFilterChange({ category: newCategory, priceRange, showInStock })
  }

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value)
    setPriceRange(value)
    onFilterChange({ category: selectedCategory, priceRange: value, showInStock })
  }

  const handleStockChange = (e) => {
    const value = e.target.checked
    setShowInStock(value)
    onFilterChange({ category: selectedCategory, priceRange, showInStock: value })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Filters</h3>
      
      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-700">Category</h4>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === (category === 'All' ? '' : category)}
                onChange={() => handleCategoryChange(category)}
                className="text-blue-600"
              />
              <span className="text-gray-600">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold mb-3 text-gray-700">Max Price: ${priceRange}</h4>
        <input
          type="range"
          min="0"
          max="500"
          value={priceRange}
          onChange={handlePriceChange}
          className="w-full"
        />
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showInStock}
            onChange={handleStockChange}
            className="text-blue-600"
          />
          <span className="text-gray-600">In Stock Only</span>
        </label>
      </div>
    </div>
  )
}

export default FilterSidebar