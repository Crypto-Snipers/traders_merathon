"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import TradersMarathonLogo from "@/app/assets/tm.png";

interface FooterProps {
  scrollToSection: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollToSection }) => {
  return (
    <footer className="py-14 px-5 sm:px-8 bg-[#151517] border-t border-white/10">
      <div className="max-w-[1290px] mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <Image
              src={TradersMarathonLogo}
              alt="Traders Marathon Logo"
              width={200}
              height={100}
              className="h-12 w-auto mb-3 -ml-4"
              suppressHydrationWarning
            />
            <p className="text-white/75 text-sm font-light leading-relaxed">
              Your fast-track to profitable trading in Crypto, Forex &amp; Gold
              markets.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-[#c6fb3d]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80 font-light">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("features")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("mentors")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Mentors
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Pricing
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-[#c6fb3d]">
              Program
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80 font-light">
              <li>
                <button
                  onClick={() => scrollToSection("features")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  What You&apos;ll Learn
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("mentors")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Meet Mentors
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-[#c6fb3d] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg text-[#c6fb3d]">
              Support
            </h4>
            <ul className="space-y-3 text-sm text-white/80 font-light">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c6fb3d] shrink-0" />
                +91 9266400402
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c6fb3d] shrink-0" />
                support@tradecartel.in
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c6fb3d] shrink-0 mt-0.5" />
                <span>
                  LEVIOSA GLOBAL SOLUTIONS PRIVATE LIMITED, Tower A, 8th floor,
                  Baharampur Naya, Sector 61, Gurugram, Ghata, Haryana 122098
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#c6fb3d] shrink-0" />
                Mon-Fri, 11 AM - 7 PM
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 Trade Cartel. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/65">
              <Link
                href="/privacy-policy"
                className="hover:text-[#c6fb3d] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="hover:text-[#c6fb3d] transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cancellations-refunds"
                className="hover:text-[#c6fb3d] transition-colors"
              >
                Cancellations &amp; Refunds
              </Link>
              <Link
                href="/shipping-policy"
                className="hover:text-[#c6fb3d] transition-colors"
              >
                Shipping Policy
              </Link>
            </div>
          </div>
          <p className="text-xs text-white/50 mt-8 text-center">
            Disclaimer: Trading involves risk. Past performance does not
            guarantee future results. Only trade with capital you can afford to
            risk.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
