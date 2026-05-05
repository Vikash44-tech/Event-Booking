import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import { 
  Ticket, Calendar, MapPin, User, 
  Settings, LogOut, ChevronRight,
  Clock, CheckCircle2, Download,
  ExternalLink, TrendingUp, X
} from 'lucide-react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

const Dashboard = () => {
  const [selectedQR, setSelectedQR] = React.useState(null);
  const { user, logout } = useAuth();
  const { getUserBookings } = useBooking();
  const bookings = getUserBookings(user?.id || 'guest');
  const navigate = useNavigate();

  const totalAmount = bookings.reduce((sum, booking) => sum + (booking.totalAmount || booking.totalPaid || 0), 0);
  const totalTickets = bookings.reduce((sum, booking) => sum + (booking.tickets || booking.ticketCount || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl flex items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
              <Ticket className="w-8 h-8" />
            </div>
            <div>
              <span className="text-slate-500 font-medium block">Total Tickets</span>
              <span className="text-3xl font-extrabold text-slate-900">{totalTickets}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => navigate('/amount-tracking')}
            className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl flex items-center gap-6 cursor-pointer hover:border-primary-200 transition-all group"
          >
            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-100 transition-colors">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <span className="text-slate-500 font-medium block">Total Spent</span>
              <div className="flex items-center justify-between">
                <span className="text-3xl font-extrabold text-slate-900">₹{totalAmount}</span>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500 transition-colors" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-primary-600 p-8 rounded-[2rem] shadow-xl shadow-primary-500/20 flex items-center gap-6 text-white"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <span className="text-primary-100 font-medium block">Events Booked</span>
              <span className="text-3xl font-extrabold">{bookings.length}</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl text-center">
              <div className="w-24 h-24 rounded-3xl bg-primary-100 mx-auto mb-6 flex items-center justify-center text-primary-600 border border-primary-200">
                <User className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">{user?.fullName || 'Student Guest'}</h2>
              <p className="text-sm text-slate-500 mb-8">{user?.email || 'guest@example.com'}</p>
              
              <div className="space-y-2">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="w-full flex items-center justify-between p-4 rounded-2xl bg-primary-50 text-primary-600 font-bold transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Ticket className="w-5 h-5" />
                    My Tickets
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => navigate('/amount-tracking')}
                  className="w-full flex items-center justify-between p-4 rounded-2xl text-slate-600 hover:bg-slate-50 font-bold transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 group-hover:text-primary-600 transition-colors" />
                    Spending Insights
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full flex items-center justify-between p-4 rounded-2xl text-slate-600 hover:bg-slate-50 font-bold transition-all group">
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                    Settings
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={logout}
                  className="w-full flex items-center justify-between p-4 rounded-2xl text-red-500 hover:bg-red-50 font-bold transition-all"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5" />
                    Logout
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4">Discover More</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  Looking for more experiences? Explore all upcoming events in your department.
                </p>
                <button 
                  onClick={() => navigate('/events')}
                  className="btn-primary w-full py-3 text-sm"
                >
                  Explore Events
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/20 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-extrabold text-slate-900">Your Bookings</h1>
            </div>

            {bookings.length > 0 ? (
              <div className="space-y-6">
                {bookings.map((booking, index) => (
                  <motion.div
                    key={booking._id || booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl hover:shadow-2xl transition-all"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Event Image */}
                      <div className="md:w-64 h-48 md:h-auto overflow-hidden">
                        <img 
                          src={booking.event?.image || booking.eventImage} 
                          alt={booking.event?.title || booking.eventTitle} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Ticket Content */}
                      <div className="flex-1 p-8 flex flex-col justify-between">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                {booking.status || 'Confirmed'}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                ID: {booking._id || booking.id}
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">{booking.event?.title || booking.eventTitle}</h3>
                            <div className="flex flex-wrap items-center gap-6 text-slate-500">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary-500" />
                                <span className="text-sm font-medium">{booking.event?.date || booking.eventDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-primary-500" />
                                <span className="text-sm font-medium">{booking.event?.venue || booking.eventVenue}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center min-w-[100px]">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Tickets</span>
                            <span className="text-2xl font-extrabold text-slate-900">{booking.tickets || booking.ticketCount}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-50">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                              <Clock className="w-4 h-4" />
                            </div>
                            <span className="text-xs text-slate-400 font-medium">Booked on {new Date(booking.bookedAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex gap-3">
                            <button className="p-3 rounded-xl bg-slate-50 text-slate-600 hover:bg-primary-50 hover:text-primary-600 transition-all border border-slate-100">
                              <Download className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => setSelectedQR(booking)}
                              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20"
                            >
                              View QR Code
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[3rem] p-20 border border-slate-100 shadow-xl text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-200">
                  <Ticket className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No bookings yet</h3>
                <p className="text-slate-500 mb-10 max-w-sm mx-auto">
                  You haven't booked any events yet. Explore our latest events and book your first experience.
                </p>
                <button 
                  onClick={() => navigate('/events')}
                  className="btn-primary"
                >
                  Browse Events
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* QR Modal - Detailed Ticket */}
      {selectedQR && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="bg-white rounded-[2rem] max-w-md w-full relative shadow-2xl overflow-hidden border border-slate-100"
          >
            {/* Header / Event Image */}
            <div className="h-32 bg-slate-200 relative">
              <img src={selectedQR.event?.image || selectedQR.eventImage} alt={selectedQR.event?.title || selectedQR.eventTitle} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <button 
                onClick={() => setSelectedQR(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Ticket Content */}
            <div className="p-8">
              <div className="text-center mb-6 border-b border-dashed border-slate-200 pb-6">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  Verified Ticket
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{selectedQR.event?.title || selectedQR.eventTitle}</h3>
                <p className="text-sm text-slate-500 font-mono">ID: {selectedQR._id || selectedQR.id}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Date</span>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                    <Calendar className="w-4 h-4 text-primary-500" />
                    {selectedQR.event?.date || selectedQR.eventDate}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Venue</span>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900 truncate">
                    <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
                    <span className="truncate">{selectedQR.event?.venue || selectedQR.eventVenue}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Attendee</span>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                    <User className="w-4 h-4 text-primary-500" />
                    <span className="truncate">{selectedQR.user?.fullName || user?.fullName || 'Guest'}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Admit</span>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                    <Ticket className="w-4 h-4 text-primary-500" />
                    {selectedQR.tickets || selectedQR.ticketCount} Person(s)
                  </div>
                </div>
              </div>

              {/* QR Section */}
              <div className="bg-slate-50 p-6 rounded-2xl flex flex-col items-center border border-slate-100">
                <QRCodeSVG value={selectedQR._id || selectedQR.id} size={160} />
                <p className="text-xs text-slate-400 mt-4 font-medium text-center">Scan at the entrance</p>
              </div>
            </div>
            
            {/* Ticket bottom cutouts (visual effect) */}
            <div className="absolute top-[8rem] left-0 -translate-x-1/2 w-6 h-6 bg-slate-900/80 rounded-full"></div>
            <div className="absolute top-[8rem] right-0 translate-x-1/2 w-6 h-6 bg-slate-900/80 rounded-full"></div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
