"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, Hotel, Landmark, Plane, Navigation } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Location, LocationCategory } from "@/lib/types";
import { searchLocations, popularDestinations } from "@/lib/locations";

interface LocationSearchInputProps {
  label: string;
  value: Location | null;
  onChange: (location: Location) => void;
  onClear?: () => void;
  placeholder?: string;
  dotColor?: string;
}

const categoryIcons: Record<LocationCategory, typeof Hotel> = {
  hotel: Hotel,
  heliport: Navigation,
  airport: Plane,
  landmark: Landmark,
  ski_resort: Landmark,
  station: Navigation,
};

export default function LocationSearchInput({
  label,
  value,
  onChange,
  onClear,
  placeholder = "Search location...",
  dotColor,
}: LocationSearchInputProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<Location[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim()) {
      setResults(searchLocations(query));
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (location: Location) => {
    onChange(location);
    setQuery("");
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
    onClear?.();
  };

  const displayItems = query.trim() ? results : popularDestinations;

  return (
    <div ref={containerRef} className="relative">
      {value ? (
        <div className="flex items-center gap-3 bg-surface-elevated border border-surface-overlay rounded-2xl px-4 py-3.5 group hover:border-surface-overlay/80 transition-colors">
          {/* Dot indicator */}
          {dotColor ? (
            <span
              className="w-3 h-3 rounded-full shrink-0 ring-2 ring-offset-1 ring-offset-surface-elevated"
              style={{ backgroundColor: dotColor }}
            />
          ) : (
            <MapPin size={16} className="text-gold shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs text-text-tertiary uppercase tracking-wider mb-0.5">
              {label}
            </p>
            <p className="text-sm font-medium text-text-primary truncate">
              {value.name}
            </p>
          </div>
          <button
            onClick={handleClear}
            className="w-6 h-6 rounded-full bg-surface-overlay/50 flex items-center justify-center text-text-tertiary hover:text-text-primary transition-colors"
          >
            <X size={12} />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 bg-surface-elevated border border-surface-overlay rounded-2xl px-4 py-3 hover:border-surface-overlay/80 transition-colors">
          {dotColor ? (
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: dotColor, opacity: 0.5 }}
            />
          ) : (
            <MapPin size={16} className="text-text-tertiary" />
          )}
          <div className="flex-1">
            <p className="text-xs text-text-tertiary uppercase tracking-wider mb-0.5">
              {label}
            </p>
            <input
              placeholder={placeholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-tertiary/60 outline-none"
            />
          </div>
        </div>
      )}

      <AnimatePresence>
        {isOpen && !value && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 left-0 right-0 mt-2 bg-surface-elevated border border-surface-overlay rounded-2xl overflow-hidden shadow-lg max-h-64 overflow-y-auto"
          >
            {!query.trim() && (
              <p className="px-4 pt-3 pb-1 text-[10px] text-text-tertiary uppercase tracking-wider font-medium">
                Popular destinations
              </p>
            )}
            {displayItems.length === 0 && query.trim() && (
              <p className="px-4 py-6 text-sm text-text-tertiary text-center">
                No locations found
              </p>
            )}
            {displayItems.map((loc) => {
              const Icon = categoryIcons[loc.category];
              return (
                <button
                  key={loc.id}
                  onClick={() => handleSelect(loc)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-left",
                    "hover:bg-surface-overlay/30 transition-colors"
                  )}
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-overlay/40 flex items-center justify-center shrink-0">
                    <Icon size={14} className="text-text-tertiary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-text-primary truncate">
                      {loc.name}
                    </p>
                    <p className="text-xs text-text-tertiary">
                      {loc.nameJa} · {loc.region}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
