"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (paymentId: string, amount: number) => void;
}

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const REGISTRATION_AMOUNT = 5000;
const COMPLETE_PROGRAM_AMOUNT = 118000; // ₹1,00,000 + 18% GST

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(REGISTRATION_AMOUNT);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        resolve(false);
      };
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        throw new Error(
          "Razorpay Key not found! Make sure NEXT_PUBLIC_RAZORPAY_KEY_ID is in .env.local and restart the dev server."
        );
      }

      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error("Razorpay SDK failed to load. Are you online?");
      }

      const response = await fetch("/api/razorpay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: selectedAmount }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create order");
      }

      const order = await response.json();

      const planLabel =
        selectedAmount === REGISTRATION_AMOUNT
          ? "Registration Fee (18 Jan 2027 Batch)"
          : "Complete Program Fee (₹1L + GST)";

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: "Traders Marathon",
        description: planLabel,
        order_id: order.id,
        handler: async function (response: RazorpaySuccessResponse) {
          try {
            const verifyResponse = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                amount: order.amount,
                description: planLabel,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              onClose();
              onPaymentSuccess(response.razorpay_payment_id, selectedAmount);
            } else {
              alert("Payment verification failed. Please contact support.");
            }
          } catch (err) {
            console.error("Error verifying payment:", err);
            alert(
              "Error verifying payment. Please contact support with your payment ID: " +
                response.razorpay_payment_id
            );
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#c6fb3d",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err: unknown) {
      console.error("Payment Error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151517]/85 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#1c1b1b] border-2 border-[#c6fb3d]/30 rounded-[24px] shadow-2xl overflow-hidden animate-izpay-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-xl font-bold text-white">Select Payment Plan</h2>
            <p className="text-xs text-[#c6fb3d] font-medium mt-0.5">
              Batch Starts: 18 Jan 2027 • Fees: ₹1L + GST
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/70 hover:text-[#151517] hover:bg-[#c6fb3d] rounded-full transition-colors"
            aria-label="Close payment modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Option 1: Registration */}
          <div
            onClick={() => setSelectedAmount(REGISTRATION_AMOUNT)}
            className={`relative p-5 rounded-[18px] border-2 cursor-pointer transition-all ${
              selectedAmount === REGISTRATION_AMOUNT
                ? "border-[#c6fb3d] bg-[#c6fb3d]/10"
                : "border-white/10 hover:border-[#c6fb3d]/40 bg-[#151517]/60"
            }`}
          >
            <div className="flex items-center justify-between pr-6">
              <div>
                <h3 className="font-semibold text-white">Registration</h3>
                <p className="text-sm text-white/70">Secure your seat now</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-[#c6fb3d]">₹5,000</span>
              </div>
            </div>
            {selectedAmount === REGISTRATION_AMOUNT && (
              <div className="absolute top-3 right-3 text-[#c6fb3d]">
                <Check size={16} strokeWidth={3} />
              </div>
            )}
          </div>

          {/* Option 2: Complete Program */}
          <div
            onClick={() => setSelectedAmount(COMPLETE_PROGRAM_AMOUNT)}
            className={`relative p-5 rounded-[18px] border-2 cursor-pointer transition-all ${
              selectedAmount === COMPLETE_PROGRAM_AMOUNT
                ? "border-[#c6fb3d] bg-[#c6fb3d]/10"
                : "border-white/10 hover:border-[#c6fb3d]/40 bg-[#151517]/60"
            }`}
          >
            <div className="flex items-center justify-between pr-6">
              <div>
                <h3 className="font-semibold text-white">Complete Program</h3>
                <p className="text-sm text-white/70">₹1,00,000 + 18% GST</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-[#c6fb3d]">
                  ₹1,18,000
                </span>
              </div>
            </div>
            {selectedAmount === COMPLETE_PROGRAM_AMOUNT && (
              <div className="absolute top-3 right-3 text-[#c6fb3d]">
                <Check size={16} strokeWidth={3} />
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 text-sm text-red-200 bg-red-500/10 border border-red-500/30 rounded-xl">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 bg-[#151517]/50">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full py-3.5 px-6 izpay-btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing
              ? "Processing..."
              : `Pay ₹${selectedAmount.toLocaleString()}`}
          </button>
          <p className="mt-3 text-xs text-center text-white/50">
            Secured by Razorpay
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
