import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  CreditCard, ShieldCheck, AlertCircle, 
  CheckCircle, ArrowLeft, ArrowRight,
  Wallet, Building, Calendar, MapPin, User, Ticket
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBooking } = useBooking();
  const { event, ticketCount, finalAmount } = location.state || {};

  const [amountInput, setAmountInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle', 'processing', 'success', 'error'
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">No booking information found</h2>
          <button onClick={() => navigate('/events')} className="btn-primary">Go back to events</button>
        </div>
      </div>
    );
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    
    if (parseFloat(amountInput) !== finalAmount) {
      setStatus('error');
      return;
    }

    setIsProcessing(true);
    setStatus('processing');

    try {
      const booking = await addBooking({
        event: event._id || event.id,
        tickets: ticketCount,
        totalAmount: finalAmount
      });

      if (booking) {
        setConfirmedBooking(booking);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Payment/Booking failed:', err);
      setStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI Payment', icon: Wallet },
    { id: 'netbanking', name: 'Net Banking', icon: Building }
  ];

  if (status === 'success' && confirmedBooking) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-white rounded-[2rem] max-w-md w-full relative shadow-2xl overflow-hidden border border-slate-100"
        >
          {/* Header / Event Image */}
          <div className="h-40 bg-slate-200 relative">
            <img src={confirmedBooking.event?.image || event.image} alt={confirmedBooking.event?.title || event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
            <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
              <CheckCircle className="w-4 h-4" />
              Booking Confirmed
            </div>
          </div>
          
          {/* Ticket Content */}
          <div className="p-8">
            <div className="text-center mb-6 border-b border-dashed border-slate-200 pb-6">
              <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{confirmedBooking.event?.title || event.title}</h3>
              <p className="text-sm text-slate-500 font-mono">ID: {confirmedBooking._id || confirmedBooking.id}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Date</span>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <Calendar className="w-4 h-4 text-primary-500" />
                  {confirmedBooking.event?.date || event.date}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Venue</span>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900 truncate">
                  <MapPin className="w-4 h-4 text-primary-500 shrink-0" />
                  <span className="truncate">{confirmedBooking.event?.venue || event.venue}</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Attendee</span>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <User className="w-4 h-4 text-primary-500" />
                  <span className="truncate">{user?.fullName || 'Guest'}</span>
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Admit</span>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <Ticket className="w-4 h-4 text-primary-500" />
                  {confirmedBooking.tickets || ticketCount} Person(s)
                </div>
              </div>
            </div>

            {/* QR Section */}
            <div className="bg-slate-50 p-6 rounded-2xl flex flex-col items-center border border-slate-100 mb-8">
              <QRCodeSVG value={confirmedBooking._id || confirmedBooking.id} size={160} />
              <p className="text-xs text-slate-400 mt-4 font-medium text-center">Scan at the entrance</p>
            </div>

            <button 
              onClick={() => navigate('/dashboard')}
              className="btn-primary w-full py-4 text-lg shadow-primary-500/25"
            >
              Go to Dashboard
            </button>
          </div>
          
          {/* Ticket bottom cutouts (visual effect) */}
          <div className="absolute top-[10rem] left-0 -translate-x-1/2 w-8 h-8 bg-slate-50 rounded-full"></div>
          <div className="absolute top-[10rem] right-0 translate-x-1/2 w-8 h-8 bg-slate-50 rounded-full"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Summary Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Payment Secure</h2>
              <p className="text-slate-500">Complete your transaction to secure your spot.</p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
              <div className="flex justify-between items-center pb-6 border-b border-slate-50">
                <span className="text-slate-500">Amount to Pay</span>
                <span className="text-3xl font-extrabold text-primary-600">₹{finalAmount}</span>
              </div>

              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left ${
                      selectedMethod === method.id 
                        ? 'border-primary-500 bg-primary-50/30' 
                        : 'border-slate-100 hover:border-slate-200 bg-white'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      selectedMethod === method.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <method.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className={`font-bold ${selectedMethod === method.id ? 'text-primary-700' : 'text-slate-700'}`}>
                        {method.name}
                      </h4>
                      <p className="text-xs text-slate-400">Secure & Instant</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 justify-center">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                256-bit SSL Encrypted Payment Gateway
              </div>
            </div>
          </div>

          {/* Input Section */}
          <div className="flex flex-col justify-center">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-xl">
              <div className="mb-8 text-center">
                <h3 className="text-xl font-bold text-slate-900">Enter Exact Amount</h3>
                <p className="text-sm text-slate-500">For mock simulation, please enter the exact total.</p>
              </div>

              <form onSubmit={handlePayment} className="space-y-6">
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-300">₹</div>
                  <input 
                    type="number"
                    required
                    placeholder="Enter total amount"
                    className="w-full pl-12 pr-6 py-6 rounded-3xl bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white outline-none transition-all text-3xl font-extrabold text-slate-900 placeholder:text-slate-200 text-center"
                    value={amountInput}
                    onChange={(e) => {
                      setAmountInput(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                  />
                </div>

                <AnimatePresence>
                  {status === 'error' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-medium"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      Amount does not match total! Hint: Enter {finalAmount}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit" 
                  disabled={isProcessing}
                  className="btn-primary w-full py-5 text-xl flex items-center justify-center gap-3 relative overflow-hidden"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      Pay ₹{finalAmount} Now
                      <ArrowRight className="w-6 h-6" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Status</span>
                  <span className="text-xs font-bold text-slate-700">Verifying...</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Gateway</span>
                  <span className="text-xs font-bold text-slate-700">Mock Pay V2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
