// import { configureStore } from '@reduxjs/toolkit';
// import authReducer from '../Redux/Slice/authSlice';
// import productReducer from '../Redux/Slice/productSlice';
// import categoryReducer from '../Redux/Slice/categorySlice';
// import orderReducer from '../Redux/Slice/orderSlice';
// import userReducer from '../Redux/Slice/userSlice';

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     products: productReducer,
//     categories: categoryReducer,
//     orders: orderReducer,
//     users: userReducer
//   }
// });


import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../Redux/Slice/authSlice';
import productReducer from '../Redux/Slice/productSlice';
import categoryReducer from '../Redux/Slice/categorySlice';
import orderReducer from '../Redux/Slice/orderSlice';
import userReducer from '../Redux/Slice/userSlice';
import cartReducer from '../Redux/Slice/cartSlice';  // ADD THIS LINE

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    categories: categoryReducer,
    orders: orderReducer,
    users: userReducer,
    cart: cartReducer  // ADD THIS LINE
  }
});