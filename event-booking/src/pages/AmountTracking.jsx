import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ChevronLeft, TrendingUp, CreditCard, 
  Calendar, ArrowUpRight, DollarSign,
  PieChart, BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';

const AmountTracking = () => {
  const { user } = useAuth();
  const { getUserBookings } = useBooking();
  const bookings = getUserBookings(user?.id || 'guest');
  const navigate = useNavigate();

  const totalAmount = bookings.reduce((sum, booking) => sum + (booking.totalAmount || booking.totalPaid || 0), 0);
  
  // Stats calculation
  const stats = [
    { label: 'Total Spending', value: `₹${totalAmount}`, icon: <DollarSign className="w-6 h-6" />, color: 'bg-primary-500' },
    { label: 'Average/Event', value: `₹${bookings.length ? Math.round(totalAmount / bookings.length) : 0}`, icon: <TrendingUp className="w-6 h-6" />, color: 'bg-green-500' },
    { label: 'Total Tickets', value: bookings.reduce((s, b) => s + (b.tickets || b.ticketCount || 0), 0), icon: <CreditCard className="w-6 h-6" />, color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-8 font-bold"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Spending Insights</h1>
            <p className="text-slate-500">Track and analyze your event expenditures.</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
            <Calendar className="text-primary-500 w-5 h-5" />
            <span className="font-bold text-slate-700">All Time Summary</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl"
            >
              <div className={`w-12 h-12 rounded-2xl ${stat.color} text-white flex items-center justify-center mb-6 shadow-lg shadow-${stat.color.split('-')[1]}-500/20`}>
                {stat.icon}
              </div>
              <span className="text-slate-500 font-medium block mb-1">{stat.label}</span>
              <span className="text-3xl font-extrabold text-slate-900">{stat.value}</span>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Transactions */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Transaction History</h3>
            {bookings.length > 0 ? (
              <div className="space-y-4">
                {bookings.map((booking, i) => (
                  <motion.div
                    key={booking._id || booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                        <CreditCard className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{booking.event?.title || booking.eventTitle}</h4>
                        <p className="text-xs text-slate-400">{new Date(booking.bookedAt).toLocaleDateString()} • {booking.tickets || booking.ticketCount} Tickets</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-slate-900 block">₹{booking.totalAmount || booking.totalPaid}</span>
                      <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">{booking.status || 'Successful'}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-[2.5rem] border border-slate-100 text-center">
                <p className="text-slate-400">No transactions found.</p>
              </div>
            )}
          </div>

          {/* Analysis Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-primary-400" />
                Quick Analysis
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">Tech Events</span>
                    <span className="text-primary-400">65%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-500 w-[65%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">Cultural</span>
                    <span className="text-orange-400">25%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 w-[25%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">Others</span>
                    <span className="text-green-400">10%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[10%]"></div>
                  </div>
                </div>
              </div>
              <p className="mt-8 text-xs text-slate-500 leading-relaxed">
                Most of your spending is on technical workshops and fests. You're a heavy learner!
              </p>
            </div>

            <div className="bg-primary-600 rounded-[2.5rem] p-8 text-white text-center shadow-xl shadow-primary-500/20">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-bold mb-2">Monthly Budget</h3>
              <p className="text-primary-100 text-sm mb-6">Set a limit to your monthly event spending.</p>
              <button className="bg-white text-primary-600 font-bold py-3 px-6 rounded-2xl w-full text-sm">
                Set Budget Limit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmountTracking;
