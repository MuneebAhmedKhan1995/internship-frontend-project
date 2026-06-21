import { api } from '../../services/api';
import { setLoading, setProducts, addProduct, updateProduct, deleteProduct, setError } from '../Slice/productSlice';

export const fetchProducts = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await api.getProducts();
    dispatch(setProducts(data));
  } catch (error) {
    dispatch(setError(error.message));
  }
};

export const createProduct = (product) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await api.addProduct(product);
    dispatch(addProduct(data));
    return { success: true };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false };
  }
};

export const editProduct = (id, product) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await api.updateProduct(id, product);
    dispatch(updateProduct(data));
    return { success: true };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false };
  }
};

export const removeProduct = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    await api.deleteProduct(id);
    dispatch(deleteProduct(id));
    return { success: true };
  } catch (error) {
    dispatch(setError(error.message));
    return { success: false };
  }
};