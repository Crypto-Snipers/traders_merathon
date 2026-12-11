"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Users,
  Award,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  HousePlus,
  Calendar,
  Sparkles,
  Target,
  Zap,
  Building2,
  GraduationCap,
  CheckCircle2,
  Trophy,
  CalendarDays,
  Globe,
  Lightbulb,
} from "lucide-react";

function CountUp({
  to,
  suffix = "",
  delay = 0,
  duration = 1400,
}: {
  to: number;
  suffix?: string;
  delay?: number;
  duration?: number;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        setN(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, delay, duration]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}
import HeroCardImg from "./assets/gallery/1A6A9991.jpg";
import YashSirImg from "./assets/yg-v1.png";
import SayyamImg from "./assets/sayiam.jpeg";
import ClassroomImg from "./assets/gallery/1A6A0151.jpg";
import TeachingPortraitImg from "./assets/gallery/1A6A0150.jpg";
import Chill from "./assets/gallery/1A6A0193.jpg";
import YashSirteaching from "./assets/gallery/1A6A0132.jpg";
import Students from "./assets/gallery/1A6A3684.jpg";
import YashSirTeachingPortrait from "./assets/gallery/IMG_6245.jpg";
import Trading from "./assets/gallery/1A6A3704.jpg";
import AngLogo from "../public/tc_logo.png";
import ThankYouModal from "./components/ThankYouModal";
import PaymentModal from "./components/PaymentModal";
import PaymentSuccessModal from "./components/PaymentSuccessModal";
import Footer from "./components/Footer";
import Testimonial from "./components/Testimonial";
import MobileCarousel from "./components/MobileCarousel";
import AnimateIn from "./components/AnimateIn";
import {
  WaveHalftoneBackdrop,
  BannerHalftoneWave,
  TiltedFrameImage,
} from "./components/IzpayPatterns";

interface GalleryItemData {
  id: number;
  imageUrl: string;
  gridSpanDesktop: string;
  gridSpanTablet?: string;
}

const galleryData: GalleryItemData[] = [
  {
    id: 1,
    imageUrl: Students.src,
    gridSpanDesktop: "lg:row-span-2",
  },
  {
    id: 2,
    imageUrl: YashSirteaching.src,
    gridSpanDesktop: "lg:col-span-2",
  },
  {
    id: 4,
    imageUrl: YashSirTeachingPortrait.src,
    gridSpanDesktop: "lg:row-span-2",
  },
  {
    id: 5,
    imageUrl: Trading.src,
    gridSpanDesktop: "",
  },
  {
    id: 3,
    imageUrl: TeachingPortraitImg.src,
    gridSpanDesktop: "",
  },
  {
    id: 6,
    imageUrl: ClassroomImg.src,
    gridSpanDesktop: "lg:col-span-2",
  },
  {
    id: 7,
    imageUrl: Chill.src,
    gridSpanDesktop: "lg:col-span-2",
  },
];

const GalleryItem: React.FC<GalleryItemData> = ({
  imageUrl,
  gridSpanDesktop,
  gridSpanTablet,
}) => {
  const gridClasses = `${gridSpanDesktop || ""} ${gridSpanTablet || ""}`;
  return (
    <div
      className={`relative group h-full w-full overflow-hidden rounded-[20px] border-2 border-white/10 hover:border-[#c6fb3d]/70 bg-[#131716] shadow-lg transition-all duration-300 ${gridClasses} min-h-[210px]`}
    >
      <img
        src={imageUrl}
        alt={`Gallery Item ${imageUrl.slice(-20)}`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e0d]/50 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
    </div>
  );
};

export default function TradersMarathon() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPaymentSuccessOpen, setIsPaymentSuccessOpen] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<{
    paymentId: string;
    amount: number;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const handleEnquirySubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const get = (k: string) => formData.get(k)?.toString().trim() || "";

    const payload = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      occupation: get("occupation"),
      city: get("city"),
      state: get("state"),
      experience: get("experience"),
    };

    if (
      !payload.name ||
      !payload.phone ||
      !payload.email ||
      !payload.occupation ||
      !payload.experience
    ) {
      setFormError("Please fill in all required fields");
      return;
    }

    try {
      setFormError("");
      setIsSubmitting(true);
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to submit registration: ${response.status}`);
      }

      setIsThankYouOpen(true);
      form.reset();
    } catch (error) {
      console.error("Failed to submit registration", error);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    fallbackText: string
  ) => {
    const target = e.target as HTMLImageElement;
    target.src = `https://placehold.co/100x100/1c1b1b/c6fb3d?text=${fallbackText}`;
  };

  const whyMarathonItems = [
    {
      icon: Target,
      title: "Offline, In-Person Training",
      desc: "96 hours of classroom learning with mentors who trade live markets",
    },
    {
      icon: Sparkles,
      title: "100% Practical",
      desc: "No theory overload—just profitable, real-world strategies",
    },
    {
      icon: Zap,
      title: "Fast-Track Results",
      desc: "96 hours intensive to accelerate your trading success",
    },
    {
      icon: Users,
      title: "Ongoing Support",
      desc: "Lifetime access to the 5x community",
    },
    {
      icon: Building2,
      title: "Professional Setup",
      desc: "Offline classroom with live market discussions & Q&A sessions",
    },
    {
      icon: TrendingUp,
      title: "Proven Track Record",
      desc: "Success stories from Seasons 1 to 5",
    },
    {
      icon: GraduationCap,
      title: "Verified Mentor Trades",
      desc: "Check the trades given by our mentors at verifiedtrades.thetradercircle.com",
    },
    {
      icon: DollarSign,
      title: "Risk & Capital Management",
      desc: "Know how much to risk on every trade, grow your money steadily and protect it.",
    },
  ];

  return (
    <div
      className="bg-[#0b0e0d] text-white min-h-screen overflow-x-hidden izpay-noise"
      suppressHydrationWarning
    >
      <ThankYouModal
        isOpen={isThankYouOpen}
        onClose={() => setIsThankYouOpen(false)}
        autoClose
        autoCloseDelay={5000}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={(paymentId, amount) => {
          setPaymentDetails({ paymentId, amount });
          setIsPaymentSuccessOpen(true);
        }}
      />

      <PaymentSuccessModal
        isOpen={isPaymentSuccessOpen}
        onClose={() => {
          setIsPaymentSuccessOpen(false);
          setPaymentDetails(null);
        }}
        paymentId={paymentDetails?.paymentId || ""}
        amount={paymentDetails?.amount || 0}
        autoClose
        autoCloseDelay={10000}
      />

      {/* iZPAY Header Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0b0e0d]/95 backdrop-blur-xl border-b border-[#c6fb3d]/20 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1354px] mx-auto px-5 sm:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="shrink-0">
              <Image
                src={AngLogo}
                alt="Traders Marathon Logo"
                width={280}
                height={100}
                className="h-7 md:h-8 w-auto"
                suppressHydrationWarning
              />
            </div>

            {/* Desktop Menu (iZPAY uppercase tracking) */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-sm font-medium uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-sm font-medium uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d] transition-colors cursor-pointer"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("mentors")}
                className="text-sm font-medium uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d] transition-colors cursor-pointer"
              >
                Mentors
              </button>
              {/* <button
                onClick={() => scrollToSection("pricing")}
                className="text-sm font-medium uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d] transition-colors cursor-pointer"
              >
                Pricing
              </button> */}
              <button
                onClick={() => scrollToSection("register")}
                className="izpay-btn-primary px-7 py-3 text-xs cursor-pointer"
              >
                Book Seat Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-[#c6fb3d] p-2 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#131716]/98 backdrop-blur-xl border-t border-[#c6fb3d]/20">
            <div className="px-5 pt-3 pb-6 space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left py-2.5 text-sm uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d]"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="block w-full text-left py-2.5 text-sm uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d]"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection("mentors")}
                className="block w-full text-left py-2.5 text-sm uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d]"
              >
                Mentors
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="block w-full text-left py-2.5 text-sm uppercase tracking-[0.6px] text-white hover:text-[#c6fb3d]"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("register")}
                className="w-full izpay-btn-primary px-6 py-3.5 text-xs mt-2"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ===== HERO SECTION 1 (centered, background video) — kept for future use =====
       Hero Section (iZPAY 62d26a65 split layout + corner gradient aura) 
      <section
        id="home"
        className="relative min-h-[calc(100svh-76px)] flex flex-col justify-center pt-18 pb-12 px-5 sm:px-8 overflow-hidden bg-[#0b0e0d]"
        suppressHydrationWarning
      >
         Looping Chart Background Video 
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          // poster="/hero_banner_2.jpg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 z-0"
          suppressHydrationWarning
        >
          <source src="/chart-bg-hero-dark.mp4" type="video/mp4" />
        </video>

         iZPAY Hero Overlay Gradient (subtle lime edge -> #151517) 
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(190deg, rgba(198, 251, 61, 0.05) 0%, rgba(11, 14, 13, 0.72) 40%, #0b0e0d 88%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[-10%] w-[540px] h-[540px] rounded-full bg-[#c6fb3d]/5 blur-[140px] pointer-events-none z-0"
        />

        <div className="relative z-10 max-w-[1290px] w-full mx-auto">
          <div className="flex justify-center">
             Hero Centered Content 
            <div className="max-w-5xl text-center flex flex-col items-center">
              <AnimateIn variant="fadeInUp" immediate>
                <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c6fb3d]/40 bg-[#131716]/90 text-white text-xs font-medium uppercase tracking-[1px]">
                    <Calendar size={14} className="text-[#c6fb3d]" />
                    Batch Starts: 18 Jan 2027
                  </span>
                   <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c6fb3d]/40 bg-[#c6fb3d]/10 text-[#c6fb3d] text-xs font-bold uppercase tracking-[1px]">
                    <TrendingUp size={14} strokeWidth={2.5} className="animate-grow-arrow" />
                    5x Growth Target
                  </span> 
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#131716]/70 text-xs font-semibold text-white">
                    <span className="relative flex size-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c6fb3d] opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-[#c6fb3d]" />
                    </span>
                    Limited Seats Available
                  </span>
                </div>
              </AnimateIn>

              <AnimateIn variant="fadeInUp" delay={100} immediate>
                <h1 className="text-[48px] sm:text-[72px] lg:text-[96px] font-medium  leading-[1.03] tracking-tight mb-6 text-white">
                  Traders <span className="text-[#c6fb3d]">Marathon</span>
                </h1>
              </AnimateIn>

              <AnimateIn variant="fadeInUp" delay={200} immediate>
                <p className="text-base sm:text-lg font-light text-white/90 leading-relaxed mb-8 max-w-2xl">
                  A 96-hour offline trading program to build consistency,
                  discipline and a complete understanding of Gold &amp; Crypto
                  markets. Learn from mentors with 12+ years of experience.
                </p>
              </AnimateIn>

               Dual iZPAY CTA Buttons 
              <AnimateIn variant="fadeInUp" delay={300} immediate>
                <div className="flex flex-wrap items-center justify-center gap-5 mb-8">
                  <button
                    onClick={() => scrollToSection("register")}
                    className="izpay-btn-primary px-8 py-4 text-sm inline-flex items-center gap-2.5 cursor-pointer"
                  >
                    Enroll Now <ArrowRight size={18} />
                  </button>
                  <button
                    onClick={() => scrollToSection("features")}
                    className="px-6 py-4 rounded-full text-sm uppercase tracking-[1.5px] font-medium text-white hover:text-[#c6fb3d] border border-white/20 hover:border-[#c6fb3d]/60 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
                  >
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </AnimateIn>
            </div>

          </div>

           Stats Grid (iZPAY radial-glow cards) 
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {[
              { value: 2, suffix: "", label: "Weeks Program", Icon: CalendarDays },
              { value: 3, suffix: "", label: "Markets Covered", Icon: Globe },
              { value: 8, suffix: "", label: "Strategies Taught", Icon: Lightbulb },
              { value: 5, suffix: "x", label: "Growth Target", Icon: TrendingUp },
            ].map((stat, idx) => (
              <AnimateIn
                key={stat.label}
                variant="fadeInUp"
                delay={idx * 150}
                immediate
              >
                <div className="izpay-card p-6 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] flex items-center justify-center mb-3">
                    <stat.Icon size={24} strokeWidth={2} />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-[#c6fb3d] mb-1.5 tabular-nums">
                    <CountUp
                      to={stat.value}
                      suffix={stat.suffix}
                      delay={idx * 150 + 300}
                    />
                  </div>
                  <div className="text-sm md:text-base text-white/85 font-normal">
                    {stat.label}
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
      ===== END HERO SECTION 1 ===== */}

      {/* ===== HERO SECTION 2 (title left, image/video card right) ===== */}
      <section
        id="home"
        className="relative min-h-[calc(100svh-76px)] flex items-center pt-28 pb-14 px-5 sm:px-8 overflow-hidden bg-[#0b0e0d]"
        suppressHydrationWarning
      >
        {/* Looping Chart Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 z-0"
          suppressHydrationWarning
        >
          <source src="/chart-bg-hero-dark.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(190deg, rgba(198, 251, 61, 0.05) 0%, rgba(11, 14, 13, 0.72) 40%, #0b0e0d 88%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[-10%] w-[540px] h-[540px] rounded-full bg-[#c6fb3d]/5 blur-[140px] pointer-events-none z-0"
        />
        <div className="relative z-10 max-w-[1290px] w-full mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* Left: titles */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <AnimateIn variant="fadeInUp" immediate>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c6fb3d]/40 bg-[#131716]/90 text-white text-xs font-medium uppercase tracking-[1px]">
                  <Calendar size={14} className="text-[#c6fb3d]" />
                  Batch Starts: 18 Jan 2027
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#131716]/70 text-xs font-semibold text-white">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c6fb3d] opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-[#c6fb3d]" />
                  </span>
                  Limited Seats Available
                </span>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeInUp" delay={100} immediate>
              <h1 className="text-[44px] sm:text-[64px] lg:text-[80px] font-medium leading-[1.03] tracking-tight mb-6 text-white">
                Traders <span className="text-[#c6fb3d]">Marathon</span>
              </h1>
            </AnimateIn>

            <AnimateIn variant="fadeInUp" delay={200} immediate>
              <p className="text-base sm:text-lg font-light text-white/90 leading-relaxed mb-8 max-w-xl">
                A 96-hour offline trading program to build consistency,
                discipline and a complete understanding of Gold &amp; Crypto
                markets. Learn from mentors with 12+ years of experience.
              </p>
            </AnimateIn>

            <AnimateIn variant="fadeInUp" delay={300} immediate>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  onClick={() => scrollToSection("register")}
                  className="izpay-btn-primary px-8 py-4 text-sm inline-flex items-center gap-2.5 cursor-pointer"
                >
                  Enroll Now <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection("features")}
                  className="px-6 py-4 rounded-full text-sm uppercase tracking-[1.5px] font-medium text-white hover:text-[#c6fb3d] border border-white/20 hover:border-[#c6fb3d]/60 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
                >
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            </AnimateIn>
          </div>

          {/* Right: image card */}
          <div className="w-full lg:w-1/2">
            <AnimateIn variant="fadeInRight" delay={200} immediate>
              <div className="relative w-full aspect-[4/3] sm:aspect-video rounded-3xl overflow-hidden border-2 border-[#c6fb3d]/40 bg-[#131716] izpay-float-shadow">
                <Image
                  src={HeroCardImg}
                  alt="Traders Marathon"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Highlight Strip: static row on md+, auto-scrolling marquee on phones */}
      <section className="bg-[#c6fb3d] py-6 relative z-10 overflow-hidden">
        {(() => {
          const stripItems = [
            <>Next Batch: <strong className="font-extrabold">18 Jan 2027</strong></>,
            <>Program Fee: <strong className="font-extrabold">₹1,00,000 + GST</strong></>,
            <>96-Hour Offline Program</>,
            <>Crypto • Gold</>,
          ];
          return (
            <>
              <div className="hidden md:flex max-w-[1290px] mx-auto px-8 flex-wrap items-center justify-between gap-6 text-sm uppercase tracking-[1.2px] font-medium text-[#0b0e0d]">
                {stripItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#0b0e0d]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="md:hidden flex w-max animate-marquee text-sm uppercase tracking-[1.2px] font-medium text-[#0b0e0d]">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={dup === 1}>
                    {stripItems.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-[#0b0e0d]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </>
          );
        })()}
      </section>

      {/* What is Traders Marathon (iZPAY 1f142113 2-col split + stacked icon rows) */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-[#0b0e0d] relative overflow-hidden">
        <div className="max-w-[1290px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Tilted Visual */}
            <div className="lg:col-span-6">
              <AnimateIn variant="fadeInLeft">
                <div className="relative max-w-[540px] mx-auto">
                  <TiltedFrameImage
                    src={YashSirteaching.src}
                    alt="Traders Marathon Classroom Mentoring"
                    variant="left"
                    className="aspect-[4/3]"
                  />
                  {/* Floating Corner Card */}
                  <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 right-4 bg-[#131716] border border-[#c6fb3d]/40 rounded-2xl px-5 py-3.5 izpay-float-shadow">
                    <div className="w-10 h-10 rounded-full bg-[#c6fb3d] text-[#151517] flex items-center justify-center">
                      <TrendingUp size={14} strokeWidth={2.5} className="animate-grow-arrow" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[1px] text-[#c6fb3d] font-bold">
                        5x Growth Target
                      </p>
                      <p className="text-xs text-white/80">
                        Hands-On Live Execution
                      </p>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            </div>

            {/* Right Text + Stacked Circular Icon Rows */}
            <div className="lg:col-span-6">
              <AnimateIn variant="fadeInUp">
                <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-4 text-white">
                  What is{" "}
                  <span className="text-[#c6fb3d]">Traders Marathon?</span>
                </h2>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
                  Your Fast-Track to Profitable Trading
                </h3>
                <p className="text-white/80 font-light leading-relaxed mb-4">
                  An intensive{" "}
                  <span className="text-[#c6fb3d] font-semibold">
                    96-hour offline trading program
                  </span>{" "}
                  designed to help traders build consistency, discipline and a
                  complete understanding of the markets, from fundamentals to
                  advanced concepts in Gold and Crypto.
                </p>
                <p className="text-white/80 font-light leading-relaxed mb-6">
                  This isn&apos;t just another theory-heavy course—it&apos;s a{" "}
                  <span className="text-[#c6fb3d] font-semibold">
                    hands-on, profit-focused program
                  </span>{" "}
                  where you become a self-sufficient trader who understands why
                  trades work, how to manage risk, and how to stay consistent.
                </p>

                <div className="bg-[#131716] border border-[#c6fb3d]/35 rounded-2xl p-4 mb-8">
                  <p className="text-sm text-white leading-relaxed">
                    <strong className="text-[#c6fb3d]">Our Mission:</strong>{" "}
                    Help you become a disciplined, self-sufficient trader,
                    beginner or experienced
                  </p>
                </div>
              </AnimateIn>

              {/* 3 Stacked Circular Icon Items (matches d8762db, 11f02be, 3760e78) */}
              <div className="space-y-6">
                <AnimateIn variant="fadeInLeft" delay={0}>
                  <div className="flex items-start gap-4">
                    <div className="izpay-icon-circle p-4 shrink-0">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-[#c6fb3d] mb-1">
                        96 Hours Offline Learning
                      </h4>
                      <p className="text-white/80 text-sm font-light">
                        From fundamentals to advanced Gold &amp; Crypto concepts
                      </p>
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant="fadeInLeft" delay={200}>
                  <div className="flex items-start gap-4">
                    <div className="izpay-icon-circle p-4 shrink-0">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-[#c6fb3d] mb-1">
                        Live Market Discussions
                      </h4>
                      <p className="text-white/80 text-sm font-light">
                        Live Q&amp;A sessions and trade reviews with your mentors
                      </p>
                    </div>
                  </div>
                </AnimateIn>

                <AnimateIn variant="fadeInLeft" delay={400}>
                  <div className="flex items-start gap-4">
                    <div className="izpay-icon-circle p-4 shrink-0">
                      <Users size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-[#c6fb3d] mb-1">
                        Lifetime Community Access
                      </h4>
                      <p className="text-white/80 text-sm font-light">
                        Lifetime access to the 5x community
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prerequisites (iZPAY 4-column radial glow grid) */}
      <section className="py-20 px-5 sm:px-8 bg-[#0b0e0d] relative">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                <span className="text-[#c6fb3d]">Prerequisites</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                What you need before joining
              </p>
            </div>
          </AnimateIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Open to All Levels",
                desc: "Whether you're a beginner or an experienced trader",
              },
              {
                title: "Offline Attendance",
                desc: "Attend all 96 hours in person with your laptop",
              },
              {
                title: "Time Commitment",
                desc: "Full-day attendance throughout the program",
              },
              {
                title: "Serious Mindset",
                desc: "Dedication to complete all sessions",
              },
            ].map((item, idx) => (
              <AnimateIn key={idx} variant="fadeInLeft" delay={idx * 150}>
                <div className="izpay-card p-7 h-full">
                  <div className="text-[#c6fb3d] font-bold text-3xl mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="font-semibold text-lg text-[#c6fb3d] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Markets Covered + Wave Halftone Backdrop (iZPAY 7c2e5ee6) */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-[#0b0e0d] relative overflow-hidden">
        <WaveHalftoneBackdrop
          className="absolute inset-0 w-full h-full z-0"
          color="#c6fb3d"
          opacity={0.22}
        />

        <div className="max-w-[1290px] mx-auto relative z-10">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Markets <span className="text-[#c6fb3d]">Covered</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                We cover the most active and profitable markets so you can trade
                with confidence.
              </p>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">
            {/* Cryptocurrency */}
            <AnimateIn variant="fadeInLeft" delay={0}>
              <div className="izpay-card p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="mb-5">
                    <svg
                      className="w-11 h-11"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                    >
                      <path
                        fill="#c6fb3d"
                        d="M72 320C72 183 183 72 320 72C457 72 568 183 568 320C568 457 457 568 320 568C183 568 72 457 72 320zM426.3 284.7C431.2 251.7 406.1 234 371.7 222.1L382.8 177.4L355.6 170.6L344.7 214.1C337.5 212.3 330.2 210.6 322.9 209L333.8 165.2L306.6 158.4L295.4 203.1C289.5 201.8 283.7 200.4 278 199L278 198.9L240.5 189.5L233.3 218.6C233.3 218.6 253.5 223.2 253.1 223.5C264.1 226.3 266.1 233.5 265.8 239.3L253.1 290.2C253.9 290.4 254.8 290.7 255.9 291.1C255 290.9 254 290.6 253 290.4L235.2 361.7C233.9 365 230.4 370.1 222.7 368.2C223 368.6 202.9 363.3 202.9 363.3L189.4 394.4L224.8 403.2C231.4 404.9 237.8 406.6 244.2 408.2L232.9 453.4L260.1 460.2L271.3 415.5C278.5 417.5 285.7 419.3 293 421.1L281.9 465.6L309.1 472.4L320.4 427.3C366.8 436.1 401.7 432.5 416.4 390.6C428.2 356.8 415.8 337.3 391.4 324.6C409.2 320.5 422.6 308.8 426.1 284.7zM364.1 371.9C355.7 405.7 298.8 387.4 280.3 382.8L295.2 322.9C313.6 327.5 372.8 336.6 364 371.9zM372.5 284.2C364.8 314.9 317.5 299.3 302.1 295.5L315.6 241.2C331 245 380.4 252.2 372.4 284.2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#c6fb3d] mb-3">
                    Cryptocurrency
                  </h3>
                  <p className="text-white/80 font-light mb-5">
                    Bitcoin (BTC), Ethereum (ETH), and major altcoins
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] rounded-full text-xs font-medium">
                    BTC
                  </span>
                  <span className="px-3.5 py-1 bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] rounded-full text-xs font-medium">
                    ETH
                  </span>
                  <span className="px-3.5 py-1 bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] rounded-full text-xs font-medium">
                    Altcoins
                  </span>
                </div>
              </div>
            </AnimateIn>

            {/* Gold */}
            <AnimateIn variant="fadeInLeft" delay={250}>
              <div className="izpay-card p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="mb-5">
                    <svg
                      className="w-11 h-11"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 640"
                    >
                      <path
                        fill="#c6fb3d"
                        d="M192 160L192 144C192 99.8 278 64 384 64C490 64 576 99.8 576 144L576 160C576 190.6 534.7 217.2 474 230.7C471.6 227.9 469.1 225.2 466.6 222.7C451.1 207.4 431.1 195.8 410.2 187.2C368.3 169.7 313.7 160.1 256 160.1C234.1 160.1 212.7 161.5 192.2 164.2C192 162.9 192 161.5 192 160.1zM496 417L496 370.8C511.1 366.9 525.3 362.3 538.2 356.9C551.4 351.4 564.3 344.7 576 336.6L576 352C576 378.8 544.5 402.5 496 417zM496 321L496 288C496 283.5 495.6 279.2 495 275C510.5 271.1 525 266.4 538.2 260.8C551.4 255.2 564.3 248.6 576 240.5L576 255.9C576 282.7 544.5 306.4 496 320.9zM64 304L64 288C64 243.8 150 208 256 208C362 208 448 243.8 448 288L448 304C448 348.2 362 384 256 384C150 384 64 348.2 64 304zM448 400C448 444.2 362 480 256 480C150 480 64 444.2 64 400L64 384.6C75.6 392.7 88.5 399.3 101.8 404.9C143.7 422.4 198.3 432 256 432C313.7 432 368.3 422.3 410.2 404.9C423.4 399.4 436.3 392.7 448 384.6L448 400zM448 480.6L448 496C448 540.2 362 576 256 576C150 576 64 540.2 64 496L64 480.6C75.6 488.7 88.5 495.3 101.8 500.9C143.7 518.4 198.3 528 256 528C313.7 528 368.3 518.3 410.2 500.9C423.4 495.4 436.3 488.7 448 480.6z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-[#c6fb3d] mb-3">
                    Gold
                  </h3>
                  <p className="text-white/80 font-light mb-5">
                    Spot Gold and Gold Futures trading
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] rounded-full text-xs font-medium">
                    XAU/USD
                  </span>
                  <span className="px-3.5 py-1 bg-[#c6fb3d]/15 border border-[#c6fb3d]/30 text-[#c6fb3d] rounded-full text-xs font-medium">
                    Futures
                  </span>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* What You'll Learn (iZPAY Curriculum Cards) */}
      <section id="features" className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                What You&apos;ll <span className="text-[#c6fb3d]">Learn</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Comprehensive curriculum designed for results
              </p>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-7">
            {[
              {
                title: "Master the Trader's Mindset",
                items: [
                  "Risk Management",
                  "Capital Management",
                  "Trading Psychology",
                  "Control Greed",
                  "Stop Overtrading",
                  "Develop Your Own Trading Style",
                ],
              },
              {
                title: "Strategies for Every Market",
                items: [
                  "Volume-Based Strategies",
                  "Time-Based Strategies",
                  "Asset-Based Strategies: Crypto, Gold & US Markets",
                ],
              },
              {
                title: "Gold & Crypto Trading",
                items: [
                  "Gold Trading (Beginner to Advanced)",
                  "Crypto Trading (Beginner to Advanced)",
                  "Market Structure & Price Action",
                  "Daily Bias & Trade Planning",
                ],
              },
              {
                title: "Systems, Reviews & Live Sessions",
                items: [
                  "Risk Management & Capital Preservation",
                  "Trading Psychology & Discipline",
                  "Trade Reviews & Performance Analysis",
                  "How to Build and Follow a Trading System",
                  "Live Market Discussions & Q&A Sessions",
                ],
              },
            ].map((section, idx) => (
              <AnimateIn key={idx} variant="fadeInUp" delay={idx * 120}>
                <div className="izpay-card p-7 md:p-9 h-full">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-xl md:text-2xl font-semibold text-[#c6fb3d]">
                      {section.title}
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-[1.2px] px-3 py-1 rounded-full bg-[#c6fb3d]/15 text-[#c6fb3d]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {section.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={16}
                          className="text-[#c6fb3d] shrink-0 mt-0.5"
                        />
                        <span className="text-white/90 text-sm md:text-[15px] font-light">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Marathon (iZPAY 7c2e5ee6 Services Grid with Wave Halftone) */}
      <section className="py-20 md:py-24 px-5 sm:px-8 bg-[#0b0e0d] relative overflow-hidden">
        <WaveHalftoneBackdrop
          className="absolute inset-0 w-full h-full z-0"
          color="#c6fb3d"
          opacity={0.16}
        />

        <div className="max-w-[1290px] mx-auto relative z-10">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Why <span className="text-[#c6fb3d]">This Marathon?</span>
              </h2>
              <p className="text-white/80 text-base font-light">
                Built to deliver practical, repeatable trading mastery in 96
                intensive hours
              </p>
            </div>
          </AnimateIn>

          <MobileCarousel desktopClassName="grid-cols-2 lg:grid-cols-4 gap-6" slideClassName="w-[85%]">
            {whyMarathonItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <AnimateIn
                  key={idx}
                  variant="fadeInLeft"
                  delay={Math.min(idx * 150, 900)}
                >
                  <div className="izpay-card p-7 h-full flex flex-col">
                    <div className="mb-5 text-[#c6fb3d]">
                      <IconComp size={36} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#c6fb3d] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/80 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </AnimateIn>
              );
            })}
          </MobileCarousel>
        </div>
      </section>

      {/* Exclusive Perks (iZPAY 2-Column Stacked Circular Icon Boxes) */}
      <section className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Exclusive <span className="text-[#c6fb3d]">Perks</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Everything you get with enrollment
              </p>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Award size={24} />,
                title: "Offline Classroom Program",
                desc: "96 hours of in-person training, from fundamentals to advanced concepts in Gold and Crypto, with other serious traders.",
              },
              {
                icon: <TrendingUp size={24} />,
                title: "Live Market Discussions & Q&A",
                desc: "Join live sessions where mentors discuss the markets, review trades and answer your questions.",
              },
              {
                icon: <HousePlus size={24} />,
                title: "Premium Indicators ($1,000 value)",
                desc: "Get our premium indicators free with enrollment to support your trade planning.",
              },
              {
                icon: <DollarSign size={24} />,
                title: "Verified Mentor Trades",
                desc: "See the proof: check the trades given by our mentors at verifiedtrades.thetradercircle.com.",
              },
            ].map((perk, idx) => (
              <AnimateIn key={idx} variant="fadeInUp" delay={idx * 100}>
                <div className="izpay-card p-6 md:p-7 flex items-start gap-5 h-full">
                  <div className="izpay-icon-circle p-3.5 shrink-0">
                    {perk.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-[#c6fb3d] mb-1.5">
                      {perk.title}
                    </h4>
                    <p className="text-white/80 text-sm font-light leading-relaxed">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Bonuses + Program Fee */}
      <section id="bonuses" className="py-12 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto space-y-6">
          <AnimateIn variant="fadeInUp">
            <div className="rounded-2xl overflow-hidden border-2 border-[#c6fb3d] bg-[#1a1c1a]">
              <div className="bg-[#c6fb3d] px-6 sm:px-8 py-4">
                <h2 className="text-lg sm:text-xl font-bold uppercase text-[#151517]">
                  Exclusive Bonuses
                </h2>
              </div>
              <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 p-6 sm:p-8 items-center">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-[0.5px] text-[#c6fb3d] pb-2 border-b border-[#c6fb3d]">
                    <span>Bonus</span>
                    <span>Value</span>
                  </div>
                  <div className="py-4 border-b border-white/10">
                    <div className="flex justify-between font-bold text-white">
                      <span>5x: Lifetime Access</span>
                      <span>$2,000</span>
                    </div>
                    <p className="text-xs text-white/60 mt-1.5 max-w-sm">
                      Lifetime access to the 5x community, built around growing
                      your capital from x to 5x
                    </p>
                  </div>
                  <div className="flex justify-between font-bold text-white py-4 border-b border-[#c6fb3d]">
                    <span>Premium Indicators</span>
                    <span>$1,000</span>
                  </div>
                  <div className="flex justify-between font-bold text-white pt-4">
                    <span>Total Bonus Value</span>
                    <span className="text-[#c6fb3d]">$3,000 FREE</span>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-xs font-bold uppercase tracking-[0.5px] text-white/60">
                    Total Bonus Value
                  </p>
                  <p className="text-6xl sm:text-7xl font-bold text-[#c6fb3d] leading-tight">
                    $3,000
                  </p>
                  <span className="inline-block mt-2 px-6 py-1.5 rounded-full bg-[#f2f2ee] text-[#151517] text-sm font-bold uppercase">
                    Free
                  </span>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeInUp" delay={100}>
            <div className="rounded-2xl border-2 border-[#c6fb3d]/80 bg-black px-6 sm:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.5px] text-[#c6fb3d] mb-1">
                  Program Fee
                </p>
                <p className="text-sm text-white/65">
                  Traders Marathon Season 6, including all bonuses above
                </p>
              </div>
              <p className="text-4xl sm:text-5xl font-bold text-white whitespace-nowrap">
                ₹1,00,000 + GST
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Meet Your Mentors */}
      <section id="mentors" className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Meet Your <span className="text-[#c6fb3d]">Mentors</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Learn from industry experts with proven track records
              </p>
              <a
                href="https://verifiedtrades.thetradercircle.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 text-[#c6fb3d] font-semibold hover:underline"
              >
                See the proof: verifiedtrades.thetradercircle.com <ArrowRight size={16} />
              </a>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimateIn variant="fadeInLeft">
              <div className="izpay-card p-8 md:p-10 h-full">
                <div className="w-60 h-64 rounded-[22px] overflow-hidden border-2 border-[#c6fb3d]/40 mb-6 izpay-float-shadow">
                  <Image
                    src={YashSirImg}
                    alt="Yash Gupta"
                    width={300}
                    height={320}
                    className="w-full h-full object-cover"
                    suppressHydrationWarning
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1.5">
                  Yash Gupta
                </h3>
                <div className="text-[#c6fb3d] font-semibold text-sm uppercase tracking-[1px] mb-3">
                  12+ Years of Experience
                </div>
                <p className="text-white font-medium mb-3">
                  Specialization: Crypto &amp; Gold Markets
                </p>
                <p className="text-sm text-white/80 font-light leading-relaxed">
                  More than 12 years of experience in the Crypto and Gold
                  markets.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeInRight">
              <div className="izpay-card p-8 md:p-10 h-full">
                <div className="w-60 h-64 rounded-[22px] overflow-hidden border-2 border-[#c6fb3d]/40 mb-6 izpay-float-shadow">
                  <Image
                    src={SayyamImg}
                    alt="Sayyam Agarwal"
                    width={300}
                    height={320}
                    className="w-full h-full object-cover"
                    suppressHydrationWarning
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1.5">
                  Sayyam Agarwal
                </h3>
                <div className="text-[#c6fb3d] font-semibold text-sm uppercase tracking-[1px] mb-3">
                  12+ Years of Experience
                </div>
                <p className="text-white font-medium mb-3">
                  Specialization: Crypto &amp; Gold Markets
                </p>
                <p className="text-sm text-white/80 font-light leading-relaxed">
                  More than 12 years of experience in the Crypto and Gold
                  markets.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Join Our Trading Community / Discord (iZPAY 21a8f71b split layout) */}
      <section className="py-20 px-5 sm:px-8 bg-[#0b0e0d] relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/candle-chart-animated.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.12] pointer-events-none select-none"
        />
        <div className="max-w-[1290px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Column (Discord Card) */}
            <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
              <AnimateIn variant="fadeInLeft" className="w-full max-w-lg">
                <div className="izpay-card p-8 md:p-10 w-full">
                  <div className="flex flex-col items-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#c6fb3d] flex items-center justify-center mb-4 shadow-lg shadow-[#c6fb3d]/25">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-9 h-9"
                      >
                        <path
                          fill="#151517"
                          d="M524.5 133.8C524.3 133.5 524.1 133.2 523.7 133.1C485.6 115.6 445.3 103.1 404 96C403.6 95.9 403.2 96 402.9 96.1C402.6 96.2 402.3 96.5 402.1 96.9C396.6 106.8 391.6 117.1 387.2 127.5C342.6 120.7 297.3 120.7 252.8 127.5C248.3 117 243.3 106.8 237.7 96.9C237.5 96.6 237.2 96.3 236.9 96.1C236.6 95.9 236.2 95.9 235.8 95.9C194.5 103 154.2 115.5 116.1 133C115.8 133.1 115.5 133.4 115.3 133.7C39.1 247.5 18.2 358.6 28.4 468.2C28.4 468.5 28.5 468.7 28.6 469C28.7 469.3 28.9 469.4 29.1 469.6C73.5 502.5 123.1 527.6 175.9 543.8C176.3 543.9 176.7 543.9 177 543.8C177.3 543.7 177.7 543.4 177.9 543.1C189.2 527.7 199.3 511.3 207.9 494.3C208 494.1 208.1 493.8 208.1 493.5C208.1 493.2 208.1 493 208 492.7C207.9 492.4 207.8 492.2 207.6 492.1C207.4 492 207.2 491.8 206.9 491.7C191.1 485.6 175.7 478.3 161 469.8C160.7 469.6 160.5 469.4 160.3 469.2C160.1 469 160 468.6 160 468.3C160 468 160 467.7 160.2 467.4C160.4 467.1 160.5 466.9 160.8 466.7C163.9 464.4 167 462 169.9 459.6C170.2 459.4 170.5 459.2 170.8 459.2C171.1 459.2 171.5 459.2 171.8 459.3C268 503.2 372.2 503.2 467.3 459.3C467.6 459.2 468 459.1 468.3 459.1C468.6 459.1 469 459.3 469.2 459.5C472.1 461.9 475.2 464.4 478.3 466.7C478.5 466.9 478.7 467.1 478.9 467.4C479.1 467.7 479.1 468 479.1 468.3C479.1 468.6 479 468.9 478.8 469.2C478.6 469.5 478.4 469.7 478.2 469.8C463.5 478.4 448.2 485.7 432.3 491.6C432.1 491.7 431.8 491.8 431.6 492C431.4 492.2 431.3 492.4 431.2 492.7C431.1 493 431.1 493.2 431.1 493.5C431.1 493.8 431.2 494 431.3 494.3C440.1 511.3 450.1 527.6 461.3 543.1C461.5 543.4 461.9 543.7 462.2 543.8C462.5 543.9 463 543.9 463.3 543.8C516.2 527.6 565.9 502.5 610.4 469.6C610.6 469.4 610.8 469.2 610.9 469C611 468.8 611.1 468.5 611.1 468.2C623.4 341.4 590.6 231.3 524.2 133.7zM222.5 401.5C193.5 401.5 169.7 374.9 169.7 342.3C169.7 309.7 193.1 283.1 222.5 283.1C252.2 283.1 275.8 309.9 275.3 342.3C275.3 375 251.9 401.5 222.5 401.5zM417.9 401.5C388.9 401.5 365.1 374.9 365.1 342.3C365.1 309.7 388.5 283.1 417.9 283.1C447.6 283.1 471.2 309.9 470.7 342.3C470.7 375 447.5 401.5 417.9 401.5z"
                        />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white text-center">
                      You&apos;re Invited!
                    </h2>
                    <p className="text-sm text-white/70 mt-1">
                      Join the official community server.
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-white/85 font-light mb-6">
                      Chat with other members, get exclusive updates,
                      participate in events, and get help from the team.
                    </p>

                    <div className="flex items-center justify-center space-x-2 text-white/80 mb-8 text-sm">
                      <span className="w-3 h-3 bg-[#c6fb3d] rounded-full animate-pulse" />
                      <span>
                        <strong className="text-white">50+</strong> Members
                        Online
                      </span>
                      <span className="w-2 h-2 bg-white/30 rounded-full" />
                      <span>
                        <strong className="text-white">200+</strong> Total
                        Members
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/message/CUFJQJP3AXP2J1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full izpay-btn-primary py-4 px-6 text-center text-sm"
                  >
                    Join Discord
                  </a>
                </div>
              </AnimateIn>
            </div>

            {/* Right Column (Floating Community Avatars + Copy) */}
            <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
              <AnimateIn variant="fadeInRight" className="flex flex-col">
                <div className="relative w-full h-72 md:h-80 mb-10">
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "4%", top: "6%",
                      "--dx": "10px",
                      "--dy": "-14px",
                      "--dur": "8.5s",
                      "--delay": "0.12s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-1.png"
                      alt="Community member 1"
                      width={80}
                      height={80}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "26%", top: "40%",
                      "--dx": "-12px",
                      "--dy": "12px",
                      "--dur": "8.0s",
                      "--delay": "0.24s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-2.png"
                      alt="Community member 2"
                      width={80}
                      height={80}
                      className="w-20 h-20 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "58%", top: "2%",
                      "--dx": "8px",
                      "--dy": "-10px",
                      "--dur": "6.0s",
                      "--delay": "0.36s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-3.png"
                      alt="Community member 3"
                      width={80}
                      height={80}
                      className="w-14 h-14 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "2%", top: "58%",
                      "--dx": "-9px",
                      "--dy": "14px",
                      "--dur": "5.5s",
                      "--delay": "0.48s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-4.png"
                      alt="Community member 4"
                      width={80}
                      height={80}
                      className="w-14 h-14 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "80%", top: "38%",
                      "--dx": "12px",
                      "--dy": "-12px",
                      "--dur": "9.0s",
                      "--delay": "0.60s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-5.png"
                      alt="Community member 5"
                      width={80}
                      height={80}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "42%", top: "0%",
                      "--dx": "-8px",
                      "--dy": "10px",
                      "--dur": "7.0s",
                      "--delay": "0.72s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-6.png"
                      alt="Community member 6"
                      width={80}
                      height={80}
                      className="w-12 h-12 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "50%", top: "66%",
                      "--dx": "10px",
                      "--dy": "-14px",
                      "--dur": "6.5s",
                      "--delay": "0.84s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-7.png"
                      alt="Community member 7"
                      width={80}
                      height={80}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "20%", top: "8%",
                      "--dx": "-11px",
                      "--dy": "12px",
                      "--dur": "6.0s",
                      "--delay": "0.96s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-8.png"
                      alt="Community member 8"
                      width={80}
                      height={80}
                      className="w-12 h-12 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "72%", top: "8%",
                      "--dx": "9px",
                      "--dy": "-10px",
                      "--dur": "8.0s",
                      "--delay": "1.08s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-9.png"
                      alt="Community member 9"
                      width={80}
                      height={80}
                      className="w-16 h-16 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "26%", top: "78%",
                      "--dx": "-10px",
                      "--dy": "14px",
                      "--dur": "7.5s",
                      "--delay": "1.20s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-10.png"
                      alt="Community member 10"
                      width={80}
                      height={80}
                      className="w-14 h-14 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                      style={{ objectPosition: "center 30%" }}
                    />
                  </span>
                  <span
                    className="avatar-bubble absolute"
                    style={{
                      left: "86%", top: "68%",
                      "--dx": "8px",
                      "--dy": "-12px",
                      "--dur": "7.0s",
                      "--delay": "1.32s",
                    } as React.CSSProperties}
                  >
                    <Image
                      src="/avatars/avatar-11.png"
                      alt="Community member 11"
                      width={80}
                      height={80}
                      className="w-14 h-14 rounded-full object-cover border-4 border-[#131716] ring-2 ring-[#c6fb3d]/40 shadow-lg hover:scale-110 transition-transform duration-300"
                    />
                  </span>
                </div>

                <div className="text-center lg:text-left order-first lg:order-none mb-8 lg:mb-0">
                  <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                    Join Our{" "}
                    <span className="text-[#c6fb3d]">Trading Community</span>
                  </h2>
                  <p className="text-base md:text-lg text-white/80 font-light leading-relaxed">
                    Join our Discord community to learn directly from active
                    traders, and get support whenever you need it.
                  </p>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* Proven Results (iZPAY Angled Trapezoid Banner — matches testi-bg@2x.png / 79756e21) */}
      <section className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-16">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Proven <span className="text-[#c6fb3d]">Results</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Real success stories from previous marathoners
              </p>
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeIn">
            <div className="relative pt-8">
              {/* Top-Center Floating Emblem (matches iZPAY quote icon 7e3b5043) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-16 h-16 rounded-full bg-[#0b0e0d] border-4 border-[#c6fb3d] flex items-center justify-center shadow-xl">
                <Trophy size={28} className="text-[#c6fb3d]" />
              </div>

              {/* Angled Trapezoidal Lime Card */}
              <div
                className="relative rounded-[32px] bg-[#c6fb3d] text-[#151517] px-6 sm:px-12 pt-14 pb-12 shadow-2xl overflow-hidden"
                style={{
                  clipPath: "polygon(1.5% 4%, 99% 0%, 97.5% 100%, 0% 96%)",
                }}
              >
                <BannerHalftoneWave
                  className="absolute inset-0 w-full h-full z-0"
                  color="#151517"
                  opacity={0.1}
                />

                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-[#151517]">
                    Success from Seasons 1 to 5
                  </h3>

                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-[#0b0e0d] text-white rounded-2xl p-6 text-center shadow-lg">
                      <div className="text-[#c6fb3d] text-3xl md:text-4xl font-bold mb-2">
                        2x
                      </div>
                      <p className="font-medium text-white">Capital Doubled</p>
                      <p className="text-xs text-white/65 mt-1.5">
                        Within first month
                      </p>
                    </div>
                    <div className="bg-[#0b0e0d] text-white rounded-2xl p-6 text-center shadow-lg">
                      <div className="text-[#c6fb3d] text-3xl md:text-4xl font-bold mb-2">
                        3-4%
                      </div>
                      <p className="font-medium text-white">Monthly Returns</p>
                      <p className="text-xs text-white/65 mt-1.5">
                        Consistent profits
                      </p>
                    </div>
                    <div className="bg-[#0b0e0d] text-white rounded-2xl p-6 text-center shadow-lg">
                      <div className="text-[#c6fb3d] text-3xl md:text-4xl font-bold mb-2">
                        100+
                      </div>
                      <p className="font-medium text-white">
                        Successful Traders
                      </p>
                      <p className="text-xs text-white/65 mt-1.5">
                        From all seasons
                      </p>
                    </div>
                  </div>

                  <p className="text-center text-[#151517]/85 text-sm font-medium max-w-3xl mx-auto">
                    <strong>Disclaimer:</strong> Trading involves risk. Past
                    performance does not guarantee future results. Only trade
                    with capital you can afford to risk.
                  </p>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonial />

      {/* Simple Pricing (Updated: Date 18 Jan 2027, Fees: 1L + GST) */}
      {/* <section id="pricing" className="py-20 px-5 sm:px-8 bg-[#0b0e0d] relative overflow-hidden">
        <img
          src="/candle-chart-animated.svg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.12] pointer-events-none select-none"
        />
        <div className="max-w-[1290px] mx-auto relative z-10">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Simple <span className="text-[#c6fb3d]">Pricing</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Invest in your trading future • Next Batch:{" "}
                <strong className="text-[#c6fb3d]">18 Jan 2027</strong>
              </p>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

            <AnimateIn variant="fadeInLeft">
              <div className="izpay-card p-8 md:p-10 h-full">
                <div className="flex items-center justify-between gap-2 mb-6">
                  <h3 className="text-2xl font-bold text-white">Program Fee</h3>
                  <span className="px-3.5 py-1 rounded-full bg-[#c6fb3d] text-[#151517] text-xs font-bold uppercase tracking-[0.8px]">
                    18 Jan 2027
                  </span>
                </div>
                <div className="mb-6">
                  <div className="text-4xl sm:text-5xl font-bold text-[#c6fb3d] mb-2">
                    ₹1L + GST
                  </div>
                  <p className="text-white/80 font-light">
                    Total Program Investment (₹1,00,000 + 18% GST)
                  </p>
                </div>
                <div className="space-y-3.5 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#c6fb3d] rounded-full shrink-0" />
                    <span className="text-white/90 text-sm md:text-base">
                      Batch Start Date: 18 Jan 2027
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#c6fb3d] rounded-full shrink-0" />
                    <span className="text-white/90 text-sm md:text-base">
                      Fees: ₹1,00,000 + GST (18% GST applicable)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#c6fb3d] rounded-full shrink-0" />
                    <span className="text-white/90 text-sm md:text-base">
                      Registration: ₹5,000
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#c6fb3d] rounded-full shrink-0" />
                    <span className="text-white/90 text-sm md:text-base">
                      Balance: ₹95,000 + GST before program starts
                    </span>
                  </div>
                </div>
              </div>
            </AnimateIn>


            <AnimateIn variant="fadeInRight">
              <div className="izpay-card p-8 md:p-10 h-full">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Payment Methods
                </h3>
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3 p-4 bg-[#0b0e0d]/75 rounded-xl border border-white/10 hover:border-[#c6fb3d]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💳</span>
                      <span className="text-white">Credit/Debit Cards</span>
                    </div>
                    <span className="text-[#c6fb3d] text-xs font-medium">
                      *Charges applicable
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4 bg-[#0b0e0d]/75 rounded-xl border border-white/10 hover:border-[#c6fb3d]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🏦</span>
                      <span className="text-white">Net Banking</span>
                    </div>
                    <span className="text-[#c6fb3d] text-xs font-medium">
                      *Available
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4 bg-[#0b0e0d]/75 rounded-xl border border-white/10 hover:border-[#c6fb3d]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📱</span>
                      <span className="text-white">UPI Payment</span>
                    </div>
                    <span className="text-[#c6fb3d] text-xs font-medium">
                      *No charges
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4 bg-[#0b0e0d]/75 rounded-xl border border-white/10 hover:border-[#c6fb3d]/40 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💰</span>
                      <span className="text-white">Bank Transfer</span>
                    </div>
                    <span className="text-white/60 text-xs">NEFT / IMPS</span>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setIsPaymentModalOpen(true)}
              className="izpay-btn-primary px-12 py-4 text-sm cursor-pointer"
            >
              Register Now
            </button>
          </div>
        </div>
      </section> */}

      {/* iZPAY Highlight CTA Banner (matches bf69e52 + halftone-subs-white@2x.png) */}
      <section className="py-12 px-5 sm:px-8 bg-[#0b0e0d]" id="reserve">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="relative rounded-[30px] overflow-hidden bg-gradient-to-br from-[#c6fb3d] to-[#9cd316] text-[#151517] px-8 py-12 md:px-14 md:py-14 shadow-2xl">
              <BannerHalftoneWave
                className="absolute inset-0 w-full h-full z-0"
                color="#151517"
                opacity={0.14}
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[1.8px] mb-2 text-[#151517]/80">
                    Traders Marathon • 18 Jan 2027
                  </p>
                  <h2 className="text-3xl md:text-[42px] font-bold leading-[1.15] text-[#151517]">
                    Ready to Transform Your Trading Career?
                  </h2>
                  <p className="text-base md:text-lg text-[#151517]/85 font-medium mt-3">
                    Program Fee: ₹1,00,000 + GST (includes $3,000 bonuses) • Next Cohort Starts 18 Jan 2027
                  </p>
                </div>
                <div className="shrink-0">
                  <button
                    onClick={() => scrollToSection("register")}
                    className="px-9 py-4 rounded-full bg-[#0b0e0d] text-white hover:bg-black font-bold text-sm uppercase tracking-[1.5px] transition-all hover:scale-105 shadow-xl cursor-pointer inline-flex items-center gap-2.5"
                  >
                    Reserve Your Seat <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <div className="text-center mb-14 max-w-2xl mx-auto">
              <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] mb-3 text-white">
                Ready to <span className="text-[#c6fb3d]">Transform?</span>
              </h2>
              <p className="text-white/80 text-base md:text-lg font-light">
                Join Traders Marathon Season 6 and start your journey toward
                consistent profits
              </p>
            </div>
          </AnimateIn>

          <div className="grid md:grid-cols-3 gap-7 mb-12">
            <AnimateIn variant="fadeInLeft" delay={0}>
              <div className="izpay-card p-8 text-center h-full">
                <div className="izpay-icon-circle w-16 h-16 flex items-center justify-center mx-auto mb-5">
                  <Phone size={26} />
                </div>
                <h3 className="font-semibold text-lg text-[#c6fb3d] mb-2">
                  Call Us
                </h3>
                <p className="text-white mb-1.5">+91 9266400402</p>
                <p className="text-sm text-white/65 font-light">
                  Available Mon-Fri, 10 AM - 6 PM
                </p>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeInLeft" delay={200}>
              <div className="izpay-card p-8 text-center h-full">
                <div className="izpay-icon-circle w-16 h-16 flex items-center justify-center mx-auto mb-5">
                  <Mail size={26} />
                </div>
                <h3 className="font-semibold text-lg text-[#c6fb3d] mb-2">
                  Email Us
                </h3>
                <p className="text-white mb-1.5">support@tradecartel.in</p>
                <p className="text-sm text-white/65 font-light">
                  We&apos;ll respond within 24 hours
                </p>
              </div>
            </AnimateIn>

            <AnimateIn variant="fadeInLeft" delay={400}>
              <div className="izpay-card p-8 text-center h-full">
                <div className="izpay-icon-circle w-16 h-16 flex items-center justify-center mx-auto mb-5">
                  <MapPin size={26} />
                </div>
                <h3 className="font-semibold text-lg text-[#c6fb3d] mb-2">
                  Visit Us
                </h3>
                <p className="text-white/90 text-sm mb-2 leading-relaxed">
                  LEVIOSA GLOBAL SOLUTIONS PRIVATE LIMITED, Tower A, 8th floor,
                  Baharampur Naya, Sector 61, Gurugram, Ghata, Haryana 122098
                </p>
                <p className="text-sm text-white/65 font-light">
                  11 AM - 7 PM, Mon-Fri
                </p>
              </div>
            </AnimateIn>
          </div>

          <AnimateIn variant="fadeInUp">
            <div id="register" className="izpay-card p-8 md:p-12 scroll-mt-24">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-white">
                Registration <span className="text-[#c6fb3d]">Form</span>
              </h3>
              <form
                className={`space-y-6 max-w-2xl mx-auto transition-opacity duration-300 ${
                  isSubmitting ? "opacity-60" : ""
                }`}
                onSubmit={handleEnquirySubmit}
              >{formError && (
                  <div
                    role="alert"
                    className="w-full rounded-xl border border-red-500/60 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                  >
                    {formError}
                  </div>
                )}
                <input name="name" type="text" placeholder="Name *" required className="w-full bg-[#0b0e0d] border-b-2 border-[#c6fb3d]/60 focus:border-[#c6fb3d] rounded-t-xl px-4 py-3.5 text-white placeholder-white/45 focus:outline-none transition-all" />
                <div className="grid md:grid-cols-2 gap-5">
                  <input name="phone" type="tel" placeholder="Contact No. *" required pattern="[0-9+\- ]{10,15}" className="bg-[#0b0e0d] border-b-2 border-[#c6fb3d]/60 focus:border-[#c6fb3d] rounded-t-xl px-4 py-3.5 text-white placeholder-white/45 focus:outline-none transition-all" />
                  <input name="email" type="email" placeholder="Email *" required autoComplete="off" suppressHydrationWarning className="bg-[#0b0e0d] border-b-2 border-[#c6fb3d]/60 focus:border-[#c6fb3d] rounded-t-xl px-4 py-3.5 text-white placeholder-white/45 focus:outline-none transition-all" />
                </div>
                <fieldset className="space-y-3">
                  <legend className="text-white font-medium mb-3">
                    What is your current occupation? <span className="text-[#c6fb3d]">*</span>
                  </legend>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="occupation" value="Student" required className="accent-[#c6fb3d] w-4 h-4" />
                      Student
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="occupation" value="Working Professional" required className="accent-[#c6fb3d] w-4 h-4" />
                      Working Professional
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="occupation" value="Business" required className="accent-[#c6fb3d] w-4 h-4" />
                      Business
                    </label>
                  </div>
                </fieldset>
                <div className="grid md:grid-cols-2 gap-5">
                  <input name="city" type="text" placeholder="City" className="bg-[#0b0e0d] border-b-2 border-[#c6fb3d]/60 focus:border-[#c6fb3d] rounded-t-xl px-4 py-3.5 text-white placeholder-white/45 focus:outline-none transition-all" />
                  <input name="state" type="text" placeholder="State" className="bg-[#0b0e0d] border-b-2 border-[#c6fb3d]/60 focus:border-[#c6fb3d] rounded-t-xl px-4 py-3.5 text-white placeholder-white/45 focus:outline-none transition-all" />
                </div>
                <fieldset className="space-y-3">
                  <legend className="text-white font-medium mb-3">
                    How many years of experience you have in trading? <span className="text-[#c6fb3d]">*</span>
                  </legend>
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="experience" value="0 to 1 Year" required className="accent-[#c6fb3d] w-4 h-4" />
                      0 to 1 Year
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="experience" value="1 to 3 Years" required className="accent-[#c6fb3d] w-4 h-4" />
                      1 to 3 Years
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer text-white/90">
                      <input type="radio" name="experience" value="More than 3 Years" required className="accent-[#c6fb3d] w-4 h-4" />
                      More than 3 Years
                    </label>
                  </div>
                </fieldset>
                <button
                  type="submit"
                  className="w-full izpay-btn-primary px-8 py-4 text-sm disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-5 sm:px-8 bg-[#0b0e0d]">
        <div className="max-w-[1290px] mx-auto">
          <AnimateIn variant="fadeInUp">
            <h2 className="text-[32px] md:text-[46px] font-semibold text-white mb-10 text-center">
              Explore Our <span className="text-[#c6fb3d]">Gallery</span>
            </h2>
          </AnimateIn>

          <div className="rounded-[24px] p-4 bg-[#131716] border border-white/10">
            <MobileCarousel
              desktopClassName="grid-cols-2 lg:grid-cols-4 lg:auto-rows-[210px] lg:grid-flow-row-dense gap-4"
              slideClassName="w-[88%] h-64"
            >
              {galleryData.map((item) => (
                <GalleryItem key={item.id} {...item} />
              ))}
            </MobileCarousel>
          </div>
        </div>
      </section>

      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}
