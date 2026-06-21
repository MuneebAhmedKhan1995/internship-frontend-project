import { LayoutDashboard, Package, PlusCircle, Tags, ShoppingCart, Users, LogOut, Menu, X } from 'lucide-react';

const AdminSidebar = ({ sidebarOpen, setSidebarOpen, activeTab, setActiveTab, handleLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'add-product', label: 'Add Product', icon: PlusCircle },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'add-category', label: 'Categories', icon: Tags },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'users', label: 'Users', icon: Users },
  ];

  return (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h1 className={`font-bold text-xl ${!sidebarOpen && 'hidden'}`}>Admin Panel</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 rounded hover:bg-gray-800">
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="flex-1 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors ${
                activeTab === item.id ? 'bg-gray-800 text-white border-l-4 border-blue-500' : ''
              }`}
            >
              <Icon size={20} />
              <span className={`ml-3 ${!sidebarOpen && 'hidden'}`}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-gray-300 hover:bg-red-600 hover:text-white rounded transition-colors">
          <LogOut size={20} />
          <span className={`ml-3 ${!sidebarOpen && 'hidden'}`}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;