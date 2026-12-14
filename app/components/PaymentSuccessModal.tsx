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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a1224]/70 backdrop-blur-md animate-izpay-fadeIn">
      <div className="relative w-full max-w-md izpay-card card-static overflow-hidden">
        {/* Success Icon */}
        <div className="flex flex-col items-center justify-center p-8 pt-12">
          <div className="relative mb-6">
            <div className="absolute inset-0 animate-ping">
              <div className="w-20 h-20 bg-[#1e50d9]/30 rounded-full" />
            </div>
            <div className="relative w-20 h-20 bg-[#1e50d9] rounded-full flex items-center justify-center shadow-lg shadow-[#1e50d9]/40">
              <Check size={40} className="text-[#fff]" strokeWidth={3} />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-[#0a1122] mb-2">
            Payment Successful!
          </h2>
          <p className="text-[#475067] text-center mb-6">
            Your payment has been processed successfully
          </p>

          {/* Payment Details */}
          <div className="w-full bg-[#f4f7fd] border border-[#e3e9f5] rounded-xl p-4 space-y-2 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-[#667089] text-sm">Amount Paid:</span>
              <span className="text-[#0a1122] font-bold text-lg">
                ₹{amount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#667089] text-sm">Payment ID:</span>
              <span className="text-[#1e50d9] font-mono text-xs">
                {paymentId}
              </span>
            </div>
          </div>

          {autoClose && (
            <p className="text-xs text-[#667089] text-center">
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

        <div className="absolute top-0 left-0 w-full h-1 bg-[#1e50d9]" />
      </div>
    </div>
  );
};

export default PaymentSuccessModal;
