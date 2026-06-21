import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Package, ShoppingCart, Users, LayoutDashboard } from 'lucide-react';
import { fetchProducts } from '../../Redux/Action/productAction';
import { fetchOrders } from '../../Redux/Action/orderAction';
import { fetchUsers } from '../../Redux/Action/userAction';

const DashboardStats = () => {
  const dispatch = useDispatch();
  const { products } = useSelector(state => state.products);
  const { orders } = useSelector(state => state.orders);
  const { users } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchOrders());
    dispatch(fetchUsers());
  }, [dispatch]);

  const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  const stats = [
    { title: 'Total Products', value: products.length, icon: Package, color: 'bg-blue-500' },
    { title: 'Total Orders', value: orders.length, icon: ShoppingCart, color: 'bg-green-500' },
    { title: 'Total Users', value: users.length, icon: Users, color: 'bg-purple-500' },
    { title: 'Revenue', value: `$${revenue}`, icon: LayoutDashboard, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardStats;