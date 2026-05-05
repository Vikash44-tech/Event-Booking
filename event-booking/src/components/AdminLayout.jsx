import React from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, Ticket, Users, 
  Calendar, Shield, ChevronRight,
  Home, LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const AdminLayout = () => {
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Bookings', path: '/admin/bookings', icon: Ticket },
    { name: 'Events', path: '/admin/events', icon: Calendar },
    { name: 'Users', path: '/admin/users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col fixed inset-y-0 left-0">
        <div className="p-8">
          <div className="flex items-center gap-3 text-primary-600 font-bold mb-8">
            <div className="bg-primary-600 p-2 rounded-xl">
              <Shield className="text-white w-5 h-5" />
            </div>
            <span className="text-xl tracking-tight">AdminHub</span>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => cn(
                  "flex items-center justify-between p-4 rounded-2xl font-bold transition-all group",
                  isActive 
                    ? "bg-primary-50 text-primary-600 shadow-sm" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </div>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-50">
          <Link to="/" className="flex items-center gap-3 p-4 text-slate-500 font-bold hover:text-primary-600 transition-colors mb-2">
            <Home className="w-5 h-5" />
            Main Website
          </Link>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 p-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72">
        <div className="p-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
