"use client";

import { motion } from "framer-motion";
import { Clock, Zap, Wallet, Star } from "lucide-react";
import { Card, Badge } from "@/components/atoms";
import { cn } from "@/lib/cn";
import { formatPrice, formatDuration } from "@/lib/format";
import type { MultiModalRoute } from "@/lib/types";

interface RouteOptionCardProps {
  route: MultiModalRoute;
  isSelected: boolean;
  onSelect: (route: MultiModalRoute) => void;
  index: number;
}

const tagConfig = {
  fastest: { label: "Fastest", icon: Zap, color: "text-amber-400" },
  cheapest: { label: "Best Value", icon: Wallet, color: "text-emerald-400" },
  recommended: { label: "Recommended", icon: Star, color: "text-gold" },
};

export default function RouteOptionCard({
  route,
  isSelected,
  onSelect,
  index,
}: RouteOptionCardProps) {
  const tag = tagConfig[route.tag];
  const TagIcon = tag.icon;

  const modes = Array.from(new Set(route.segments.map((s) => s.route.mode)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        type: "spring",
        stiffness: 200,
        damping: 25,
      }}
    >
      <Card
        elevated
        className={cn(
          "p-4 cursor-pointer transition-all duration-200",
          isSelected
            ? "border-gold/60 shadow-gold"
            : "hover:border-surface-overlay"
        )}
        onClick={() => onSelect(route)}
        whileTap={{ scale: 0.98 }}
      >
        {/* Tag */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={cn("flex items-center gap-1 text-xs font-medium", tag.color)}
          >
            <TagIcon size={12} />
            {tag.label}
          </span>
          <span className="text-xs text-text-tertiary">
            {route.segments.length} segment{route.segments.length > 1 ? "s" : ""}
          </span>
        </div>

        {/* Transport modes */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {modes.map((mode) => (
            <Badge key={mode} mode={mode} />
          ))}
        </div>

        {/* Summary row */}
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm text-text-secondary">
              <Clock size={14} />
              {formatDuration(route.totalDurationMinutes)}
            </span>
          </div>
          <span className="text-lg font-bold text-text-primary">
            ¥{formatPrice(route.totalPriceJpy)}
          </span>
        </div>

        {/* Segment summary */}
        <div className="mt-3 pt-3 border-t border-surface-overlay/60">
          <div className="flex items-center gap-1 text-xs text-text-tertiary overflow-x-auto">
            {route.segments.map((seg, i) => (
              <span key={seg.route.id} className="flex items-center gap-1 whitespace-nowrap">
                {i > 0 && <span className="text-text-tertiary/40 mx-0.5">→</span>}
                <span>{seg.from.name.split(" ")[0]}</span>
              </span>
            ))}
            <span className="text-text-tertiary/40 mx-0.5">→</span>
            <span className="whitespace-nowrap">
              {route.segments[route.segments.length - 1].to.name.split(" ")[0]}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
