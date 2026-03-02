"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Star,
  Clock,
  Shield,
  MessageCircle,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Button, Badge } from "@/components/atoms";
import { useBooking } from "@/components/providers/BookingProvider";
import { formatPrice, formatDuration } from "@/lib/format";
import {
  getTransportImage,
  getJourneyHighlights,
} from "@/lib/images";

interface ConciergeIntroProps {
  onClose: () => void;
  onProceedToPayment: () => void;
}

// Coordinator data
const coordinator = {
  name: "Yuki Tanaka",
  nameJa: "田中 ゆき",
  title: "Senior Travel Coordinator",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  rating: 4.9,
  trips: 847,
};

export default function ConciergeIntro({
  onClose,
  onProceedToPayment,
}: ConciergeIntroProps) {
  const booking = useBooking();
  const route = booking.selectedRoute;
  const [phase, setPhase] = useState<"greeting" | "highlights" | "ready">(
    "greeting"
  );

  const highlights = booking.destination
    ? getJourneyHighlights(booking.destination.id)
    : [];

  // Auto-progress through phases
  useEffect(() => {
    const t1 = setTimeout(() => setPhase("highlights"), 2400);
    const t2 = setTimeout(() => setPhase("ready"), 4800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" />

      {/* Content */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 280, damping: 32 }}
        className="relative z-10 flex-1 flex flex-col mt-6 bg-surface rounded-t-[32px] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-gold" />
            <span className="text-xs text-gold font-medium uppercase tracking-wider">
              Your coordinator
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-surface-elevated border border-surface-overlay flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6">
          {/* ── Coordinator Profile ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center mb-6"
          >
            {/* Avatar with gold ring */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.3,
              }}
              className="relative mb-4"
            >
              <div className="w-24 h-24 rounded-full p-[3px] bg-gradient-to-br from-gold to-gold-dark">
                <img
                  src={coordinator.avatar}
                  alt={coordinator.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              {/* Online indicator */}
              <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-surface flex items-center justify-center">
                <span className="text-[8px] text-white font-bold">ON</span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl font-display font-bold text-text-primary"
            >
              {coordinator.name}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-text-tertiary mt-0.5"
            >
              {coordinator.title}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4 mt-3"
            >
              <span className="flex items-center gap-1 text-xs text-text-secondary">
                <Star size={12} className="text-gold fill-gold" />
                {coordinator.rating}
              </span>
              <span className="w-px h-3 bg-surface-overlay" />
              <span className="text-xs text-text-secondary">
                {coordinator.trips} trips arranged
              </span>
            </motion.div>
          </motion.div>

          {/* ── Chat-style greeting ── */}
          <AnimatePresence>
            {(phase === "greeting" ||
              phase === "highlights" ||
              phase === "ready") && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mb-5"
              >
                <div className="flex gap-3">
                  <img
                    src={coordinator.avatar}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-1"
                  />
                  <div className="flex-1">
                    <div className="bg-surface-elevated rounded-2xl rounded-tl-md p-4 border border-surface-overlay/40">
                      <p className="text-sm text-text-primary leading-relaxed">
                        Welcome! I&apos;m Yuki, and I&apos;ll be coordinating your
                        journey from{" "}
                        <span className="text-gold font-medium">
                          {booking.origin?.name}
                        </span>{" "}
                        to{" "}
                        <span className="text-gold font-medium">
                          {booking.destination?.name}
                        </span>
                        .
                      </p>
                      <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                        I&apos;ve personally verified every vehicle and pilot for
                        your route. Let me show you what awaits.
                      </p>
                    </div>
                    <p className="text-[10px] text-text-tertiary mt-1 ml-1">
                      Just now
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Journey Highlights ── */}
          <AnimatePresence>
            {(phase === "highlights" || phase === "ready") && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={12} className="text-gold" />
                  <span className="text-xs text-text-tertiary uppercase tracking-wider font-medium">
                    What awaits you
                  </span>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
                  {highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.15 }}
                      className="flex-shrink-0 w-44"
                    >
                      <div className="rounded-2xl overflow-hidden border border-surface-overlay/40">
                        <div className="relative h-28">
                          <img
                            src={h.image}
                            alt={h.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                        <div className="p-3 bg-surface-elevated">
                          <p className="text-xs font-semibold text-text-primary">
                            {h.title}
                          </p>
                          <p className="text-[10px] text-text-tertiary mt-0.5 leading-relaxed">
                            {h.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Journey Route Preview (visual) ── */}
          <AnimatePresence>
            {phase === "ready" && route && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-5"
              >
                <div className="flex gap-3 mb-3">
                  <img
                    src={coordinator.avatar}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-1"
                  />
                  <div className="flex-1">
                    <div className="bg-surface-elevated rounded-2xl rounded-tl-md p-4 border border-surface-overlay/40">
                      <p className="text-sm text-text-primary leading-relaxed">
                        Your route is all set! Here&apos;s the journey I&apos;ve
                        arranged:
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual route summary */}
                <div className="ml-11 rounded-2xl bg-surface-elevated border border-surface-overlay/40 p-4 space-y-3">
                  {route.segments.map((seg) => (
                    <div key={seg.route.id} className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <img
                          src={getTransportImage(seg.route.mode)}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Badge mode={seg.route.mode} className="text-[9px] px-2 py-0.5" />
                        </div>
                        <p className="text-[11px] text-text-tertiary mt-0.5 truncate">
                          {seg.from.name} → {seg.to.name}
                        </p>
                      </div>
                      <span className="text-xs text-text-tertiary whitespace-nowrap">
                        {formatDuration(seg.route.durationMinutes)}
                      </span>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-surface-overlay/40 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                      <Clock size={12} />
                      {formatDuration(route.totalDurationMinutes)} total
                    </div>
                    <span className="text-base font-bold text-text-primary">
                      ¥{formatPrice(route.totalPriceJpy)}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Coordinator's Promise ── */}
          <AnimatePresence>
            {phase === "ready" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-3 mb-4"
              >
                <div className="flex items-center gap-3 py-2 px-3 rounded-xl bg-gold/[0.06] border border-gold/10">
                  <Shield size={14} className="text-emerald-500 shrink-0" />
                  <p className="text-xs text-text-secondary">
                    I&apos;ll be with you throughout your entire journey.
                    Reach me anytime via in-app chat.
                  </p>
                </div>
                <div className="flex items-center gap-3 py-2 px-3 rounded-xl bg-gold/[0.06] border border-gold/10">
                  <MessageCircle size={14} className="text-gold shrink-0" />
                  <p className="text-xs text-text-secondary">
                    Real-time updates on vehicle arrival, weather conditions,
                    and local recommendations.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Sticky CTA ── */}
        <AnimatePresence>
          {phase === "ready" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="px-5 pb-8 pt-4 border-t border-surface-overlay/30 bg-surface"
            >
              <Button fullWidth size="lg" onClick={onProceedToPayment}>
                <span className="flex items-center justify-center gap-2">
                  Proceed to Payment
                  <ChevronRight size={16} />
                </span>
              </Button>
              <p className="text-[10px] text-text-tertiary text-center mt-2">
                Yuki will confirm all arrangements after booking
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
