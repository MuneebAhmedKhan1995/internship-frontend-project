import { api } from '../../services/api';
import { setOrderLoading, setOrders, updateOrderStatus, setOrderError } from '../Slice/orderSlice';

export const fetchOrders = () => async (dispatch) => {
  dispatch(setOrderLoading(true));
  try {
    const token = localStorage.getItem('token');
    const data = await api.getOrders(token);
    dispatch(setOrders(data));
  } catch (error) {
    dispatch(setOrderError(error.message));
  }
};

export const createOrder = (orderData) => async (dispatch) => {
  dispatch(setOrderLoading(true));
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:3000/api/orders/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create order');
    }
    
    dispatch(setOrderLoading(false));
    return { success: true, order: data.order };
  } catch (error) {
    dispatch(setOrderError(error.message));
    return { success: false, error: error.message };
  }
};

export const createPaymentIntent = (amount) => async (dispatch) => {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:3000/api/orders/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ amount })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create payment intent');
    }
    
    return { success: true, clientSecret: data.clientSecret, paymentIntentId: data.paymentIntentId };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const createStripeOrder = (orderData) => async (dispatch) => {
  dispatch(setOrderLoading(true));
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('http://localhost:3000/api/orders/create-stripe-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create order');
    }
    
    dispatch(setOrderLoading(false));
    return { success: true, order: data.order };
  } catch (error) {
    dispatch(setOrderError(error.message));
    return { success: false, error: error.message };
  }
};

export const changeOrderStatus = (id, status) => async (dispatch) => {
  dispatch(setOrderLoading(true));
  try {
    const token = localStorage.getItem('token');
    const data = await api.updateOrderStatus(id, status, token);
    dispatch(updateOrderStatus(data));
    return { success: true };
  } catch (error) {
    dispatch(setOrderError(error.message));
    return { success: false };
  }
};

// Fetch all orders (admin only)
export const fetchAllOrders = () => async (dispatch) => {
  dispatch(setOrderLoading(true));
  try {
    const token = localStorage.getItem('token');
    const data = await api.getAllOrders(token);
    dispatch(setOrders(data));
  } catch (error) {
    dispatch(setOrderError(error.message));
  }
};