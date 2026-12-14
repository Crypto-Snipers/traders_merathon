"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import AnimateIn from "./AnimateIn";

interface TestimonialItem {
  name: string;
  role: string;
  feedback?: string;
  rating?: number;
  avatar?: string;
  /** Optional video: an .mp4 path/URL (e.g. "/testimonials/ravi.mp4") or a YouTube link. */
  video?: string;
  /** Optional poster image shown before an .mp4 plays. */
  poster?: string;
}

// Converts a YouTube or Google Drive link to an embeddable URL, or returns null.
const getEmbedUrl = (url: string): string | null => {
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return null;
};

// TODO: DEMO CONTENT. Replace these entries (names and feedback) with real 5x community feedback before launch.
// To add a video to a card, set `video` (and optionally `poster`), e.g.
//   video: "/testimonials/ravi.mp4", "https://youtu.be/xxxxxxxxxxx" or a Google Drive file link
const testimonials: TestimonialItem[] = [
  {
    name: "Kunal",
    role: "5x community member",
    video:
      "https://drive.google.com/file/d/1O4_frfk_UvjwPSzzaJbxLSaVEmTbKryO/view",
    rating: 5,
  },
  ...(
    [
      ["Prince Kaushik", "1UUWWLBVQCOcObMLcGMYum_4k7IW7ZuGv"],
      ["Ajit", "1_i0ZAiCGIGHcKBCF_gF7_hQQb9SqHeA_"],
      ["Jatin Paliwal", "1S_Sym-rz-c0mkAGKW9NaDkwDzRZC0Xu_"],
      ["Rawal", "1ybEdtpsCYasFmTTvLI4FMsYw6UgbWWV4"],
      ["Astithva Aggrawal", "172oFcY2pOvtlkMjAXQa9k4n0MzLeefmq"],
      ["Kuldeep", "1fLqs58T8ygQeX2SDH-18WlHZZS7yItFq"],
      ["Devanand", "1cffThFQzEGDn18bDv6gBU_N22BAH8yiY"],
    ] as const
  ).map(([name, id]) => ({
    name,
    role: "5x community member",
    rating: 5,
    video: `https://drive.google.com/file/d/${id}/view`,
  })),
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
    "size-10 rounded-lg border border-[#1e50d9] flex items-center justify-center transition-all cursor-pointer";

  return (
    <section id="feedback" className="py-16 lg:py-24 px-5 sm:px-8 bg-[#f4f7fd]">
      <div className="max-w-[1290px] mx-auto flex flex-col lg:flex-row lg:items-center gap-12 md:gap-16 lg:gap-24">
        {/* Left: heading + controls */}
        <AnimateIn variant="fadeInLeft" className="lg:w-[340px] shrink-0">
          <div className="space-y-4">
            <p className="text-[#1e50d9] text-sm font-medium uppercase tracking-[1px]">
              Real Traders
            </p>
            <h2 className="text-[32px] md:text-[46px] font-semibold leading-[1.15] text-[#0a1122]">
              What Our <span className="tc-gradient-text">5x Community</span>{" "}
              Says
            </h2>
            <p className="text-[#475067] text-lg font-light">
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
                  ? "bg-[#1e50d9] text-[#fff] hover:brightness-110"
                  : "text-[#1e50d9] opacity-40 cursor-not-allowed"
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
                  ? "bg-[#1e50d9] text-[#fff] hover:brightness-110"
                  : "text-[#1e50d9] opacity-40 cursor-not-allowed"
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
                <div className="izpay-card h-full min-h-[460px] md:min-h-[520px] p-7 flex flex-col gap-4 border border-[#e3e9f5] hover:border-[#1e50d9]/70 transition-colors duration-300">
                  {t.video && (
                    <div className={`relative w-full ${t.feedback ? "aspect-video" : "flex-1 min-h-[220px]"} rounded-xl overflow-hidden bg-black border border-[#e3e9f5]`}>
                      {getEmbedUrl(t.video) ? (
                        <iframe
                          src={getEmbedUrl(t.video)!}
                          title={`${t.name} testimonial`}
                          loading="lazy"
                          allow="autoplay; accelerometer; encrypted-media; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full"
                        />
                      ) : null}
                      {getEmbedUrl(t.video)?.includes("drive.google.com") && (
                        // Covers Drive's "open in new window" button (top-right) so it can't be seen or clicked.
                        <div
                          aria-hidden
                          className="absolute top-0 right-0 w-16 h-16 bg-black z-10"
                        />
                      )}
                      {getEmbedUrl(t.video) ? null : (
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
                      <div className="size-10 rounded-full bg-[#1e50d9]/20 border border-[#1e50d9]/40 text-[#1e50d9] flex items-center justify-center font-semibold">
                        {t.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="text-[#0a1122] font-medium">{t.name}</h4>
                      <p className="text-[#667089] text-sm">{t.role}</p>
                    </div>
                  </div>
                  {t.rating !== undefined && (
                    <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          size={16}
                          className={
                            s < t.rating!
                              ? "text-[#1e50d9] fill-[#1e50d9]"
                              : "text-[#c5cee0]"
                          }
                        />
                      ))}
                    </div>
                  )}
                  {t.feedback && (
                    <p className="text-[#475067] text-sm leading-relaxed font-light italic">
                      {t.feedback}
                    </p>
                  )}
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
