"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, User, Bell } from "lucide-react";
import {
  BookingProvider,
  useBooking,
  useBookingDispatch,
} from "@/components/providers/BookingProvider";
import BottomSheet from "./BottomSheet";
import SearchPanel from "./SearchPanel";
import RouteResults from "./RouteResults";
import ConciergeIntro from "./ConciergeIntro";
import CheckoutModal from "./CheckoutModal";
import { useRouteSearch } from "@/hooks/useRouteSearch";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-background flex items-center justify-center">
      <span className="text-text-tertiary text-sm animate-pulse">
        Loading map...
      </span>
    </div>
  ),
});

type View = "search" | "results" | "concierge" | "checkout" | "confirmed";

function HomeContent() {
  const booking = useBooking();
  const dispatch = useBookingDispatch();
  const { routes, isSearching, search, clear } = useRouteSearch();
  const [view, setView] = useState<View>("search");

  const handleSearch = useCallback(() => {
    if (!booking.origin || !booking.destination) return;
    search(booking.origin.id, booking.destination.id);
    setView("results");
  }, [booking.origin, booking.destination, search]);

  const handleBack = useCallback(() => {
    setView("search");
    clear();
    dispatch({ type: "SET_ROUTE", payload: null as never });
  }, [clear, dispatch]);

  const handleBookNow = useCallback(() => {
    setView("concierge");
  }, []);

  const handleProceedToPayment = useCallback(() => {
    setView("checkout");
  }, []);

  const handleCheckoutComplete = useCallback(() => {
    setView("confirmed");
  }, []);

  const handleNewBooking = useCallback(() => {
    dispatch({ type: "RESET" });
    clear();
    setView("search");
  }, [dispatch, clear]);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-background">
      {/* ── Header ── */}
      <header className="absolute top-0 left-0 right-0 z-20">
        <div className="px-5 pt-4 pb-3 backdrop-blur-xl bg-background/60 border-b border-white/[0.04]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-gold">
                <Plane size={16} className="text-background" />
              </div>
              <div>
                <span className="text-base font-display font-bold text-text-primary tracking-tight">
                  AirMe
                </span>
                <span className="text-[10px] text-gold ml-1.5 font-medium uppercase tracking-widest">
                  Premium
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative w-9 h-9 rounded-xl bg-surface-elevated/80 border border-surface-overlay/40 flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors">
                <Bell size={16} />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gold rounded-full" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-surface-elevated/80 border border-surface-overlay/40 flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors overflow-hidden">
                <User size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Map ── */}
      <div className="absolute inset-0 z-0">
        <MapView
          origin={booking.origin}
          destination={booking.destination}
          selectedRoute={booking.selectedRoute}
        />
      </div>

      {/* Map gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <div className="h-16 bg-gradient-to-t from-background/90 to-transparent" />
        <div className="h-40 bg-gradient-to-t from-surface to-background/90" />
      </div>

      {/* ── Bottom Sheet ── */}
      <BottomSheet expanded={view === "results" && routes.length > 0}>
        <AnimatePresence mode="wait">
          {view === "search" && (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <SearchPanel
                onSearch={handleSearch}
                isSearching={isSearching}
              />
            </motion.div>
          )}
          {view === "results" && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <RouteResults
                routes={routes}
                onBack={handleBack}
                onBookNow={handleBookNow}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </BottomSheet>

      {/* ── Concierge Intro (between results and checkout) ── */}
      <AnimatePresence>
        {view === "concierge" && (
          <ConciergeIntro
            onClose={() => setView("results")}
            onProceedToPayment={handleProceedToPayment}
          />
        )}
      </AnimatePresence>

      {/* ── Checkout Modal ── */}
      <AnimatePresence>
        {(view === "checkout" || view === "confirmed") && (
          <CheckoutModal
            isConfirmed={view === "confirmed"}
            onClose={() => setView("concierge")}
            onConfirm={handleCheckoutComplete}
            onNewBooking={handleNewBooking}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomeClient() {
  return (
    <BookingProvider>
      <HomeContent />
    </BookingProvider>
  );
}
