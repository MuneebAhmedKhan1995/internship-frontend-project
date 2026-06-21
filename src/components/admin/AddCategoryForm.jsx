import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Upload, X, Plus } from 'lucide-react';
import { fetchCategories, createCategory, removeCategory } from '../../Redux/Slice/categorySlice';

const AddCategoryForm = () => {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector(state => state.categories);
  
  const [categoryName, setCategoryName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setMessage('❌ Image size should be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        setMessage('❌ Please upload an image file');
        return;
      }
      
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setMessage('');
    }
  };

  // Description character limit (100 characters)
  const handleDescriptionChange = (e) => {
    const text = e.target.value;
    if (text.length <= 100) {
      setDescription(text);
    } else {
      setMessage('❌ Description cannot exceed 100 characters');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
    
  //   if (!categoryName.trim()) {
  //     setMessage('❌ Please enter category name');
  //     return;
  //   }
    
  //   if (!image) {
  //     setMessage('❌ Please select a category image');
  //     return;
  //   }
    
  //   const formData = new FormData();
  //   formData.append('name', categoryName);
  //   formData.append('description', description);
  //   formData.append('image', image);
    
  //   const result = await dispatch(createCategory(formData));
    
  //   if (!result.error) {
  //     setMessage('✅ Category added successfully!');
  //     setCategoryName('');
  //     setDescription('');
  //     setImage(null);
  //     setImagePreview('');
  //     setShowForm(false);
  //     setTimeout(() => setMessage(''), 3000);
  //   } else {
  //     setMessage(`❌ ${result.payload || 'Failed to add category'}`);
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!productName.trim()) {
    setMessage('❌ Please enter product name');
    return;
  }
  
  if (!productDescription.trim()) {
    setMessage('❌ Please enter product description');
    return;
  }
  
  if (!productPrice || productPrice <= 0) {
    setMessage('❌ Please enter a valid price');
    return;
  }
  
  if (!productStock || productStock < 0) {
    setMessage('❌ Please enter valid stock quantity');
    return;
  }
  
  if (!selectedCategory) {
    setMessage('❌ Please select a category');
    return;
  }
  
  if (productImages.length === 0) {
    setMessage('❌ Please upload at least one product image');
    return;
  }
  
  const formData = new FormData();
  formData.append('name', productName);
  formData.append('description', productDescription);
  formData.append('price', productPrice);
  formData.append('stock', productStock);
  formData.append('category', selectedCategory);
  
  productImages.forEach(image => {
    formData.append('images', image);
  });
  
  const result = await dispatch(createProduct(formData));
  
  if (!result.error) {
    setMessage('✅ Product added successfully!');
    
    // Reset form
    setProductName('');
    setProductDescription('');
    setProductPrice('');
    setProductStock('');
    setSelectedCategory('');
    setProductImages([]);
    setImagePreviews([]);
    setExistingImages([]);
    
    // Redirect to all products page after 1 second
    setTimeout(() => {
      navigate('/all-products');
    }, 1000);
  } else {
    setMessage(`❌ ${result.payload || 'Failed to add product'}`);
  }
};

  const handleDelete = async (id, categoryName) => {
    if (window.confirm(`Delete category "${categoryName}"? This will also delete all products in this category.`)) {
      const result = await dispatch(removeCategory(id));
      if (!result.error) {
        setMessage('✅ Category deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(`❌ ${result.payload || 'Failed to delete category'}`);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header with Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Categories Management</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            Add New Category
          </button>
        )}
      </div>
      
      {/* Message Display */}
      {message && (
        <div className={`p-3 rounded mb-4 ${message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      
      {error && <div className="p-3 rounded mb-4 bg-red-100 text-red-700">{error}</div>}
      
      {/* Add Category Form - Toggleable */}
      {showForm && (
        <div className="mb-8 border rounded-lg p-6 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Add New Category</h3>
            <button
              onClick={() => {
                setShowForm(false);
                setCategoryName('');
                setDescription('');
                setImage(null);
                setImagePreview('');
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g., Electronics, Clothing, Books"
                required
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-gray-400 text-xs">(max 100 characters)</span>
              </label>
              <textarea
                value={description}
                onChange={handleDescriptionChange}
                placeholder="Category description (optional)"
                rows="2"
                maxLength="100"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="text-right text-xs text-gray-400 mt-1">
                {description.length}/100 characters
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Image <span className="text-red-500">*</span>
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-blue-500 transition-colors">
                <div className="space-y-1 text-center">
                  {imagePreview ? (
                    <div className="relative inline-block">
                      <img src={imagePreview} alt="Preview" className="h-32 w-32 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => {
                          setImage(null);
                          setImagePreview('');
                        }}
                        className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="flex text-sm text-gray-600">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                          <span>Upload an image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="sr-only"
                            required
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Adding Category...' : 'Add Category'}
            </button>
          </form>
        </div>
      )}
      
      {/* Categories List */}
      <div>
        <h3 className="text-xl font-semibold mb-4">
          Existing Categories 
          <span className="text-sm text-gray-500 ml-2">({categories.length} total)</span>
        </h3>
        
        {categories.length === 0 ? (
          <div className="text-center py-10 text-gray-500 border-2 border-dashed rounded-lg">
            <p>No categories yet. Click "Add New Category" to create your first category!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div key={cat._id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
                <div className="flex items-start gap-3">
                  {/* Category Image */}
                  {cat.imageUrl ? (
                    <img 
                      src={cat.imageUrl} 
                      alt={cat.name} 
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                      No img
                    </div>
                  )}
                  
                  {/* Category Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-gray-800 text-lg">{cat.name}</h4>
                      <button
                        onClick={() => handleDelete(cat._id, cat.name)}
                        className="text-red-600 hover:text-red-800 p-1 rounded-lg hover:bg-red-50 transition-colors"
                        title="Delete category"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    {cat.description && (
                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{cat.description}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">
                      Added: {new Date(cat.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddCategoryForm;