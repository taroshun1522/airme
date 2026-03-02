"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  MapPin,
  Shield,
  Headphones,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/atoms";
import { RouteOptionCard, RouteSegmentCard } from "@/components/molecules";
import {
  useBooking,
  useBookingDispatch,
} from "@/components/providers/BookingProvider";
import { formatPrice, formatDuration } from "@/lib/format";
import { getLocationImage } from "@/lib/images";
import type { MultiModalRoute } from "@/lib/types";

interface RouteResultsProps {
  routes: MultiModalRoute[];
  onBack: () => void;
  onBookNow: () => void;
}

export default function RouteResults({
  routes,
  onBack,
  onBookNow,
}: RouteResultsProps) {
  const booking = useBooking();
  const dispatch = useBookingDispatch();

  const handleSelectRoute = (route: MultiModalRoute) => {
    dispatch({ type: "SET_ROUTE", payload: route });
  };

  const destinationImage = booking.destination
    ? getLocationImage(booking.destination.id)
    : undefined;
  const originImage = booking.origin
    ? getLocationImage(booking.origin.id)
    : undefined;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-surface-elevated border border-surface-overlay text-text-secondary hover:text-text-primary transition-colors flex items-center justify-center"
        >
          <ArrowLeft size={16} />
        </motion.button>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-text-primary">
            {routes.length} route{routes.length !== 1 ? "s" : ""} found
          </h2>
          <p className="text-xs text-text-tertiary">
            {booking.origin?.name} → {booking.destination?.name}
          </p>
        </div>
      </div>

      {/* ── Hero image banner ── */}
      {(originImage || destinationImage) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 h-28 rounded-2xl overflow-hidden"
        >
          {originImage && (
            <div className="relative flex-1 overflow-hidden">
              <img
                src={originImage}
                alt={booking.origin?.name ?? ""}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2 left-3 right-2">
                <p className="text-[10px] text-white/60 uppercase tracking-wider">
                  From
                </p>
                <p className="text-xs font-semibold text-white truncate">
                  {booking.origin?.name}
                </p>
              </div>
            </div>
          )}
          <div className="flex items-center">
            <ChevronRight size={14} className="text-text-tertiary" />
          </div>
          {destinationImage && (
            <div className="relative flex-1 overflow-hidden">
              <img
                src={destinationImage}
                alt={booking.destination?.name ?? ""}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-2 left-3 right-2">
                <p className="text-[10px] text-white/60 uppercase tracking-wider">
                  To
                </p>
                <p className="text-xs font-semibold text-white truncate">
                  {booking.destination?.name}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Selected route detail */}
      <AnimatePresence mode="wait">
        {booking.selectedRoute ? (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-3"
          >
            {/* Route segments */}
            <div className="space-y-4">
              {booking.selectedRoute.segments.map((seg, i) => (
                <RouteSegmentCard
                  key={seg.route.id}
                  segment={seg}
                  index={i}
                  isLast={
                    i === booking.selectedRoute!.segments.length - 1
                  }
                />
              ))}
            </div>

            {/* Total summary */}
            <div className="rounded-2xl bg-surface-elevated border border-surface-overlay/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <Clock size={14} />
                    {formatDuration(
                      booking.selectedRoute.totalDurationMinutes
                    )}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-text-secondary">
                    <MapPin size={14} />
                    {booking.selectedRoute.segments.length} segment
                    {booking.selectedRoute.segments.length > 1 ? "s" : ""}
                  </span>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-xs text-text-tertiary">Total fare</p>
                <p className="text-2xl font-bold text-text-primary">
                  ¥{formatPrice(booking.selectedRoute.totalPriceJpy)}
                </p>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 py-1">
              <span className="flex items-center gap-1.5 text-[10px] text-text-tertiary">
                <Shield size={11} className="text-emerald-500" />
                Free cancellation 24h
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-text-tertiary">
                <Headphones size={11} className="text-gold" />
                24/7 Concierge
              </span>
            </div>

            {/* Book button */}
            <Button fullWidth size="lg" onClick={onBookNow}>
              Book Now — ¥
              {formatPrice(booking.selectedRoute.totalPriceJpy)}
            </Button>

            {/* Other routes */}
            {routes.length > 1 && (
              <div className="mt-4">
                <p className="text-xs text-text-tertiary uppercase tracking-wider mb-3">
                  Alternative routes
                </p>
                <div className="space-y-3">
                  {routes
                    .filter((r) => r.id !== booking.selectedRoute?.id)
                    .map((route, i) => (
                      <RouteOptionCard
                        key={route.id}
                        route={route}
                        isSelected={false}
                        onSelect={handleSelectRoute}
                        index={i}
                      />
                    ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {routes.map((route, i) => (
              <RouteOptionCard
                key={route.id}
                route={route}
                isSelected={false}
                onSelect={handleSelectRoute}
                index={i}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
