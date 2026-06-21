// const API_BASE_URL = 'https://internship-backend-project.vercel.app'; // Change to 5000 for backend

// export const api = {
//   // Register user
//   register: async (userData) => {
//     const response = await fetch(`${API_BASE_URL}/auth/register`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(userData),
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Registration failed');
//     }
    
//     return response.json();
//   },

//   // Login user
//   login: async (email, password) => {
//     const response = await fetch(`${API_BASE_URL}/auth/login`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ email, password }),
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Login failed');
//     }
    
//     return response.json();
//   },

//   // Admin login
//   adminLogin: async (email, password) => {
//     const response = await fetch(`${API_BASE_URL}/auth/admin-login`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({ email, password }),
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Admin login failed');
//     }
    
//     return response.json();
//   },

//   // Logout
//   logout: async () => {
//     const response = await fetch(`${API_BASE_URL}/auth/logout`, {
//       method: 'POST',
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Logout failed');
//     }
    
//     return response.json();
//   },

//   // Get current user
//   getCurrentUser: async (token) => {
//     const response = await fetch(`${API_BASE_URL}/auth/me`, {
//       method: 'GET',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       },
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to get user');
//     }
    
//     return response.json();
//   },

//   // Get all users (admin only)
//   getAllUsers: async (token) => {
//     const response = await fetch(`${API_BASE_URL}/auth/users`, {
//       method: 'GET',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       },
//       credentials: 'include'
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to get users');
//     }
    
//     return response.json();
//   },

//   // ============ PRODUCTS API ============
  
//   // Get all products
//   getProducts: async (token) => {
//     const response = await fetch(`${API_BASE_URL}/products`, {
//       method: 'GET',
//       headers: {
//         'Authorization': `Bearer ${token || ''}`,
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to fetch products');
//     }
    
//     return response.json();
//   },

//   // Get single product
//   getProductById: async (id, token) => {
//     const response = await fetch(`${API_BASE_URL}/products/${id}`, {
//       method: 'GET',
//       headers: {
//         'Authorization': `Bearer ${token || ''}`,
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to fetch product');
//     }
    
//     return response.json();
//   },

//   // Add new product (with image)
//   addProduct: async (productData, token) => {
//     const response = await fetch(`${API_BASE_URL}/products`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//       body: productData
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to add product');
//     }
    
//     return response.json();
//   },

//   // Update product (with optional image)
//   updateProduct: async (id, productData, token) => {
//     const response = await fetch(`${API_BASE_URL}/products/${id}`, {
//       method: 'PUT',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//       body: productData
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to update product');
//     }
    
//     return response.json();
//   },

//   // Delete product
//   deleteProduct: async (id, token) => {
//     const response = await fetch(`${API_BASE_URL}/products/${id}`, {
//       method: 'DELETE',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to delete product');
//     }
    
//     return response.json();
//   },

//   // ============ CATEGORIES API ============
  
//   // Get all categories
//   getCategories: async () => {
//     const response = await fetch(`${API_BASE_URL}/categories`, {
//       method: 'GET',
//       headers: {
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to fetch categories');
//     }
    
//     return response.json();
//   },

//   // Get single category
//   getCategoryById: async (id) => {
//     const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
//       method: 'GET',
//       headers: {
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to fetch category');
//     }
    
//     return response.json();
//   },

//   // Add new category (with image)
//   addCategory: async (categoryData, token) => {
//     const response = await fetch(`${API_BASE_URL}/categories`, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//       body: categoryData
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to add category');
//     }
    
//     return response.json();
//   },

//   // Update category (with optional image)
//   updateCategory: async (id, categoryData, token) => {
//     const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
//       method: 'PUT',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//       },
//       body: categoryData
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to update category');
//     }
    
//     return response.json();
//   },

//   // Delete category
//   deleteCategory: async (id, token) => {
//     const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
//       method: 'DELETE',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json',
//       }
//     });
    
//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.message || 'Failed to delete category');
//     }
    
//     return response.json();
//   },


// // Add this inside your api object in api.js
// getOrders: async (token) => {
//     const response = await fetch(`${API_BASE_URL}/orders/my-orders`, {
//         method: 'GET',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//         }
//     });

//     if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.message || 'Failed to fetch orders');
//     }

//     return response.json();
// },

// getAllOrders: async (token) => {
//     const response = await fetch(`${API_BASE_URL}/orders/all-orders`, {  // ✅ Correct path
//         method: 'GET',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//         }
//     });

//     if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.message || 'Failed to fetch orders');
//     }

//     return response.json();
// },

// // Update order status (admin only)
// updateOrderStatus: async (id, status, token) => {
//     const response = await fetch(`${API_BASE_URL}/orders/${id}/status`, {
//         method: 'PUT',
//         headers: {
//             'Authorization': `Bearer ${token}`,
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ status })
//     });

//     if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.message || 'Failed to update order status');
//     }

//     return response.json();
// }
// }





const API_BASE_URL = 'https://internship-backend-project.vercel.app';

export const api = {
    // Register user
    register: async (userData) => {
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {  // ✅ Added /api
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Registration failed');
        }
        
        return response.json();
    },

    // Login user
    login: async (email, password) => {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {  // ✅ Added /api
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Login failed');
        }
        
        return response.json();
    },

    // Admin login
    adminLogin: async (email, password) => {
        const response = await fetch(`${API_BASE_URL}/api/auth/admin-login`, {  // ✅ Added /api
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Admin login failed');
        }
        
        return response.json();
    },

    // Logout
    logout: async () => {
        const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {  // ✅ Added /api
            method: 'POST',
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Logout failed');
        }
        
        return response.json();
    },

    // Get current user
    getCurrentUser: async (token) => {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to get user');
        }
        
        return response.json();
    },

    // Get all users (admin only)
    getAllUsers: async (token) => {
        const response = await fetch(`${API_BASE_URL}/api/auth/users`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to get users');
        }
        
        return response.json();
    },

    // ============ PRODUCTS API ============
    
    // Get all products
    getProducts: async (token) => {
        const response = await fetch(`${API_BASE_URL}/api/products`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token || ''}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch products');
        }
        
        return response.json();
    },

    // Get single product
    getProductById: async (id, token) => {
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token || ''}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch product');
        }
        
        return response.json();
    },

    // Add new product (with image)
    addProduct: async (productData, token) => {
        const response = await fetch(`${API_BASE_URL}/api/products`, {  // ✅ Added /api
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: productData,
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to add product');
        }
        
        return response.json();
    },

    // Update product (with optional image)
    updateProduct: async (id, productData, token) => {
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {  // ✅ Added /api
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: productData,
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update product');
        }
        
        return response.json();
    },

    // Delete product
    deleteProduct: async (id, token) => {
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {  // ✅ Added /api
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete product');
        }
        
        return response.json();
    },

    // ============ CATEGORIES API ============
    
    // Get all categories
    getCategories: async () => {
        const response = await fetch(`${API_BASE_URL}/api/categories`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch categories');
        }
        
        return response.json();
    },

    // Get single category
    getCategoryById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/api/categories/${id}`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch category');
        }
        
        return response.json();
    },

    // Add new category (with image)
    addCategory: async (categoryData, token) => {
        const response = await fetch(`${API_BASE_URL}/api/categories`, {  // ✅ Added /api
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: categoryData,
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to add category');
        }
        
        return response.json();
    },

    // Update category (with optional image)
    updateCategory: async (id, categoryData, token) => {
        const response = await fetch(`${API_BASE_URL}/api/categories/${id}`, {  // ✅ Added /api
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: categoryData,
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update category');
        }
        
        return response.json();
    },

    // Delete category
    deleteCategory: async (id, token) => {
        const response = await fetch(`${API_BASE_URL}/api/categories/${id}`, {  // ✅ Added /api
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to delete category');
        }
        
        return response.json();
    },

    // ============ ORDERS API ============
    
    // Get user's orders
    getOrders: async (token) => {
        const response = await fetch(`${API_BASE_URL}/api/orders/my-orders`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch orders');
        }

        return response.json();
    },

    // Get all orders (admin only)
    getAllOrders: async (token) => {
        const response = await fetch(`${API_BASE_URL}/api/orders/all-orders`, {  // ✅ Added /api
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to fetch orders');
        }

        return response.json();
    },

    // Update order status (admin only)
    updateOrderStatus: async (id, status, token) => {
        const response = await fetch(`${API_BASE_URL}/api/orders/${id}/status`, {  // ✅ Added /api
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to update order status');
        }

        return response.json();
    }
};

export default api;