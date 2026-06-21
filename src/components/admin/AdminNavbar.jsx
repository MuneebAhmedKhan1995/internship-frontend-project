const AdminNavbar = ({ activeLabel, user }) => {
  return (
    <div className="bg-white shadow-sm px-6 py-3 flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800">{activeLabel}</h2>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">{user?.fullName || 'Admin'}</span>
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
          {user?.fullName?.charAt(0) || 'A'}
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;