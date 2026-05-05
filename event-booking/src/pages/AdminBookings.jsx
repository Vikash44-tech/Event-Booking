import React, { useState, useEffect } from 'react';
import { Search, Download, Calendar, User, Ticket } from 'lucide-react';
import api from '../api/api';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBookings = async () => {
    try {
      const res = await api.get('/admin/bookings');
      setBookings(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const filteredBookings = bookings.filter(b => 
    b.user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.event?.title || b.eventTitle || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-600"></div></div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">Transaction History</h1>
        <p className="text-slate-500">Monitor all ticket bookings and platform revenue.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <div className="relative w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" placeholder="Search bookings..."
              className="w-full pl-12 pr-6 py-3 rounded-xl bg-slate-50 border-none outline-none focus:ring-2 ring-primary-500/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 text-primary-600 font-bold hover:bg-primary-50 px-4 py-2 rounded-xl transition-colors">
            <Download className="w-5 h-5" /> Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Customer</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Experience</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Date</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Quantity</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredBookings.map(booking => (
                <tr key={booking._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-extrabold text-slate-900">{booking.user?.fullName}</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest">{booking.user?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-bold text-slate-700">
                    {booking.event?.title || booking.eventTitle || 'Event Expired'}
                  </td>
                  <td className="px-8 py-6 text-sm text-slate-500">
                    {new Date(booking.bookedAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase">
                      {booking.tickets} Tickets
                    </span>
                  </td>
                  <td className="px-8 py-6 font-black text-primary-600 text-lg">
                    ₹{booking.totalAmount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
