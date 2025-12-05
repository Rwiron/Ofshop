import { useState, useMemo } from 'react';
import { Icon } from '../ui';
import { generateReceiptPDF } from '../../utils';
import type { Cart, User, Branch } from '../../types';

interface SuccessStepProps {
  cart: Cart;
  user: User | null;
  branch?: Branch | null;
  isPrinting: boolean;
  onPrint: () => void;
}

export function SuccessStep({ cart, user, branch, isPrinting, onPrint }: SuccessStepProps) {
  const newQuota = user ? user.quotaRemaining - cart.total : 0;
  const [isPrintingPDF, setIsPrintingPDF] = useState(false);
  
  // Generate receipt ID once and keep it stable
  const receiptId = useMemo(() => Math.random().toString(36).substr(2, 8).toUpperCase(), []);
  const transactionDate = useMemo(() => new Date(), []);

  const handlePrintReceipt = () => {
    setIsPrintingPDF(true);
    
    // Generate the PDF receipt
    generateReceiptPDF({
      cart,
      user,
      branch: branch || null,
      receiptId,
      date: transactionDate,
    });
    
    // Reset printing state after a delay
    setTimeout(() => {
      setIsPrintingPDF(false);
      onPrint();
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center h-full overflow-y-auto py-8 px-4 animate-fade-in">
      {/* Success Header with Confetti Effect */}
      <div className="relative mb-6">
        {/* Decorative circles */}
        <div className="absolute -top-4 -left-8 w-16 h-16 bg-green-100 rounded-full opacity-60 animate-pulse" />
        <div className="absolute -top-2 -right-6 w-10 h-10 bg-emerald-200 rounded-full opacity-40 animate-pulse delay-100" />
        <div className="absolute -bottom-2 -left-4 w-8 h-8 bg-green-200 rounded-full opacity-50 animate-pulse delay-200" />
        
        {/* Main success icon */}
        <div className="relative w-28 h-28 bg-gradient-to-br from-afos-green via-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30">
          <div className="absolute inset-2 bg-gradient-to-br from-afos-green to-emerald-600 rounded-full" />
          <Icon name="check" className="text-5xl text-white relative z-10 drop-shadow-lg" />
        </div>
      </div>

      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-1">Payment Successful!</h2>
        <p className="text-slate-500">Your transaction has been completed</p>
      </div>

      {/* Modern Receipt Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        {/* Receipt Header */}
        <div className="bg-gradient-to-r from-afos-blue to-afos-dark-blue p-6 text-white text-center">
          <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mx-auto mb-3">
            <Icon name="receipt_long" className="text-2xl" />
          </div>
          <h3 className="font-bold text-lg">AFOS Store Receipt</h3>
          <p className="text-blue-200 text-sm mt-1">Transaction #{receiptId}</p>
        </div>

        {/* Receipt Body */}
        <div className="p-6 space-y-5">
          {/* Customer Info */}
          {user && (
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                <Icon name="person" className="text-slate-500" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-400">{new Date().toLocaleString()}</p>
              </div>
            </div>
          )}

          {/* Total Section */}
          <div className="bg-gradient-to-r from-slate-50 to-slate-100 -mx-6 px-6 py-4 mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600 font-medium">Total Paid</span>
              <span className="text-2xl font-bold text-afos-green">{cart.total.toLocaleString()} Rwf</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400">Payment Method</span>
              <span className="flex items-center gap-1 text-slate-600">
                <Icon name="account_balance" className="text-sm" />
                Zigama Pay
              </span>
            </div>
          </div>

          {/* Remaining Quota */}
          <div className="text-center pt-4 border-t border-dashed border-slate-200">
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full">
              <Icon name="account_balance_wallet" className="text-lg" />
              <span className="text-sm font-medium">Remaining Quota:</span>
              <span className="font-bold">{newQuota.toLocaleString()} Rwf</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Button - Print Only */}
      <div className="mt-8 w-full max-w-md">
        <button
          onClick={handlePrintReceipt}
          disabled={isPrinting || isPrintingPDF}
          className={`w-full px-6 py-4 bg-linear-to-r from-afos-blue to-afos-dark-blue text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 ${
            isPrinting || isPrintingPDF
              ? 'opacity-80 cursor-wait'
              : 'hover:from-afos-dark-blue hover:to-afos-blue hover:shadow-xl'
          }`}
        >
          {isPrinting || isPrintingPDF ? (
            <>
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Printing...
            </>
          ) : (
            <>
              <Icon name="print" className="text-xl" />
              Print Receipt
            </>
          )}
        </button>
      </div>

      {/* Thank you message */}
      <p className="text-slate-400 text-sm mt-6 flex items-center gap-1">
        <Icon name="favorite" className="text-red-400 text-sm" />
        Thank you for shopping at AFOS!
      </p>
    </div>
  );
}
