"use client";

import { useState, useCallback } from "react";
import type { MultiModalRoute } from "@/lib/types";
import { findRoutes } from "@/lib/routes";

export function useRouteSearch() {
  const [routes, setRoutes] = useState<MultiModalRoute[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const search = useCallback(
    (originId: string, destinationId: string) => {
      setIsSearching(true);
      // Simulate network delay for realistic UX
      setTimeout(() => {
        const results = findRoutes(originId, destinationId);
        setRoutes(results);
        setIsSearching(false);
      }, 600);
    },
    []
  );

  const clear = useCallback(() => {
    setRoutes([]);
  }, []);

  return { routes, isSearching, search, clear };
}
