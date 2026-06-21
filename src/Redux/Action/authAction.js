// Redux/Actions/authActions.js
import { api } from '../../services/api';
import {
  authStart,
  authSuccess,
  authFailure,
  logout as logoutAction,
  clearError,
  updateUser
} from '../Slice/authSlice';

// Register User
export const registerUser = (userData) => async (dispatch) => {
  try {
    dispatch(authStart());
    
    const response = await api.register({
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password,
      confirmPassword: userData.confirmPassword
    });
    
    if (response.success) {
      dispatch(authSuccess({
        user: response.data,
        token: response.token
      }));
      return { success: true, data: response.data };
    } else {
      dispatch(authFailure(response.message || 'Registration failed'));
      return { success: false, error: response.message };
    }
  } catch (error) {
    dispatch(authFailure(error.message || 'Registration failed. Please try again.'));
    return { success: false, error: error.message };
  }
};

// Login User
export const loginUser = (email, password) => async (dispatch) => {
  try {
    dispatch(authStart());
    
    const response = await api.login(email, password);
    
    if (response.success) {
      dispatch(authSuccess({
        user: response.data,
        token: response.token
      }));
      return { success: true, data: response.data };
    } else {
      dispatch(authFailure(response.message || 'Login failed'));
      return { success: false, error: response.message };
    }
  } catch (error) {
    dispatch(authFailure(error.message || 'Login failed. Please try again.'));
    return { success: false, error: error.message };
  }
};

// Admin Login
export const adminLoginUser = (email, password) => async (dispatch) => {
  try {
    dispatch(authStart());
    
    const response = await api.adminLogin(email, password);
    
    if (response.success) {
      dispatch(authSuccess({
        user: response.data,
        token: response.token
      }));
      return { success: true, data: response.data };
    } else {
      dispatch(authFailure(response.message || 'Admin login failed'));
      return { success: false, error: response.message };
    }
  } catch (error) {
    dispatch(authFailure(error.message || 'Admin login failed. Please try again.'));
    return { success: false, error: error.message };
  }
};

// Logout User
export const logoutUser = () => async (dispatch) => {
  try {
    await api.logout();
    dispatch(logoutAction());
    return { success: true };
  } catch (error) {
    console.error('Logout API error:', error);
    // Still logout locally even if API fails
    dispatch(logoutAction());
    return { success: false, error: error.message };
  }
};

// Get Current User
export const getCurrentUser = () => async (dispatch, getState) => {
  try {
    const { token } = getState().auth;
    
    if (!token) {
      return { success: false, error: 'No token found' };
    }
    
    const response = await api.getCurrentUser(token);
    
    if (response.success) {
      dispatch(updateUser(response.data));
      return { success: true, data: response.data };
    } else {
      return { success: false, error: response.message };
    }
  } catch (error) {
    console.error('Get current user error:', error);
    return { success: false, error: error.message };
  }
};

// Get All Users (Admin only)
export const getAllUsers = () => async (dispatch, getState) => {
  try {
    const { token } = getState().auth;
    
    if (!token) {
      return { success: false, error: 'No token found' };
    }
    
    const response = await api.getAllUsers(token);
    
    if (response.success) {
      return { success: true, data: response.data };
    } else {
      return { success: false, error: response.message };
    }
  } catch (error) {
    console.error('Get all users error:', error);
    return { success: false, error: error.message };
  }
};

// Clear Error
export const clearAuthError = () => (dispatch) => {
  dispatch(clearError());
};

// Check Authentication Status
export const checkAuthStatus = () => (dispatch, getState) => {
  const { isAuthenticated, token } = getState().auth;
  
  if (isAuthenticated && token) {
    // Verify token with backend
    dispatch(getCurrentUser());
    return true;
  }
  return false;
};