import React, { useEffect, useRef } from "react";
import L, { Map as LeafletMapType, Polyline as LeafletPolyline, Marker as LeafletMarker, Icon } from "leaflet";
import "leaflet/dist/leaflet.css";

type Bin = { id: number; lat: number; lng: number; address: string };

interface LeafletMapProps {
  bins: Bin[];
  routeCoordinates: [number, number][];
  icon: Icon;
}

const LeafletMap: React.FC<LeafletMapProps> = ({ bins, routeCoordinates, icon }) => {
  const mapRef = useRef<LeafletMapType | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const markersRef = useRef<LeafletMarker[]>([]);
  const polylineRef = useRef<LeafletPolyline | null>(null);

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = L.map(containerRef.current, { zoomControl: true }).setView([48.8566, 2.3522], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      crossOrigin: true,
    }).addTo(mapRef.current);

    // Initial markers
    markersRef.current = bins.map((bin) =>
      L.marker([bin.lat, bin.lng], { icon })
        .addTo(mapRef.current!)
        .bindPopup(`<strong>Full Bin Detected</strong><br/>${bin.address}`)
    );

    if (markersRef.current.length) {
      const group = L.featureGroup(markersRef.current);
      mapRef.current.fitBounds(group.getBounds().pad(0.2));
    }
  }, []);

  // Update markers when bins change
  useEffect(() => {
    if (!mapRef.current) return;

    // Remove old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = bins.map((bin) =>
      L.marker([bin.lat, bin.lng], { icon })
        .addTo(mapRef.current!)
        .bindPopup(`<strong>Full Bin Detected</strong><br/>${bin.address}`)
    );

    if (markersRef.current.length) {
      const group = L.featureGroup(markersRef.current);
      mapRef.current.fitBounds(group.getBounds().pad(0.2));
    }
  }, [bins, icon]);

  // Update route polyline
  useEffect(() => {
    if (!mapRef.current) return;
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }
    if (routeCoordinates.length) {
      polylineRef.current = L.polyline(routeCoordinates, {
        color: "#00A86B",
        weight: 4,
        opacity: 0.7,
      }).addTo(mapRef.current);
      mapRef.current.fitBounds(polylineRef.current.getBounds().pad(0.2));
    }
  }, [routeCoordinates]);

  // Cleanup
  useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = [];
      polylineRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};

export default LeafletMap;
