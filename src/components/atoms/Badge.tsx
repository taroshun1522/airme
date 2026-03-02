"use client";

import { cn } from "@/lib/cn";
import type { TransportMode } from "@/lib/types";
import { TRANSPORT_CONFIG } from "@/lib/constants";
import { Car, Plane } from "lucide-react";

interface BadgeProps {
  mode: TransportMode;
  className?: string;
}

const iconMap = {
  hired_car: Car,
  helicopter: Plane, // using Plane rotated as helicopter substitute
  private_jet: Plane,
};

export default function Badge({ mode, className }: BadgeProps) {
  const config = TRANSPORT_CONFIG[mode];
  const Icon = iconMap[mode];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
        "border",
        className
      )}
      style={{
        color: config.color,
        borderColor: `${config.color}33`,
        backgroundColor: `${config.color}15`,
      }}
    >
      <Icon
        size={12}
        className={mode === "helicopter" ? "-rotate-45" : ""}
      />
      {config.label}
    </span>
  );
}
