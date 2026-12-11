"use client";

import React, { useEffect } from "react";
import { Check } from "lucide-react";

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentId: string;
  amount: number;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({
  isOpen,
  onClose,
  paymentId,
  amount,
  autoClose = true,
  autoCloseDelay = 5000,
}) => {
  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDelay);

      return () => {
        clearTimeout(timer);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, autoClose, autoCloseDelay]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0e0d]/85 backdrop-blur-md animate-izpay-fadeIn">
      <div className="relative w-full max-w-md izpay-card overflow-hidden">
        {/* Success Icon */}
        <div className="flex flex-col items-center justify-center p-8 pt-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 animate-ping">
              <div className="w-20 h-20 bg-[#c6fb3d]/30 rounded-full" />
            </div>
            <div className="relative w-20 h-20 bg-[#c6fb3d] rounded-full flex items-center justify-center shadow-lg shadow-[#c6fb3d]/40">
              <Check size={40} className="text-[#151517]" strokeWidth={3} />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">
            Payment Successful!
          </h2>
          <p className="text-white/80 text-center mb-6">
            Your payment has been processed successfully
          </p>

          {/* Payment Details */}
          <div className="w-full bg-[#0b0e0d]/70 border border-white/10 rounded-xl p-4 space-y-2 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Amount Paid:</span>
              <span className="text-white font-bold text-lg">
                ₹{amount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/70 text-sm">Payment ID:</span>
              <span className="text-[#c6fb3d] font-mono text-xs">
                {paymentId}
              </span>
            </div>
          </div>

          {autoClose && (
            <p className="text-xs text-white/60 text-center">
              This will close automatically in {autoCloseDelay / 1000} seconds
            </p>
          )}

          <button
            onClick={onClose}
            className="mt-4 px-8 py-2.5 izpay-btn-primary text-xs"
          >
            Close
          </button>
        </div>

        <div className="absolute top-0 left-0 w-full h-1 bg-[#c6fb3d]" />
      </div>
    </div>
  );
};

export default PaymentSuccessModal;
