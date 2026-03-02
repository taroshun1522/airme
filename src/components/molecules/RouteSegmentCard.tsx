"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Card, Badge } from "@/components/atoms";
import { formatPrice, formatDuration } from "@/lib/format";
import { TRANSPORT_CONFIG } from "@/lib/constants";
import { getTransportImage } from "@/lib/images";
import type { RouteSegment } from "@/lib/types";

interface RouteSegmentCardProps {
  segment: RouteSegment;
  index: number;
  isLast: boolean;
}

export default function RouteSegmentCard({
  segment,
  index,
  isLast,
}: RouteSegmentCardProps) {
  const { route, from, to } = segment;
  const config = TRANSPORT_CONFIG[route.mode];
  const transportImage = getTransportImage(route.mode);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        stiffness: 200,
        damping: 25,
      }}
      className="relative"
    >
      {/* Connector line */}
      {!isLast && (
        <div
          className="absolute left-6 top-full w-px h-4 z-0"
          style={{ backgroundColor: `${config.color}40` }}
        />
      )}

      <Card className="overflow-hidden" elevated>
        {/* Transport image strip */}
        <div className="relative h-16 overflow-hidden">
          <img
            src={transportImage}
            alt={config.label}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-elevated/90 via-surface-elevated/50 to-transparent" />
          <div className="absolute top-3 left-3">
            <Badge mode={route.mode} />
          </div>
          <div className="absolute top-3 right-3">
            <span className="flex items-center gap-1 text-xs text-white/80 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
              <Clock size={10} />
              {formatDuration(route.durationMinutes)}
            </span>
          </div>
        </div>

        <div className="p-4 pt-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-text-primary truncate">
              {from.name}
            </span>
            <ArrowRight
              size={14}
              className="text-text-tertiary shrink-0"
            />
            <span className="text-sm text-text-primary truncate">
              {to.name}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">
              {route.distanceKm} km
            </span>
            <span className="text-sm font-semibold text-gold">
              ¥{formatPrice(route.priceJpy)}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
