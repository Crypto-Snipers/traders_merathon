"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import AnimateIn from "./AnimateIn";

interface TestimonialItem {
  name: string;
  role: string;
  feedback: string;
  rating: number;
  avatar?: string;
  /** Optional video: an .mp4 path/URL (e.g. "/testimonials/ravi.mp4") or a YouTube link. */
  video?: string;
  /** Optional poster image shown before an .mp4 plays. */
  poster?: string;
}

// Converts a YouTube watch/short link to an embeddable URL, or returns null.
const getYouTubeEmbed = (url: string): string | null => {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
};

// TODO: DEMO CONTENT. Replace these entries (names and feedback) with real 5x community feedback before launch.
// To add a video to a card, set `video` (and optionally `poster`), e.g.
//   video: "/testimonials/ravi.mp4"  or  video: "https://youtu.be/xxxxxxxxxxx"
const testimonials: TestimonialItem[] = [
  {
    name: "Member name",
    role: "5x community member",
    feedback:
      "The 96-hour offline format really worked for me. The mentors explained risk management and capital management in a way I could apply immediately. I stopped overtrading and now plan every trade before entering. The live Q&A sessions cleared a lot of my doubts.",
    rating: 5,
  },
  {
    name: "Member name",
    role: "5x community member",
    feedback:
      "I came in as a beginner and was nervous about Gold and Crypto. The classes went step by step, from market structure to daily bias and trade planning. Reviewing real trades with the mentors showed me exactly where I was going wrong. Highly recommend it to new traders.",
    rating: 5,
  },
  {
    name: "Member name",
    role: "5x community member",
    feedback:
      "What stood out was the focus on psychology and discipline, not just strategies. I learned when to take profit and walk away instead of getting greedy. The 5x community has been a great support since the program ended.",
    rating: 5,
  },
  {
    name: "Member name",
    role: "5x community member",
    feedback:
      "I had been trading for a couple of years without a proper system. This program helped me build and follow my own trading style. The volume-based and time-based strategies were very practical. The mentors are approachable and always ready to help.",
    rating: 5,
  },
];

const Testimonial: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    const el = trackRef.current;
    el?.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el?.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>("[data-slide]");
    const step = slide ? slide.offsetWidth + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const btn =
    "size-10 rounded-lg border border-[#c6fb3d] flex items-center justify-center transition-all cursor-pointer";

  return (
    <section className="py-16 lg:py-24 px-5 sm:px-8 bg-[#0b0e0d]">
      <div className="max-w-[1290px] mx-auto flex flex-col lg:flex-row lg:items-center gap-12 md:gap-16 lg:gap-24">
        {/* Left: heading + controls */}
        <AnimateIn variant="fadeInLeft" className="lg:w-[340px] shrink-0">
          <div className="space-y-4">
            <p className="text-[#c6fb3d] text-sm font-medium uppercase tracking-[1px]">
              Real Traders
            </p>
            <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] text-white">
              What Our <span className="text-[#c6fb3d]">5x Community</span>{" "}
              Says
            </h2>
            <p className="text-white/80 text-lg font-light">
              Feedback on our mentors from members of the 5x community.
            </p>
          </div>
          <div className="mt-10 flex gap-4">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className={`${btn} ${
                canPrev
                  ? "bg-[#c6fb3d] text-[#0b0e0d] hover:brightness-110"
                  : "text-[#c6fb3d] opacity-40 cursor-not-allowed"
              }`}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className={`${btn} ${
                canNext
                  ? "bg-[#c6fb3d] text-[#0b0e0d] hover:brightness-110"
                  : "text-[#c6fb3d] opacity-40 cursor-not-allowed"
              }`}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </AnimateIn>

        {/* Right: carousel (1 slide on mobile, 2 from md) */}
        <div className="min-w-0 flex-1">
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto py-4 -my-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-slide
                className="snap-start shrink-0 w-full md:w-[calc(50%-12px)]"
              >
                <div className="izpay-card h-full p-7 flex flex-col gap-5 border border-white/10 hover:border-[#c6fb3d]/70 transition-colors duration-300">
                  {t.video && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
                      {getYouTubeEmbed(t.video) ? (
                        <iframe
                          src={getYouTubeEmbed(t.video)!}
                          title={`${t.name} testimonial`}
                          loading="lazy"
                          allow="accelerometer; encrypted-media; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                        />
                      ) : (
                        <video
                          src={t.video}
                          poster={t.poster}
                          controls
                          playsInline
                          preload="metadata"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    {t.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="size-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="size-10 rounded-full bg-[#c6fb3d]/20 border border-[#c6fb3d]/40 text-[#c6fb3d] flex items-center justify-center font-semibold">
                        {t.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="text-white font-medium">{t.name}</h4>
                      <p className="text-white/70 text-sm">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        size={22}
                        className={
                          s < t.rating
                            ? "text-[#c6fb3d] fill-[#c6fb3d]"
                            : "text-white/25"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-white/80 font-light italic">
                    {t.feedback}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
