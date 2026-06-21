

import { createSlice } from '@reduxjs/toolkit'

// Load cart from localStorage with error handling
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart)
      return Array.isArray(parsedCart) ? parsedCart : []
    }
    return []
  } catch (error) {
    console.error('Error loading cart from localStorage:', error)
    return []
  }
}

// Save cart to localStorage
const saveCartToStorage = (items) => {
  try {
    localStorage.setItem('cart', JSON.stringify(items))
  } catch (error) {
    console.error('Error saving cart to localStorage:', error)
  }
}

const initialState = {
  items: loadCartFromStorage(),
  loading: false,
  error: null
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, image, description } = action.payload
      
      // Check if product already exists in cart
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem) {
        // Increase quantity if exists
        existingItem.quantity = (existingItem.quantity || 1) + 1
      } else {
        // Add new item with quantity 1
        state.items.push({
          id,
          name,
          price,
          image: image || 'https://via.placeholder.com/100x100?text=Product',
          description: description || '',
          quantity: 1
        })
      }
      
      // Save to localStorage
      saveCartToStorage(state.items)
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      saveCartToStorage(state.items)
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find(item => item.id === id)
      
      if (item) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or less
          state.items = state.items.filter(item => item.id !== id)
        } else {
          item.quantity = quantity
        }
        saveCartToStorage(state.items)
      }
    },
    
    incrementQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload)
      if (item) {
        item.quantity = (item.quantity || 1) + 1
        saveCartToStorage(state.items)
      }
    },
    
    decrementQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload)
      if (item) {
        if (item.quantity <= 1) {
          // Remove item if quantity becomes 0
          state.items = state.items.filter(item => item.id !== action.payload)
        } else {
          item.quantity -= 1
        }
        saveCartToStorage(state.items)
      }
    },
    
    clearCart: (state) => {
      state.items = []
      saveCartToStorage(state.items)
    }
  }
})

// Export actions
export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  incrementQuantity,
  decrementQuantity,
  clearCart 
} = cartSlice.actions

// Selectors
export const selectCartItems = (state) => state.cart?.items || []
export const selectCartTotal = (state) => {
  const items = state.cart?.items || []
  return items.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0)
}
export const selectCartItemCount = (state) => {
  const items = state.cart?.items || []
  return items.reduce((count, item) => count + (item.quantity || 1), 0)
}

export default cartSlice.reducer