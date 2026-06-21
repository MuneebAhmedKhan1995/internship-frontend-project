import { api } from '../../services/api';
import { 
  setLoading, 
  setCategories, 
  addCategory, 
  updateCategory, 
  deleteCategory, 
  setError 
} from '../Slice/categorySlice';

export const fetchCategories = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await api.getCategories();
    dispatch(setCategories(data));
    return { success: true };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false };
  }
};

export const createCategory = (categoryData) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const token = localStorage.getItem('token');
    const data = await api.addCategory(categoryData, token);
    dispatch(addCategory(data));
    return { success: true, data };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false, error: error.message };
  }
};

export const updateCategory = (id, categoryData) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const token = localStorage.getItem('token');
    const data = await api.updateCategory(id, categoryData, token);
    dispatch(updateCategory(data));
    return { success: true, data };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false, error: error.message };
  }
};

export const removeCategory = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const token = localStorage.getItem('token');
    await api.deleteCategory(id, token);
    dispatch(deleteCategory(id));
    return { success: true };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false, error: error.message };
  }
};