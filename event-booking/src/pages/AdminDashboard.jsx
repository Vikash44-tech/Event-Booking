import React, { useState, useEffect } from 'react';
import { 
  Users, Ticket, Calendar, DollarSign, 
  TrendingUp, ArrowUpRight, Clock,
  ChevronRight, ArrowRight
} from 'lucide-react';
import api from '../api/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    events: 0,
    revenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [u, b, e] = await Promise.all([
          api.get('/admin/users'),
          api.get('/admin/bookings'),
          api.get('/admin/events')
        ]);
        
        setStats({
          users: u.data.data.length,
          bookings: b.data.data.length,
          events: e.data.data.length,
          revenue: b.data.data.reduce((s, curr) => s + curr.totalAmount, 0)
        });
        setRecentBookings(b.data.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-600"></div></div>;

  const statCards = [
    { label: 'Total Revenue', value: `₹${stats.revenue}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Users', value: stats.users, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Ticket Sales', value: stats.bookings, icon: Ticket, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Live Events', value: stats.events, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
        <p className="text-slate-500 mt-2 text-lg">Good morning, Admin. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {statCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 hover:shadow-2xl transition-all group"
          >
            <div className={`w-14 h-14 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <card.icon className="w-7 h-7" />
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-1">{card.label}</p>
            <h3 className="text-3xl font-black text-slate-900">{card.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-4">
            <h3 className="text-2xl font-bold text-slate-900">Recent Sales</h3>
            <Link to="/admin/bookings" className="text-primary-600 font-bold flex items-center gap-2 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
              <tbody className="divide-y divide-slate-50">
                {recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-900">{booking.user?.fullName}</div>
                      <div className="text-xs text-slate-400">{booking.user?.email}</div>
                    </td>
                    <td className="px-8 py-6 font-medium text-slate-700">
                      {booking.event?.title || booking.eventTitle}
                    </td>
                    <td className="px-8 py-6 text-right font-black text-primary-600">
                      ₹{booking.totalAmount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 px-4">Quick Links</h3>
          <div className="grid gap-4">
            <Link to="/admin/events" className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex flex-col gap-4 group hover:bg-slate-800 transition-all">
              <Calendar className="w-8 h-8 text-primary-400" />
              <div>
                <div className="font-bold text-xl">Create Event</div>
                <p className="text-slate-400 text-sm mt-1">Host a new platform experience</p>
              </div>
              <ChevronRight className="w-6 h-6 self-end opacity-0 group-hover:opacity-100 transition-all" />
            </Link>
            <div className="bg-primary-600 p-8 rounded-[2.5rem] text-white flex flex-col gap-4 group hover:bg-primary-700 transition-all cursor-pointer">
              <TrendingUp className="w-8 h-8 text-primary-200" />
              <div>
                <div className="font-bold text-xl">Sales Report</div>
                <p className="text-primary-100 text-sm mt-1">Generate quarterly insights</p>
              </div>
              <ArrowUpRight className="w-6 h-6 self-end opacity-0 group-hover:opacity-100 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
