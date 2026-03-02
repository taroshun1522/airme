"use client";

import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import { MAP_CONFIG, TRANSPORT_CONFIG } from "@/lib/constants";
import type { Location, MultiModalRoute } from "@/lib/types";

interface MapViewProps {
  origin: Location | null;
  destination: Location | null;
  selectedRoute: MultiModalRoute | null;
}

function createMarkerIcon(color: string, size: number = 12) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      border: 2px solid rgba(255,255,255,0.8);
      box-shadow: 0 0 10px ${color}80;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

const originIcon = createMarkerIcon("#C6A55C", 16);
const destinationIcon = createMarkerIcon("#FFFFFF", 16);
const waypointIcon = createMarkerIcon("#A0A0B0", 10);

function FitBounds({
  origin,
  destination,
  selectedRoute,
}: MapViewProps) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number][] = [];

    if (origin) points.push([origin.lat, origin.lng]);
    if (destination) points.push([destination.lat, destination.lng]);

    if (selectedRoute) {
      for (const seg of selectedRoute.segments) {
        points.push([seg.from.lat, seg.from.lng]);
        points.push([seg.to.lat, seg.to.lng]);
      }
    }

    if (points.length >= 2) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 });
    } else if (points.length === 1) {
      map.setView(points[0], 13);
    }
  }, [origin, destination, selectedRoute, map]);

  return null;
}

export default function MapView({
  origin,
  destination,
  selectedRoute,
}: MapViewProps) {
  const routeLines = useMemo(() => {
    if (!selectedRoute) return [];
    return selectedRoute.segments.map((seg) => ({
      positions: [
        [seg.from.lat, seg.from.lng] as [number, number],
        [seg.to.lat, seg.to.lng] as [number, number],
      ],
      color: TRANSPORT_CONFIG[seg.route.mode].color,
      dashArray: TRANSPORT_CONFIG[seg.route.mode].dashArray,
      mode: seg.route.mode,
    }));
  }, [selectedRoute]);

  const waypointLocations = useMemo(() => {
    if (!selectedRoute) return [];
    const waypoints: Location[] = [];
    const seen = new Set<string>();
    for (const seg of selectedRoute.segments) {
      if (!seen.has(seg.from.id) && seg.from.id !== origin?.id && seg.from.id !== destination?.id) {
        waypoints.push(seg.from);
        seen.add(seg.from.id);
      }
      if (!seen.has(seg.to.id) && seg.to.id !== origin?.id && seg.to.id !== destination?.id) {
        waypoints.push(seg.to);
        seen.add(seg.to.id);
      }
    }
    return waypoints;
  }, [selectedRoute, origin, destination]);

  return (
    <MapContainer
      center={MAP_CONFIG.center}
      zoom={MAP_CONFIG.zoom}
      className="w-full h-full"
      zoomControl={false}
      attributionControl={true}
    >
      <TileLayer url={MAP_CONFIG.tileUrl} attribution={MAP_CONFIG.attribution} />

      <FitBounds
        origin={origin}
        destination={destination}
        selectedRoute={selectedRoute}
      />

      {origin && (
        <Marker position={[origin.lat, origin.lng]} icon={originIcon} />
      )}
      {destination && (
        <Marker
          position={[destination.lat, destination.lng]}
          icon={destinationIcon}
        />
      )}

      {waypointLocations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
          icon={waypointIcon}
        />
      ))}

      {routeLines.map((line, i) => (
        <Polyline
          key={i}
          positions={line.positions}
          pathOptions={{
            color: line.color,
            weight: 3,
            opacity: 0.8,
            dashArray: line.dashArray,
          }}
        />
      ))}
    </MapContainer>
  );
}
