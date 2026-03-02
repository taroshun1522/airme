"use client";

import { useState, useEffect, type ReactNode } from "react";
import { motion, useDragControls, type PanInfo } from "framer-motion";
import { cn } from "@/lib/cn";

interface BottomSheetProps {
  children: ReactNode;
  expanded?: boolean;
}

function getSnapPoints() {
  const h = typeof window !== "undefined" ? window.innerHeight : 800;
  return {
    collapsed: 340,
    mid: h * 0.58,
    expanded: h * 0.88,
  };
}

export default function BottomSheet({
  children,
  expanded,
}: BottomSheetProps) {
  const [sheetHeight, setSheetHeight] = useState(340);
  const dragControls = useDragControls();

  // Auto-expand when results arrive
  useEffect(() => {
    if (expanded) {
      const snap = getSnapPoints();
      setSheetHeight(snap.mid);
    }
  }, [expanded]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const snap = getSnapPoints();
    const velocity = info.velocity.y;
    const offset = info.offset.y;

    if (velocity < -300 || offset < -100) {
      if (sheetHeight < snap.mid) {
        setSheetHeight(snap.mid);
      } else {
        setSheetHeight(snap.expanded);
      }
    } else if (velocity > 300 || offset > 100) {
      if (sheetHeight > snap.mid) {
        setSheetHeight(snap.mid);
      } else {
        setSheetHeight(snap.collapsed);
      }
    }
  };

  return (
    <motion.div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30",
        "bg-surface/95 backdrop-blur-2xl rounded-t-[28px]",
        "border-t border-white/[0.06]",
        "shadow-[0_-8px_40px_rgba(0,0,0,0.5)]"
      )}
      animate={{ height: sheetHeight }}
      transition={{ type: "spring", stiffness: 300, damping: 35 }}
    >
      {/* Drag handle */}
      <motion.div
        className="flex justify-center py-3 cursor-grab active:cursor-grabbing touch-none"
        drag="y"
        dragControls={dragControls}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0}
        onDragEnd={handleDragEnd}
      >
        <div className="w-9 h-1 rounded-full bg-white/10" />
      </motion.div>

      {/* Content */}
      <div
        className="px-5 pb-10 overflow-y-auto overflow-x-hidden"
        style={{ height: sheetHeight - 40 }}
      >
        {children}
      </div>
    </motion.div>
  );
}
