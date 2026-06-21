// // store/authSlice.js
// import { createSlice } from '@reduxjs/toolkit'

// const initialState = {
//   user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
//   isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
//   loading: false,
//   error: null
// }

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     loginStart: (state) => {
//       state.loading = true
//       state.error = null
//     },
//     loginSuccess: (state, action) => {
//       state.loading = false
//       state.isAuthenticated = true
//       state.user = action.payload
//       state.error = null
//       localStorage.setItem('user', JSON.stringify(action.payload))
//       localStorage.setItem('isAuthenticated', 'true')
//     },
//     loginFailure: (state, action) => {
//       state.loading = false
//       state.error = action.payload
//     },
//     registerStart: (state) => {
//       state.loading = true
//       state.error = null
//     },
//     registerSuccess: (state, action) => {
//       state.loading = false
//       state.isAuthenticated = true
//       state.user = action.payload
//       state.error = null
//       localStorage.setItem('user', JSON.stringify(action.payload))
//       localStorage.setItem('isAuthenticated', 'true')
//     },
//     registerFailure: (state, action) => {
//       state.loading = false
//       state.error = action.payload
//     },
//     logout: (state) => {
//       state.user = null
//       state.isAuthenticated = false
//       state.error = null
//       localStorage.removeItem('user')
//       localStorage.removeItem('isAuthenticated')
//     },
//     clearError: (state) => {
//       state.error = null
//     }
//   }
// })

// export const {
//   loginStart,
//   loginSuccess,
//   loginFailure,
//   registerStart,
//   registerSuccess,
//   registerFailure,
//   logout,
//   clearError
// } = authSlice.actions

// export default authSlice.reducer








// Redux/Slice/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Start loading
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    
    // Auth success (login/register)
    authSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
      
      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('isAuthenticated', 'true');
    },
    
    // Auth failure
    authFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },
    
    // Logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      
      // Clear localStorage
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      localStorage.removeItem('isAuthenticated');
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Update user
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('user', JSON.stringify(state.user));
    }
  }
});

export const {
  authStart,
  authSuccess,
  authFailure,
  logout,
  clearError,
  updateUser
} = authSlice.actions;

export default authSlice.reducer;