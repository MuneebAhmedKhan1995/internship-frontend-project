// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// const API_URL = 'http://localhost:3000/api';

// // Get all categories
// export const fetchCategories = createAsyncThunk(
//   'categories/fetchCategories',
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await fetch(`${API_URL}/categories`);
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Failed to fetch categories');
//       }
      
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// // Create category with image
// export const createCategory = createAsyncThunk(
//   'categories/createCategory',
//   async (categoryData, { rejectWithValue }) => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/categories`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//         body: categoryData
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Failed to create category');
//       }
      
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// // Update category
// export const updateCategory = createAsyncThunk(
//   'categories/updateCategory',
//   async ({ id, categoryData }, { rejectWithValue }) => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/categories/${id}`, {
//         method: 'PUT',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//         body: categoryData
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Failed to update category');
//       }
      
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// // Delete category
// export const removeCategory = createAsyncThunk(
//   'categories/removeCategory',
//   async (id, { rejectWithValue }) => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_URL}/categories/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
      
//       const data = await response.json();
      
//       if (!response.ok) {
//         throw new Error(data.message || 'Failed to delete category');
//       }
      
//       return id;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// const categorySlice = createSlice({
//   name: 'categories',
//   initialState: {
//     categories: [],
//     loading: false,
//     error: null
//   },
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch categories
//       .addCase(fetchCategories.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchCategories.fulfilled, (state, action) => {
//         state.loading = false;
//         state.categories = action.payload;
//       })
//       .addCase(fetchCategories.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to fetch categories';
//       })
//       // Create category
//       .addCase(createCategory.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(createCategory.fulfilled, (state, action) => {
//         state.loading = false;
//         state.categories.unshift(action.payload);
//       })
//       .addCase(createCategory.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to create category';
//       })
//       // Update category
//       .addCase(updateCategory.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(updateCategory.fulfilled, (state, action) => {
//         state.loading = false;
//         const index = state.categories.findIndex(c => c._id === action.payload._id);
//         if (index !== -1) {
//           state.categories[index] = action.payload;
//         }
//       })
//       .addCase(updateCategory.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to update category';
//       })
//       // Delete category
//       .addCase(removeCategory.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(removeCategory.fulfilled, (state, action) => {
//         state.loading = false;
//         state.categories = state.categories.filter(c => c._id !== action.payload);
//       })
//       .addCase(removeCategory.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || 'Failed to delete category';
//       });
//   }
// });

// export const { clearError } = categorySlice.actions;
// export default categorySlice.reducer;








import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3000/api';

// Get all categories
export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/categories`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch categories');
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Create category with image
export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (categoryData, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: categoryData
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create category');
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Delete category
export const removeCategory = createAsyncThunk(
  'categories/removeCategory',
  async (id, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete category');
      }
      
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const categorySlice = createSlice({
  name: 'categories',
  initialState: {
    categories: [],
    loading: false,
    error: null
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch categories';
      })
      // Create category
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.unshift(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to create category';
      })
      // Delete category
      .addCase(removeCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = state.categories.filter(c => c._id !== action.payload);
      })
      .addCase(removeCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete category';
      });
  }
});

export const { clearError } = categorySlice.actions;
export default categorySlice.reducer;