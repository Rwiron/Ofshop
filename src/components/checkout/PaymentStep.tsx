import { Icon } from '../ui';
import type { Cart } from '../../types';

interface PaymentStepProps {
  cart: Cart;
  isProcessing: boolean;
  onPay: () => void;
  onBack: () => void;
}

export function PaymentStep({ cart, isProcessing, onPay, onBack }: PaymentStepProps) {
  return (
    <div className="flex flex-col h-full animate-fade-in pt-4 max-w-2xl mx-auto w-full">
      <div className="flex justify-start w-full mb-8">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-600 text-sm font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
        >
          <Icon name="arrow_back" className="text-base" /> Return to Cart
        </button>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Checkout</h2>
        <p className="text-slate-500">Select your preferred payment method</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        {/* Zigama Pay Card */}
        <button
          onClick={onPay}
          className="w-full max-w-lg relative group overflow-hidden rounded-3xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-card hover:shadow-float"
        >
          <div className="absolute inset-0 bg-linear-to-br from-emerald-700 to-afos-green" />

          {/* Card Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent" />

          <div className="relative p-8 flex flex-col items-start h-full">
            <div className="flex justify-between w-full items-start mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                  <Icon name="account_balance" className="text-2xl text-white" />
                </div>
                <div className="text-left">
                  <span className="block text-white font-bold text-lg tracking-wide">Zigama Pay</span>
                  <span className="block text-green-100 text-xs font-medium uppercase tracking-wider">
                    Military Bank
                  </span>
                </div>
              </div>
              <Icon
                name="contactless"
                className="text-white/50 text-2xl group-hover:text-white transition-colors"
              />
            </div>

            <div className="mt-auto w-full">
              <div className="flex justify-between items-end">
                <div className="text-left">
                  <p className="text-green-200 text-xs font-medium uppercase mb-1">Total Amount</p>
                  <p className="text-3xl font-bold text-white">{cart.total.toLocaleString()} Rwf</p>
                </div>
                <div className="px-4 py-2 bg-white text-emerald-800 rounded-lg font-bold text-sm flex items-center gap-1 group-hover:bg-green-50 transition-colors">
                  Pay <Icon name="arrow_forward" className="text-sm" />
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Processing Modal - Centered */}
      {isProcessing && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white p-10 rounded-3xl text-center space-y-6 shadow-2xl max-w-sm w-full mx-4 animate-scale-in">
            <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-slate-100 rounded-full" />
              <div className="absolute inset-0 border-4 border-afos-blue border-t-transparent rounded-full animate-spin" />
              <Icon
                name="phonelink_ring"
                className="text-3xl text-afos-blue"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Check your phone</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                We've sent a payment prompt to your registered device.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                Action Required
              </p>
              <p className="text-2xl font-bold text-afos-blue font-mono tracking-tight">*139#</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
