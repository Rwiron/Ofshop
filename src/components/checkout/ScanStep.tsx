import { useState } from 'react';
import { Icon } from '../ui';
import { ProductSearchModal } from './ProductSearchModal';
import type { Cart, Product } from '../../types';

interface ScanStepProps {
  cart: Cart;
  itemCount: number;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (index: number, change: number) => void;
  onRemoveFromCart: (index: number) => void;
  onProceedToPayment: () => void;
}

export function ScanStep({
  cart,
  itemCount,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onProceedToPayment,
}: ScanStepProps) {
  const [showManualSearch, setShowManualSearch] = useState(false);

  const handleProductSelect = (product: Product) => {
    onAddToCart(product);
    setShowManualSearch(false);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-3 sm:gap-4 md:gap-6 lg:gap-8 animate-fade-in items-start pt-1 sm:pt-2 relative">
      {/* Left Column: Cart Items */}
      <div className="flex-1 lg:flex-[3] flex flex-col h-[45%] lg:h-full bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-card border border-slate-100 overflow-hidden">
        <div className="p-3 sm:p-4 md:p-6 border-b border-slate-50 flex justify-between items-center">
          <h2 className="text-base sm:text-lg md:text-xl font-bold text-slate-800 flex items-center gap-2">
            <Icon name="shopping_basket" className="text-afos-blue text-lg sm:text-xl" />
            Cart Items
          </h2>
          <span className="text-slate-400 text-xs sm:text-sm font-medium">{cart.items.length} items</span>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 sm:gap-4 px-3 sm:px-4 md:px-8 py-2 sm:py-3 bg-slate-50/50 text-slate-400 text-[10px] sm:text-xs font-bold tracking-wider uppercase">
            <div className="col-span-5 sm:col-span-6">Product</div>
            <div className="col-span-4 sm:col-span-3 text-center">Qty</div>
            <div className="col-span-3 text-right">Price</div>
          </div>

          {/* Table Body */}
          <div className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-4 space-y-1 sm:space-y-2">
            {cart.items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-2 sm:space-y-4 pb-10 sm:pb-20">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-slate-50 flex items-center justify-center mb-1 sm:mb-2">
                  <Icon name="add_shopping_cart" className="text-2xl sm:text-3xl md:text-4xl opacity-50" />
                </div>
                <p className="font-medium text-slate-400 text-sm sm:text-base">Your cart is empty</p>
                <p className="text-xs sm:text-sm">Scan a product or search manually</p>
              </div>
            ) : (
              cart.items.map((item, idx) => (
                <div
                  key={idx}
                  className="group grid grid-cols-12 gap-2 sm:gap-4 p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl hover:bg-slate-50 transition-colors animate-slide-in-right items-center relative pr-10 sm:pr-14 md:pr-16"
                >
                  <div className="col-span-5 sm:col-span-6">
                    <p className="font-semibold text-slate-700 text-xs sm:text-sm md:text-base truncate">{item.name}</p>
                    {item.scannedByAi && (
                      <span className="hidden sm:inline-flex items-center text-[10px] font-bold text-afos-blue mt-1">
                        <Icon name="auto_awesome" className="text-[10px] mr-1" /> Smart Scan
                      </span>
                    )}
                  </div>
                  <div className="col-span-4 sm:col-span-3 flex justify-center items-center gap-1 sm:gap-2 md:gap-3">
                    <button
                      onClick={() => onUpdateQuantity(idx, -1)}
                      disabled={item.quantity <= 1}
                      className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-slate-100 transition-colors"
                    >
                      <Icon name="remove" className="text-xs sm:text-sm" />
                    </button>
                    <span className="font-bold text-slate-700 w-4 sm:w-5 md:w-6 text-center text-sm sm:text-base">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(idx, 1)}
                      className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-afos-blue hover:text-white transition-colors"
                    >
                      <Icon name="add" className="text-xs sm:text-sm" />
                    </button>
                  </div>
                  <div className="col-span-3 text-right font-bold text-slate-800 text-xs sm:text-sm md:text-lg whitespace-nowrap">
                    {(item.price * item.quantity).toLocaleString()} <span className="hidden sm:inline">Rwf</span>
                  </div>
                  {/* Delete Button */}
                  <button
                    onClick={() => onRemoveFromCart(idx)}
                    className="absolute right-2 sm:right-3 md:right-4 p-1.5 sm:p-2 bg-white text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full shadow-sm border border-slate-100 transition-all hover:scale-110 active:scale-95"
                    aria-label="Remove item"
                  >
                    <Icon name="delete" className="text-sm sm:text-base md:text-lg" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Scanner & Totals */}
      <div className="w-full lg:w-72 xl:w-80 2xl:w-96 flex flex-col gap-3 sm:gap-4 md:gap-6 h-[55%] lg:h-full">
        {/* Scanner Placeholder */}
        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="bg-white p-1.5 sm:p-2 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-card border border-slate-100 h-32 sm:h-40 md:h-48 lg:h-64 relative overflow-hidden shrink-0">
            <div className="h-full w-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-lg sm:rounded-xl lg:rounded-2xl">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-white shadow-soft flex items-center justify-center mb-2 sm:mb-3">
                <Icon name="qr_code_scanner" className="text-xl sm:text-2xl md:text-3xl" />
              </div>
              <p className="text-[10px] sm:text-xs font-semibold tracking-wide uppercase opacity-70">Scanner Ready</p>
            </div>
          </div>
          {/* Manual Search Button */}
          <button
            onClick={() => setShowManualSearch(true)}
            className="w-full py-2 sm:py-2.5 md:py-3 bg-white border border-slate-200 hover:bg-blue-50 text-slate-600 hover:text-afos-blue font-bold rounded-xl sm:rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
          >
            <Icon name="search" className="text-slate-400 group-hover:text-afos-blue" />
            <span>Search Item Manually</span>
          </button>
        </div>

        {/* Total Section */}
        <div className="flex-1 flex flex-col justify-end gap-2 sm:gap-3 md:gap-4">
          <div className="bg-linear-to-br from-afos-blue to-afos-dark-blue rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 md:p-6 lg:p-8 text-white shadow-float relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-blue-200 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1 sm:mb-2 opacity-80">
                Total Due
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 md:mb-8 tracking-tight">
                {cart.total.toLocaleString()} Rwf
              </h3>

              <div className="flex justify-between items-center text-xs sm:text-sm pt-3 sm:pt-4 md:pt-6 border-t border-blue-400/20">
                <span className="text-blue-200 font-medium">Items Count</span>
                <span className="font-bold bg-white/10 px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg">{itemCount}</span>
              </div>
            </div>

            {/* Abstract Shapes */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-700" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-black/20 to-transparent" />
          </div>

          {/* Pay Button */}
          <button
            disabled={cart.items.length === 0}
            onClick={onProceedToPayment}
            className="w-full py-3 sm:py-4 md:py-5 bg-afos-green hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-base sm:text-lg md:text-xl font-bold rounded-xl sm:rounded-2xl shadow-lg shadow-green-900/10 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2 group"
          >
            <span>Pay Securely</span>
            <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Product Search Modal */}
      {showManualSearch && (
        <ProductSearchModal onSelect={handleProductSelect} onClose={() => setShowManualSearch(false)} />
      )}
    </div>
  );
}
