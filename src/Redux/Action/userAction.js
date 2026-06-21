import { api } from '../../services/api';
import { 
  setUserLoading, 
  setUsers, 
  toggleUserStatus, 
  setUserError 
} from '../Slice/userSlice';

export const fetchUsers = () => async (dispatch) => {
  dispatch(setUserLoading(true));
  try {
    const token = localStorage.getItem('token');
    console.log('Token:', token);
    
    const data = await api.getAllUsers(token);
    console.log('API Response:', data);
    console.log('Is data array?', Array.isArray(data));
    
    // Ensure data is an array
    const usersArray = Array.isArray(data) ? data : [];
    console.log('Users array:', usersArray);
    
    // Filter out admin users
    const nonAdminUsers = usersArray.filter(user => !user.isAdmin);
    console.log('Non-admin users:', nonAdminUsers);
    
    dispatch(setUsers(nonAdminUsers));
    return { success: true };
  } catch (error) {
    console.error('Fetch users error:', error);
    dispatch(setUserError(error.message || 'Failed to fetch users'));
    return { success: false, error: error.message };
  }
};

// Change user status (block/unblock)
export const changeUserStatus = (id, isActive) => async (dispatch) => {
  dispatch(setUserLoading(true));
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`http://localhost:3000/api/auth/users/${id}/status`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ isActive })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to update user status');
    }
    
    dispatch(toggleUserStatus({ id, isActive }));
    return { success: true };
  } catch (error) {
    console.error('Change status error:', error);
    dispatch(setUserError(error.message));
    return { success: false, error: error.message };
  }
};