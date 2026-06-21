// import { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { Edit, Trash2, Search } from 'lucide-react';
// import { fetchProducts, deleteProduct } from '../../Redux/Slice/productSlice';
// import { fetchCategories } from '../../Redux/Slice/categorySlice';
// import EditProductModal from './EditProductModal';

// const ProductsList = () => {
//   const dispatch = useDispatch();
//   const { products, loading, error } = useSelector(state => state.products);
//   const { categories } = useSelector(state => state.categories);
//   const [search, setSearch] = useState('');
//   const [editingProduct, setEditingProduct] = useState(null);

//   useEffect(() => {
//     dispatch(fetchProducts());
//     dispatch(fetchCategories());
//   }, [dispatch]);

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this product?')) {
//       const result = await dispatch(deleteProduct(id));
//       if (!result.error) {
//         // Refresh products after deletion
//         dispatch(fetchProducts());
//       } else {
//         alert('Failed to delete product: ' + result.payload);
//       }
//     }
//   };

//   // Get category name by ID
//   const getCategoryName = (categoryId) => {
//     const category = categories.find(cat => cat._id === categoryId);
//     return category ? category.name : 'Unknown';
//   };

//   // Filter products based on search
//   const filteredProducts = products.filter(product => 
//     product.name?.toLowerCase().includes(search.toLowerCase()) ||
//     product.description?.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading && products.length === 0) {
//     return (
//       <div className="bg-white rounded-lg shadow p-8">
//         <div className="text-center py-10">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading products...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-white rounded-lg shadow p-8">
//         <div className="text-center py-10 text-red-600">
//           <p>Error: {error}</p>
//           <button 
//             onClick={() => dispatch(fetchProducts())}
//             className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-lg shadow">
//       <div className="p-4 border-b flex justify-between items-center flex-wrap gap-4">
//         <h2 className="text-xl font-bold">Products List</h2>
//         <div className="relative">
//           <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//           <input 
//             type="text" 
//             placeholder="Search products..." 
//             value={search} 
//             onChange={(e) => setSearch(e.target.value)} 
//             className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
//           />
//         </div>
//       </div>
      
//       {filteredProducts.length === 0 ? (
//         <div className="text-center py-10 text-gray-500">
//           {search ? 'No products found matching your search' : 'No products available'}
//         </div>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Image</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredProducts.map((product) => (
//                 <tr key={product._id} className="border-t hover:bg-gray-50 transition-colors">
//                   <td className="px-4 py-3">
//                     {product.imageUrl ? (
//                       <img 
//                         src={product.imageUrl} 
//                         alt={product.name} 
//                         className="w-10 h-10 object-cover rounded"
//                       />
//                     ) : (
//                       <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
//                         No img
//                       </div>
//                     )}
//                   </td>
//                   <td className="px-4 py-3 font-medium">{product.name}</td>
//                   <td className="px-4 py-3 text-green-600 font-semibold">${parseFloat(product.price).toFixed(2)}</td>
//                   <td className="px-4 py-3">
//                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
//                       product.stock > 10 ? 'bg-green-100 text-green-800' : 
//                       product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
//                       'bg-red-100 text-red-800'
//                     }`}>
//                       {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3">
//                     <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
//                       {getCategoryName(product.category)}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3 space-x-2">
//                     <button 
//                       onClick={() => setEditingProduct(product)} 
//                       className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
//                       title="Edit product"
//                     >
//                       <Edit size={18} />
//                     </button>
//                     <button 
//                       onClick={() => handleDelete(product._id)} 
//                       className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
//                       title="Delete product"
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
      
//       {editingProduct && (
//         <EditProductModal 
//           product={editingProduct} 
//           onClose={() => setEditingProduct(null)} 
//         />
//       )}
//     </div>
//   );
// };

// export default ProductsList;











import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Edit, Trash2, Search } from 'lucide-react';
import { fetchProducts, deleteProduct } from '../../Redux/Slice/productSlice';
import { fetchCategories } from '../../Redux/Slice/categorySlice';
import EditProductModal from './EditProductModal';

const ProductsList = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(state => state.products);
  const { categories, loading: categoriesLoading } = useSelector(state => state.categories);
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  // Debug: Check what we're getting
  useEffect(() => {
    console.log('Products received:', products);
    console.log('Categories received:', categories);
    if (products.length > 0) {
      console.log('First product category field:', products[0].category);
    }
  }, [products, categories]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const result = await dispatch(deleteProduct(id));
      if (!result.error) {
        dispatch(fetchProducts());
      } else {
        alert('Failed to delete product: ' + result.payload);
      }
    }
  };

  // Improved getCategoryName function
  const getCategoryName = (categoryField) => {
    // Case 1: Category is already populated (object with name)
    if (categoryField && typeof categoryField === 'object' && categoryField.name) {
      return categoryField.name;
    }
    
    // Case 2: Category is just an ID (string)
    if (categoryField && typeof categoryField === 'string') {
      const category = categories.find(cat => cat._id === categoryField);
      return category ? category.name : 'Unknown';
    }
    
    // Case 3: Category is an ObjectId object
    if (categoryField && categoryField._id) {
      const category = categories.find(cat => cat._id === categoryField._id);
      return category ? category.name : 'Unknown';
    }
    
    return 'Unknown';
  };

  const filteredProducts = products.filter(product => 
    product.name?.toLowerCase().includes(search.toLowerCase()) ||
    product.description?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && products.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-8">
        <div className="text-center py-10 text-red-600">
          <p>Error: {error}</p>
          <button 
            onClick={() => dispatch(fetchProducts())}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 border-b flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-xl font-bold">Products List</h2>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
        </div>
      </div>
      
      {categoriesLoading && <div className="text-center py-2 text-sm text-gray-500">Loading categories...</div>}
      
      {filteredProducts.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          {search ? 'No products found matching your search' : 'No products available'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Image</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id} className="border-t hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    {product.imageUrl ? (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="w-10 h-10 object-cover rounded"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
                        No img
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-green-600 font-semibold">${parseFloat(product.price).toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      product.stock > 10 ? 'bg-green-100 text-green-800' : 
                      product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {getCategoryName(product.category)}
                    </span>
                  </td>
                  <td className="px-4 py-3 space-x-2">
                    <button 
                      onClick={() => setEditingProduct(product)} 
                      className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                      title="Edit product"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product._id)} 
                      className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                      title="Delete product"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {editingProduct && (
        <EditProductModal 
          product={editingProduct} 
          onClose={() => setEditingProduct(null)} 
        />
      )}
    </div>
  );
};

export default ProductsList;


