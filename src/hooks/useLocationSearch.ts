"use client";

import { useState, useCallback, useMemo } from "react";
import { searchLocations, popularDestinations } from "@/lib/locations";

export function useLocationSearch() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchLocations(query);
  }, [query]);

  const clear = useCallback(() => {
    setQuery("");
  }, []);

  return {
    query,
    setQuery,
    results,
    popular: popularDestinations,
    clear,
  };
}
