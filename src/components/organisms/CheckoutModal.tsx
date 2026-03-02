"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CreditCard,
  Lock,
  Check,
  Plane,
  Clock,
  MapPin,
  Calendar,
  ArrowRight,
  Shield,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/atoms";
import { useBooking } from "@/components/providers/BookingProvider";
import { formatPrice, formatDuration, formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

interface CheckoutModalProps {
  isConfirmed: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onNewBooking: () => void;
}

// ── Card number formatting ──
function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

function getCardBrand(number: string): string {
  const d = number.replace(/\s/g, "");
  if (d.startsWith("4")) return "Visa";
  if (d.startsWith("5") || d.startsWith("2")) return "Mastercard";
  if (d.startsWith("3")) return "Amex";
  return "";
}

function maskCardDisplay(number: string): string {
  const d = number.replace(/\s/g, "");
  if (d.length < 4) return "•••• •••• •••• ••••";
  const groups = [
    d.slice(0, 4) || "••••",
    d.slice(4, 8) ? d.slice(4, 8) : "••••",
    d.slice(8, 12) ? d.slice(8, 12) : "••••",
    d.slice(12, 16) ? d.slice(12, 16) : "••••",
  ];
  return groups.join(" ");
}

export default function CheckoutModal({
  isConfirmed,
  onClose,
  onConfirm,
  onNewBooking,
}: CheckoutModalProps) {
  const booking = useBooking();
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = useCallback(() => {
    const errs: Record<string, string> = {};
    const digits = cardNumber.replace(/\s/g, "");
    if (digits.length < 13) errs.cardNumber = "Enter a valid card number";
    if (!cardName.trim()) errs.cardName = "Enter cardholder name";
    if (expiry.length < 5) errs.expiry = "MM/YY";
    if (cvc.length < 3) errs.cvc = "CVC";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [cardNumber, cardName, expiry, cvc]);

  const handleSubmit = useCallback(() => {
    if (!validate()) return;
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onConfirm();
    }, 2000);
  }, [validate, onConfirm]);

  const brand = getCardBrand(cardNumber);
  const route = booking.selectedRoute;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-2xl"
        onClick={!isConfirmed ? onClose : undefined}
      />

      {/* Modal content */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 35 }}
        className="relative z-10 flex-1 flex flex-col mt-12 bg-surface rounded-t-[32px] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {!isConfirmed ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -100 }}
              className="flex-1 flex flex-col overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-surface-overlay/40">
                <div>
                  <h2 className="text-lg font-display font-bold text-text-primary">
                    Checkout
                  </h2>
                  <p className="text-xs text-text-tertiary mt-0.5">
                    Secure payment
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl bg-surface-elevated border border-surface-overlay flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 px-5 py-5 space-y-6 overflow-y-auto">
                {/* ── Booking summary ── */}
                {route && (
                  <div className="rounded-2xl bg-surface-elevated border border-surface-overlay/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-text-tertiary uppercase tracking-wider mb-3">
                      <MapPin size={11} />
                      Trip summary
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-text-primary truncate">
                        {booking.origin?.name}
                      </span>
                      <ArrowRight size={12} className="text-text-tertiary shrink-0" />
                      <span className="text-sm font-medium text-text-primary truncate">
                        {booking.destination?.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-text-tertiary">
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {formatDuration(route.totalDurationMinutes)}
                      </span>
                      <span>
                        {route.segments.length} segment
                        {route.segments.length > 1 ? "s" : ""}
                      </span>
                      {booking.date && (
                        <span className="flex items-center gap-1">
                          <Calendar size={11} />
                          {formatDate(booking.date)}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 pt-3 border-t border-surface-overlay/40 flex items-center justify-between">
                      <span className="text-xs text-text-tertiary">
                        Total
                      </span>
                      <span className="text-xl font-bold text-text-primary">
                        ¥{formatPrice(route.totalPriceJpy)}
                      </span>
                    </div>
                  </div>
                )}

                {/* ── Credit Card Preview ── */}
                <div className="relative">
                  <motion.div
                    className="w-full aspect-[1.586/1] max-w-[340px] mx-auto rounded-2xl p-5 flex flex-col justify-between overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(135deg, #1A1A25 0%, #0A0A0F 50%, #1A1A25 100%)",
                    }}
                    animate={{
                      boxShadow: cardNumber
                        ? "0 8px 32px rgba(198,165,92,0.15)"
                        : "0 4px 16px rgba(0,0,0,0.3)",
                    }}
                  >
                    {/* Card inner glow */}
                    <div className="absolute inset-0 rounded-2xl border border-white/[0.08]" />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl" />

                    {/* Top row */}
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-6 rounded bg-gradient-to-br from-gold/80 to-gold-dark/80" />
                        <div className="w-5 h-5 rounded-full border border-white/20" />
                      </div>
                      <span className="text-xs font-medium text-white/40 tracking-widest uppercase">
                        {brand || "Credit"}
                      </span>
                    </div>

                    {/* Card number */}
                    <div className="relative">
                      <p className="text-lg tracking-[0.2em] text-white/80 font-mono">
                        {maskCardDisplay(cardNumber)}
                      </p>
                    </div>

                    {/* Bottom row */}
                    <div className="relative flex items-end justify-between">
                      <div>
                        <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">
                          Cardholder
                        </p>
                        <p className="text-xs text-white/70 tracking-wide uppercase">
                          {cardName || "YOUR NAME"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-white/30 uppercase tracking-wider mb-0.5">
                          Expires
                        </p>
                        <p className="text-xs text-white/70 font-mono">
                          {expiry || "MM/YY"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* ── Card Form ── */}
                <div className="space-y-4">
                  {/* Card number */}
                  <div>
                    <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
                      Card number
                    </label>
                    <div
                      className={cn(
                        "flex items-center gap-3 bg-surface-elevated border rounded-2xl px-4 py-3.5 transition-colors",
                        errors.cardNumber
                          ? "border-red-500/50"
                          : "border-surface-overlay focus-within:border-gold/40"
                      )}
                    >
                      <CreditCard
                        size={16}
                        className="text-text-tertiary shrink-0"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-tertiary/40 outline-none font-mono tracking-wider"
                      />
                    </div>
                    {errors.cardNumber && (
                      <p className="text-xs text-red-400 mt-1">
                        {errors.cardNumber}
                      </p>
                    )}
                  </div>

                  {/* Cardholder name */}
                  <div>
                    <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
                      Cardholder name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className={cn(
                        "w-full bg-surface-elevated border rounded-2xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary/40 outline-none transition-colors uppercase tracking-wide",
                        errors.cardName
                          ? "border-red-500/50"
                          : "border-surface-overlay focus:border-gold/40"
                      )}
                    />
                    {errors.cardName && (
                      <p className="text-xs text-red-400 mt-1">
                        {errors.cardName}
                      </p>
                    )}
                  </div>

                  {/* Expiry & CVC */}
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
                        Expiry
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) =>
                          setExpiry(formatExpiry(e.target.value))
                        }
                        className={cn(
                          "w-full bg-surface-elevated border rounded-2xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary/40 outline-none font-mono transition-colors",
                          errors.expiry
                            ? "border-red-500/50"
                            : "border-surface-overlay focus:border-gold/40"
                        )}
                      />
                    </div>
                    <div className="w-28">
                      <label className="block text-xs text-text-tertiary mb-1.5 uppercase tracking-wider">
                        CVC
                      </label>
                      <div
                        className={cn(
                          "flex items-center gap-2 bg-surface-elevated border rounded-2xl px-4 py-3.5 transition-colors",
                          errors.cvc
                            ? "border-red-500/50"
                            : "border-surface-overlay focus-within:border-gold/40"
                        )}
                      >
                        <Lock
                          size={12}
                          className="text-text-tertiary shrink-0"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="123"
                          maxLength={4}
                          value={cvc}
                          onChange={(e) =>
                            setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                          }
                          className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-tertiary/40 outline-none font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust */}
                <div className="flex items-center justify-center gap-2 text-[10px] text-text-tertiary">
                  <Shield size={11} className="text-emerald-500" />
                  <span>
                    Secured with 256-bit SSL encryption. We never store your
                    card details.
                  </span>
                </div>
              </div>

              {/* Sticky pay button */}
              <div className="px-5 pb-8 pt-4 border-t border-surface-overlay/30 bg-surface">
                <Button
                  fullWidth
                  size="lg"
                  onClick={handleSubmit}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-block w-4 h-4 border-2 border-background border-t-transparent rounded-full"
                      />
                      Processing payment...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Lock size={15} />
                      Pay ¥
                      {route
                        ? formatPrice(route.totalPriceJpy)
                        : "0"}
                    </span>
                  )}
                </Button>
              </div>
            </motion.div>
          ) : (
            /* ── Confirmation Screen ── */
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center"
            >
              {/* Success icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: 0.1,
                }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mb-6 shadow-gold-lg"
              >
                <Check size={36} className="text-background" strokeWidth={3} />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-display font-bold text-text-primary mb-2"
              >
                Booking Confirmed
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-sm text-text-tertiary mb-8 max-w-xs"
              >
                Your premium journey has been booked. A confirmation will be
                sent to your email shortly.
              </motion.p>

              {/* Booking details card */}
              {route && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full max-w-sm rounded-2xl bg-surface-elevated border border-surface-overlay/50 p-5 mb-8 text-left"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={14} className="text-gold" />
                    <span className="text-xs text-gold font-medium uppercase tracking-wider">
                      Booking #{Math.random().toString(36).slice(2, 8).toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-text-primary">
                      {booking.origin?.name}
                    </span>
                    <ArrowRight
                      size={12}
                      className="text-text-tertiary"
                    />
                    <span className="text-sm text-text-primary">
                      {booking.destination?.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-text-tertiary mb-3">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {formatDuration(route.totalDurationMinutes)}
                    </span>
                    {booking.date && (
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {formatDate(booking.date)}
                      </span>
                    )}
                  </div>

                  <div className="pt-3 border-t border-surface-overlay/40 flex items-center justify-between">
                    <span className="text-xs text-text-tertiary">
                      Total paid
                    </span>
                    <span className="text-lg font-bold text-gold">
                      ¥{formatPrice(route.totalPriceJpy)}
                    </span>
                  </div>
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full max-w-sm space-y-3"
              >
                <Button fullWidth size="lg" onClick={onNewBooking}>
                  <span className="flex items-center justify-center gap-2">
                    <Plane size={16} />
                    Book Another Trip
                  </span>
                </Button>
                <Button
                  fullWidth
                  size="md"
                  variant="ghost"
                  onClick={onNewBooking}
                >
                  Back to Home
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
