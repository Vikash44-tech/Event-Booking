import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useBooking } from '../context/BookingContext';
import { CheckCircle2, XCircle, Scan, Ticket, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const TicketVerification = () => {
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const [manualInput, setManualInput] = useState('');
  const { bookings } = useBooking(); // Assuming we want to verify against all bookings. Since BookingContext is client-side mock here, it might only have current user's bookings unless we mock a full db. For now, it will check the local state.
  const [verificationStatus, setVerificationStatus] = useState(null); // 'success', 'failed', null

  useEffect(() => {
    // Initialize scanner
    const scanner = new Html5QrcodeScanner('reader', {
      qrbox: {
        width: 250,
        height: 250,
      },
      fps: 5,
    });

    scanner.render(onScanSuccess, onScanFailure);

    function onScanSuccess(result) {
      scanner.clear();
      setScanResult(result);
      verifyTicket(result);
    }

    function onScanFailure(error) {
      // Avoid spamming logs for continuous scanning
      // console.warn(error);
    }

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear html5QrcodeScanner. ", error));
    };
  }, []);

  const verifyTicket = (ticketId) => {
    // Search for booking with the matching ID
    const foundBooking = bookings.find(b => b.id === ticketId);
    
    if (foundBooking) {
      setVerificationStatus('success');
    } else {
      setVerificationStatus('failed');
    }
  };

  const handleManualVerify = (e) => {
    e.preventDefault();
    if (manualInput.trim()) {
      setScanResult(manualInput.trim());
      verifyTicket(manualInput.trim());
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setVerificationStatus(null);
    setManualInput('');
    // Scanner will need to be re-initialized, but easiest way is just to reload the component or re-mount the scanner
    window.location.reload(); 
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 flex items-center justify-center gap-3">
            <Scan className="w-10 h-10 text-primary-600" />
            Ticket Verification
          </h1>
          <p className="text-slate-500">Scan attendee QR codes to verify their tickets</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-slate-100 mb-8">
          {!scanResult ? (
            <div>
              {/* QR Scanner Container */}
              <div id="reader" className="w-full max-w-md mx-auto overflow-hidden rounded-2xl border-2 border-dashed border-primary-200 bg-slate-50 p-4"></div>
              
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500">Or enter manually</span>
                  </div>
                </div>

                <form onSubmit={handleManualVerify} className="mt-6 flex gap-4 max-w-md mx-auto">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Ticket className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={manualInput}
                      onChange={(e) => setManualInput(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-primary-500 focus:border-primary-500 text-sm"
                      placeholder="Enter Ticket ID (e.g. BK-123456789)"
                    />
                  </div>
                  <button type="submit" className="btn-primary py-3 px-6 flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Verify
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              {verificationStatus === 'success' ? (
                <div className="bg-green-50 p-8 rounded-[2rem] border border-green-100">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-green-700 mb-2">Valid Ticket!</h2>
                  <p className="text-green-600/80 mb-6 font-medium">Ticket ID: {scanResult}</p>
                  <p className="text-slate-600 mb-8">Access granted. Please allow the attendee to enter.</p>
                  <button onClick={resetScanner} className="btn-primary w-full max-w-xs mx-auto bg-green-600 hover:bg-green-700 shadow-green-500/20">
                    Scan Next Ticket
                  </button>
                </div>
              ) : (
                <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100">
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle className="w-10 h-10 text-red-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-red-700 mb-2">Invalid Ticket</h2>
                  <p className="text-red-600/80 mb-6 font-medium">Ticket ID: {scanResult}</p>
                  <p className="text-slate-600 mb-8">This ticket was not found or is invalid. Do not allow entry.</p>
                  <button onClick={resetScanner} className="bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-slate-800 transition-all w-full max-w-xs mx-auto">
                    Try Again
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketVerification;
