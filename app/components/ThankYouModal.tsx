"use client";
import { useEffect } from "react";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

export default function ThankYouModal({
  isOpen,
  onClose,
  autoClose = false,
  autoCloseDelay = 5000,
}: ThankYouModalProps) {
  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDelay);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, autoCloseDelay, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0a1224]/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="izpay-card card-static max-w-lg w-full pt-8 text-center relative overflow-hidden animate-izpay-fadeIn">
        <div className="px-6">
          <h2 className="text-xl font-bold text-[#0a1122] mb-3">
            Thank You For Contacting Us!
          </h2>
          <p className="text-[#475067] text-sm leading-relaxed">
            Our team will reach out to you shortly. In the meantime, feel free
            to browse our website for the latest updates.
          </p>
        </div>

        <div className="h-2 w-full mt-7 bg-[#1e50d9]" />

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-[#667089] hover:text-[#1e50d9] transition-colors"
          aria-label="Close modal"
        >
          ✖
        </button>
      </div>
    </div>
  );
}
