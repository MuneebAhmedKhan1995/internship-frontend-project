// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   users: [],
//   loading: false,
//   error: null
// };

// const userSlice = createSlice({
//   name: 'users',
//   initialState,
//   reducers: {
//     setUserLoading: (state, action) => {
//       state.loading = action.payload;
//     },
//     setUsers: (state, action) => {
//       state.users = action.payload;
//       state.loading = false;
//       state.error = null;
//     },
//     toggleUserStatus: (state, action) => {
//       const { id, isActive } = action.payload;
//       const index = state.users.findIndex(user => user._id === id);
//       if (index !== -1) {
//         state.users[index].isActive = isActive;
//       }
//       state.loading = false;
//     },
//     setUserError: (state, action) => {
//       state.error = action.payload;
//       state.loading = false;
//     },
//     clearUserError: (state) => {
//       state.error = null;
//     }
//   }
// });

// export const { 
//   setUserLoading, 
//   setUsers, 
//   toggleUserStatus, 
//   setUserError, 
//   clearUserError 
// } = userSlice.actions;

// export default userSlice.reducer;




import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],  // Make sure this is an array
  loading: false,
  error: null
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUserLoading: (state, action) => {
      state.loading = action.payload;
    },
    setUsers: (state, action) => {
      // Ensure action.payload is an array
      state.users = Array.isArray(action.payload) ? action.payload : [];
      state.loading = false;
      state.error = null;
    },
    toggleUserStatus: (state, action) => {
      const { id, isActive } = action.payload;
      if (Array.isArray(state.users)) {
        const index = state.users.findIndex(user => user._id === id);
        if (index !== -1) {
          state.users[index].isActive = isActive;
        }
      }
      state.loading = false;
    },
    setUserError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearUserError: (state) => {
      state.error = null;
    }
  }
});

export const { 
  setUserLoading, 
  setUsers, 
  toggleUserStatus, 
  setUserError, 
  clearUserError 
} = userSlice.actions;

export default userSlice.reducer;