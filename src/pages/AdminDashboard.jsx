import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminNavbar from '../components/admin/AdminNavbar';
import DashboardStats from '../components/admin/DashboardStats';
import AddProductForm from '../components/admin/AddProductForm';
import ProductsList from '../components/admin/ProductsList';
import AddCategoryForm from '../components/admin/AddCategoryForm';
import OrdersList from '../components/admin/OrdersList';
import UsersList from '../components/admin/UsersList';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, isAuthenticated, loading } = useSelector(state => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Auth state:', { user, isAuthenticated, loading });
    
    // Agar user nahi hai ya admin nahi hai to login pe bhejo
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
    if (!loading && isAuthenticated && user && !user.isAdmin) {
      navigate('/');
    }
  }, [user, isAuthenticated, loading, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload(); // Force reload to clear state
  };

  const tabLabels = {
    dashboard: 'Dashboard',
    'add-product': 'Add Product',
    products: 'Products',
    'add-category': 'Add Category',
    orders: 'Orders',
    users: 'Users'
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <DashboardStats />;
      case 'add-product': return <AddProductForm />;
      case 'products': return <ProductsList />;
      case 'add-category': return <AddCategoryForm />;
      case 'orders': return <OrdersList />;
      case 'users': return <UsersList />;
      default: return <DashboardStats />;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Agar user nahi hai to kuch mat dikhao
  if (!user || !user.isAdmin) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        handleLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminNavbar activeLabel={tabLabels[activeTab]} user={user} />
        <div className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;