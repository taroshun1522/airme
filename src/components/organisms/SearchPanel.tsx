"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownUp,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  Car,
  Plane,
} from "lucide-react";
import { Button } from "@/components/atoms";
import { LocationSearchInput } from "@/components/molecules";
import {
  useBooking,
  useBookingDispatch,
} from "@/components/providers/BookingProvider";
import type { Location } from "@/lib/types";
import { popularDestinations } from "@/lib/locations";

interface SearchPanelProps {
  onSearch: () => void;
  isSearching: boolean;
}

export default function SearchPanel({
  onSearch,
  isSearching,
}: SearchPanelProps) {
  const booking = useBooking();
  const dispatch = useBookingDispatch();

  const handleSwap = useCallback(() => {
    if (booking.origin && booking.destination) {
      const tempOrigin = booking.origin;
      dispatch({ type: "SET_ORIGIN", payload: booking.destination });
      dispatch({ type: "SET_DESTINATION", payload: tempOrigin });
    }
  }, [booking.origin, booking.destination, dispatch]);

  const handleQuickDestination = useCallback(
    (loc: Location) => {
      dispatch({ type: "SET_DESTINATION", payload: loc });
    },
    [dispatch]
  );

  const canSearch = booking.origin && booking.destination;
  const showWelcome = !booking.origin && !booking.destination;

  return (
    <div className="space-y-5">
      {/* Welcome greeting */}
      {showWelcome && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-1"
        >
          <h1 className="text-xl font-display font-bold text-text-primary">
            Where shall we take you?
          </h1>
          <p className="text-sm text-text-tertiary mt-1">
            Helicopter, jet, or private car — your journey starts here.
          </p>
        </motion.div>
      )}

      {/* ── From / To connected inputs ── */}
      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-[19px] top-[52px] bottom-[52px] w-px z-10">
          <div className="w-full h-full bg-gradient-to-b from-gold/60 via-surface-overlay to-white/40" />
        </div>

        {/* Swap button overlaid on the connector */}
        <div className="absolute left-[7px] top-1/2 -translate-y-1/2 z-20">
          <motion.button
            whileTap={{ rotate: 180, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={handleSwap}
            disabled={!booking.origin || !booking.destination}
            className="w-6 h-6 rounded-full bg-surface border border-surface-overlay flex items-center justify-center text-text-tertiary hover:text-gold hover:border-gold/30 transition-all disabled:opacity-30"
          >
            <ArrowDownUp size={11} />
          </motion.button>
        </div>

        <div className="space-y-2">
          <LocationSearchInput
            label="From"
            value={booking.origin}
            onChange={(loc: Location) =>
              dispatch({ type: "SET_ORIGIN", payload: loc })
            }
            onClear={() => dispatch({ type: "RESET" })}
            placeholder="Where are you?"
            dotColor="#C6A55C"
          />
          <LocationSearchInput
            label="To"
            value={booking.destination}
            onChange={(loc: Location) =>
              dispatch({ type: "SET_DESTINATION", payload: loc })
            }
            onClear={() =>
              dispatch({
                type: "SET_DESTINATION",
                payload: null as unknown as Location,
              })
            }
            placeholder="Where to?"
            dotColor="#FFFFFF"
          />
        </div>
      </div>

      {/* ── Popular Destinations (only when destination empty) ── */}
      {!booking.destination && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <p className="text-xs text-text-tertiary uppercase tracking-wider mb-2.5">
            Popular destinations
          </p>
          <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
            {popularDestinations.map((loc) => (
              <motion.button
                key={loc.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickDestination(loc)}
                className="flex-shrink-0 group"
              >
                <div className="w-28 rounded-2xl bg-surface-elevated border border-surface-overlay/50 p-3 hover:border-gold/30 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center mb-2">
                    {loc.category === "ski_resort" ? (
                      <Sparkles size={14} className="text-gold" />
                    ) : loc.category === "hotel" ? (
                      <MapPin size={14} className="text-gold" />
                    ) : (
                      <MapPin size={14} className="text-gold" />
                    )}
                  </div>
                  <p className="text-xs font-medium text-text-primary truncate">
                    {loc.name.split(" ").slice(0, 2).join(" ")}
                  </p>
                  <p className="text-[10px] text-text-tertiary mt-0.5 capitalize">
                    {loc.region}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* ── Date & Passengers row ── */}
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
            Date
          </label>
          <div className="flex items-center gap-2 bg-surface-elevated border border-surface-overlay rounded-button px-4 py-3.5 hover:border-surface-overlay/80 transition-colors">
            <Calendar size={14} className="text-text-tertiary" />
            <input
              type="date"
              value={booking.date ?? ""}
              onChange={(e) =>
                dispatch({ type: "SET_DATE", payload: e.target.value })
              }
              className="bg-transparent text-sm text-text-primary outline-none flex-1 [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="w-24">
          <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
            Guests
          </label>
          <div className="flex items-center gap-2 bg-surface-elevated border border-surface-overlay rounded-button px-4 py-3.5 hover:border-surface-overlay/80 transition-colors">
            <Users size={14} className="text-text-tertiary" />
            <select
              value={booking.passengerCount}
              onChange={(e) =>
                dispatch({
                  type: "SET_PASSENGERS",
                  payload: parseInt(e.target.value),
                })
              }
              className="bg-transparent text-sm text-text-primary outline-none appearance-none flex-1"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n} className="bg-surface">
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Search button ── */}
      <Button
        fullWidth
        size="lg"
        disabled={!canSearch || isSearching}
        onClick={onSearch}
      >
        {isSearching ? (
          <span className="flex items-center justify-center gap-2">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="inline-block w-4 h-4 border-2 border-background border-t-transparent rounded-full"
            />
            Finding routes...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Sparkles size={16} />
            Find Routes
          </span>
        )}
      </Button>

      {/* Transport modes hint */}
      <div className="flex items-center justify-center gap-4 pt-1">
        <span className="flex items-center gap-1.5 text-[10px] text-text-tertiary uppercase tracking-wider">
          <Car size={11} /> Private Car
        </span>
        <span className="text-surface-overlay">|</span>
        <span className="flex items-center gap-1.5 text-[10px] text-text-tertiary uppercase tracking-wider">
          <Plane size={11} className="-rotate-45" /> Helicopter
        </span>
        <span className="text-surface-overlay">|</span>
        <span className="flex items-center gap-1.5 text-[10px] text-text-tertiary uppercase tracking-wider">
          <Plane size={11} /> Private Jet
        </span>
      </div>
    </div>
  );
}
