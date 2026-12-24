/**
 * ChargePush Primary Map Component
 *
 * Built on MapLibre GL JS + OpenFreeMap with CARTO raster fallback.
 * Renders charging spot markers using GeoJSON source clustering, live status colors,
 * user location tracking, route geometry layer, and interactive popups.
 */

import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Map as MaplibreMap,
  NavigationControl,
  AttributionControl,
  Marker,
  LngLatBounds,
  Popup,
  setWorkerUrl,
  type GeoJSONSource,
} from "maplibre-gl";

if (typeof window !== "undefined") {
  setWorkerUrl("/maplibre-gl/maplibre-gl-worker.mjs");
}
import "maplibre-gl/dist/maplibre-gl.css";
import type GeoJSON from "geojson";
import { MAP_CONFIG, CARTO_RASTER_STYLE, OSM_RASTER_STYLE, normalizeCoordinates } from "@/lib/mapConfig";
import { subscribeToAllAvailability, type SpotAvailability } from "@/lib/availabilityService";
import { getCurrentLocation, getAccuracyLabel, type UserLocationResult } from "@/lib/locationService";
import type { ChargePushMapProps, ChargingSpotItem, SpotGeoJSONProperties } from "./types";
import { BadgeCheck, Loader2, Navigation, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChargePushMap({
  spots,
  onBookSpot,
  onSelectSpot,
  selectedSpotId,
  routeGeometry = null,
  destination = null,
  userLocationOverride = null,
  height = "500px",
  showControls = true,
  showRecenter = true,
  className = "",
  emergencyMode = false,
}: ChargePushMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MaplibreMap | null>(null);
  const popupRef = useRef<Popup | null>(null);
  const userMarkerRef = useRef<Marker | null>(null);
  const destMarkerRef = useRef<Marker | null>(null);
  const fallbackTimerRef = useRef<NodeJS.Timeout | null>(null);
  const styleFallbackAttemptedRef = useRef(false);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState<UserLocationResult | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, SpotAvailability>>({});
  const [activePopupSpot, setActivePopupSpot] = useState<ChargingSpotItem | null>(null);
  const [geojsonVersion, setGeojsonVersion] = useState(0);

  // Keep latest callbacks/spots in refs so MapLibre layer click handlers never go stale
  const spotsRef = useRef(spots);
  spotsRef.current = spots;
  const onSelectSpotRef = useRef(onSelectSpot);
  onSelectSpotRef.current = onSelectSpot;

  // Handler refs for safe removal/re-addition after style changes
  const clusterClickRef = useRef<((e: any) => void) | null>(null);
  const unclusteredClickRef = useRef<((e: any) => void) | null>(null);
  const clusterEnterRef = useRef<(() => void) | null>(null);
  const clusterLeaveRef = useRef<(() => void) | null>(null);
  const unclusteredEnterRef = useRef<(() => void) | null>(null);
  const unclusteredLeaveRef = useRef<(() => void) | null>(null);

  // Subscribe to live spot availability
  useEffect(() => {
    const unsub = subscribeToAllAvailability((avMap) => {
      setAvailabilityMap(avMap);
    });
    return unsub;
  }, []);

  // Initialize MapLibre GL instance with fail-safe tile fallback
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    try {
      const map = new MaplibreMap({
        container: mapContainerRef.current,
        style: MAP_CONFIG.STYLE_URL,
        center: MAP_CONFIG.DEFAULT_CENTER,
        zoom: MAP_CONFIG.DEFAULT_ZOOM,
        minZoom: MAP_CONFIG.MIN_ZOOM,
        maxZoom: MAP_CONFIG.MAX_ZOOM,
        attributionControl: false,
      });

      if (showControls) {
        map.addControl(new NavigationControl({ showCompass: false }), "bottom-right");
      }

      map.addControl(
        new AttributionControl({
          compact: false,
          customAttribution: MAP_CONFIG.ATTRIBUTION,
        }),
        "bottom-left"
      );

      const triggerMapReady = () => {
        if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
        setMapLoaded(true);
        setTimeout(() => map.resize(), 50);
      };

      if (map.isStyleLoaded()) {
        triggerMapReady();
      } else {
        map.once("load", triggerMapReady);
      }

      // Tile loading error fallback handler (OSM -> Carto Voyager)
      map.on("error", (e: any) => {
        const errStr = String(e?.error?.message || e?.error || e?.message || "");
        if (!errStr.includes("ERR_ABORTED")) {
          console.warn("MapLibre error:", errStr);
        }
        if (
          !styleFallbackAttemptedRef.current &&
          (errStr.includes("style") ||
            errStr.includes("VectorTile") ||
            errStr.includes("404") ||
            errStr.includes("Failed to fetch"))
        ) {
          styleFallbackAttemptedRef.current = true;
          console.warn("Primary tile issue, activating Carto Voyager raster tile fallback...", errStr);
          try {
            map.setStyle(CARTO_RASTER_STYLE as any);
          } catch {
            try { map.setStyle(OSM_RASTER_STYLE as any); } catch {}
          }
          setMapLoaded(true);
          setTimeout(() => map.resize(), 50);
        }
      });

      // Style re-load listener (triggers layer re-hydration)
      map.on("style.load", () => {
        clusterClickRef.current = null;
        unclusteredClickRef.current = null;
        clusterEnterRef.current = null;
        clusterLeaveRef.current = null;
        unclusteredEnterRef.current = null;
        unclusteredLeaveRef.current = null;
        setGeojsonVersion((v) => v + 1);
        setTimeout(() => map.resize(), 50);
      });

      // Fail-safe load timer: guarantee mapLoaded becomes true within 3.5s
      fallbackTimerRef.current = setTimeout(() => {
        if (!styleFallbackAttemptedRef.current) {
          styleFallbackAttemptedRef.current = true;
          console.warn("Vector tile load timeout — switching to Carto Voyager tiles...");
          try {
            map.setStyle(CARTO_RASTER_STYLE as any);
          } catch {
            // ignore
          }
        }
        setMapLoaded(true);
        setTimeout(() => map.resize(), 50);
      }, 3500);

      mapRef.current = map;
    } catch (err) {
      console.error("MapLibre initialization error:", err);
    }

    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (popupRef.current) popupRef.current.remove();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // ResizeObserver to resize map whenever container dimensions change or tab switches
  useEffect(() => {
    if (!mapContainerRef.current) return;
    const observer = new ResizeObserver(() => {
      if (mapRef.current) {
        mapRef.current.resize();
      }
    });
    observer.observe(mapContainerRef.current);

    if (mapRef.current) {
      mapRef.current.resize();
    }

    return () => observer.disconnect();
  }, [mapLoaded]);

  // Convert spots list to GeoJSON FeatureCollection
  const geojsonSpots = useMemo(() => {
    const features: GeoJSON.Feature<GeoJSON.Point, SpotGeoJSONProperties>[] = spots
      .map((spot): GeoJSON.Feature<GeoJSON.Point, SpotGeoJSONProperties> | null => {
        const rawLat = spot.coordinates?.lat ?? spot.lat;
        const rawLng = spot.coordinates?.lng ?? spot.lng;
        const norm = normalizeCoordinates(rawLat, rawLng);
        if (!norm) return null;

        const av = availabilityMap[spot.id];
        let statusColor: SpotGeoJSONProperties["statusColor"] = "electric";
        let isOccupied = false;

        if (av !== undefined) {
          isOccupied = av.isOccupied;
          statusColor = av.isOccupied ? "amber" : "green";
        }

        return {
          type: "Feature" as const,
          geometry: {
            type: "Point" as const,
            coordinates: [norm.lng, norm.lat],
          },
          properties: {
            id: spot.id,
            name: spot.name || "Charging Spot",
            pricePerHour: spot.pricePerHour || 0,
            city: spot.city || "India",
            isVerified: Boolean(spot.isVerified),
            isNetworkStation: Boolean(spot.isNetworkStation),
            isOccupied,
            statusColor,
            suggestedStop: false,
            selected: spot.id === selectedSpotId,
          },
        };
      })
      .filter((f): f is GeoJSON.Feature<GeoJSON.Point, SpotGeoJSONProperties> => f !== null);

    return {
      type: "FeatureCollection" as const,
      features,
    };
  }, [spots, availabilityMap, selectedSpotId]);

  // Update GeoJSON source & layers when map is ready or spots change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    if (!map.getStyle()) return;

    const geoSource = map.getSource("chargers-source") as GeoJSONSource | undefined;
    if (geoSource) {
      geoSource.setData(geojsonSpots);
    } else {
      map.addSource("chargers-source", {
        type: "geojson",
        data: geojsonSpots,
        cluster: true,
        clusterMaxZoom: 14,
        clusterRadius: 50,
      });
    }

    // Ensure cluster halo & circles exist
    if (!map.getLayer("clusters-halo")) {
      map.addLayer({
        id: "clusters-halo",
        type: "circle",
        source: "chargers-source",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": [
            "step",
            ["get", "point_count"],
            "#42CFFF",
            10,
            "#0878FF",
            30,
            "#111318",
          ],
          "circle-radius": [
            "step",
            ["get", "point_count"],
            26,
            10,
            32,
            30,
            38,
          ],
          "circle-opacity": 0.22,
        },
      });
    }

    if (!map.getLayer("clusters")) {
      map.addLayer({
        id: "clusters",
        type: "circle",
        source: "chargers-source",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": [
            "step",
            ["get", "point_count"],
            "#0878FF",
            10,
            "#0878FF",
            30,
            "#111318",
          ],
          "circle-radius": [
            "step",
            ["get", "point_count"],
            19,
            10,
            24,
            30,
            29,
          ],
          "circle-stroke-width": 3,
          "circle-stroke-color": "#FFFFFF",
          "circle-opacity": 0.96,
        },
      });
    }

    // Cluster count text (only add when style provides glyphs)
    if (!map.getLayer("cluster-count") && map.getStyle()?.glyphs) {
      try {
        map.addLayer({
          id: "cluster-count",
          type: "symbol",
          source: "chargers-source",
          filter: ["has", "point_count"],
          layout: {
            "text-field": ["get", "point_count_abbreviated"],
            "text-font": ["Noto Sans Bold"],
            "text-size": 13,
            "text-allow-overlap": true,
            "text-ignore-placement": true,
          },
          paint: {
            "text-color": "#FFFFFF",
          },
        });
      } catch (err) {
        console.warn("Cluster count label skipped:", err);
      }
    }

    // Soft halo behind individual station pins for clear visibility on OSM tiles
    if (!map.getLayer("unclustered-chargers-halo")) {
      map.addLayer({
        id: "unclustered-chargers-halo",
        type: "circle",
        source: "chargers-source",
        filter: ["!", ["has", "point_count"]],
        paint: {
          "circle-color": [
            "match",
            ["get", "statusColor"],
            "electric",
            "#0878FF",
            "green",
            "#16A34A",
            "amber",
            "#D97706",
            "gray",
            "#646E80",
            "#0878FF",
          ],
          "circle-radius": [
            "case",
            ["boolean", ["get", "selected"], false],
            20,
            15,
          ],
          "circle-opacity": 0.22,
        },
      });
    }

    // Unclustered charger pin circles
    if (!map.getLayer("unclustered-chargers")) {
      map.addLayer({
        id: "unclustered-chargers",
        type: "circle",
        source: "chargers-source",
        filter: ["!", ["has", "point_count"]],
        paint: {
          "circle-color": [
            "match",
            ["get", "statusColor"],
            "electric",
            "#0878FF",
            "green",
            "#16A34A",
            "amber",
            "#D97706",
            "gray",
            "#646E80",
            "#0878FF",
          ],
          "circle-radius": [
            "case",
            ["boolean", ["get", "selected"], false],
            12,
            9,
          ],
          "circle-stroke-width": 2.5,
          "circle-stroke-color": "#FFFFFF",
        },
      });
    }

    // Attach click & hover handlers once per layer lifecycle (reading latest spots via refs)
    if (!clusterClickRef.current && map.getLayer("clusters")) {
      clusterClickRef.current = (e: any) => {
        const features = map.queryRenderedFeatures(e.point, { layers: ["clusters"] });
        const clusterId = features[0]?.properties?.cluster_id;
        if (clusterId !== undefined) {
          (map.getSource("chargers-source") as GeoJSONSource)
            .getClusterExpansionZoom(clusterId)
            .then((zoom) => {
              if (zoom === null || zoom === undefined) return;
              const coords = (features[0].geometry as GeoJSON.Point).coordinates;
              map.easeTo({ center: [coords[0], coords[1]], zoom: zoom + 1 });
            })
            .catch((err) => {
              console.error("Error getting cluster expansion zoom:", err);
            });
        }
      };
      map.on("click", "clusters", clusterClickRef.current);
    }

    if (!unclusteredClickRef.current && map.getLayer("unclustered-chargers")) {
      unclusteredClickRef.current = (e: any) => {
        const feature = e.features?.[0];
        if (!feature) return;
        const spotId = feature.properties?.id;
        const matchedSpot = spotsRef.current.find((s) => s.id === spotId);
        if (matchedSpot) {
          setActivePopupSpot(matchedSpot);
          if (onSelectSpotRef.current) onSelectSpotRef.current(matchedSpot);
        }
      };
      map.on("click", "unclustered-chargers", unclusteredClickRef.current);
    }

    if (!clusterEnterRef.current && map.getLayer("clusters")) {
      clusterEnterRef.current = () => (map.getCanvas().style.cursor = "pointer");
      clusterLeaveRef.current = () => (map.getCanvas().style.cursor = "");
      map.on("mouseenter", "clusters", clusterEnterRef.current);
      map.on("mouseleave", "clusters", clusterLeaveRef.current);
    }

    if (!unclusteredEnterRef.current && map.getLayer("unclustered-chargers")) {
      unclusteredEnterRef.current = () => (map.getCanvas().style.cursor = "pointer");
      unclusteredLeaveRef.current = () => (map.getCanvas().style.cursor = "");
      map.on("mouseenter", "unclustered-chargers", unclusteredEnterRef.current);
      map.on("mouseleave", "unclustered-chargers", unclusteredLeaveRef.current);
    }
  }, [geojsonSpots, mapLoaded, geojsonVersion]);

  // Route layer update
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    if (routeGeometry && routeGeometry.coordinates && routeGeometry.coordinates.length > 1) {
      const routeGeoJSON: GeoJSON.Feature<GeoJSON.LineString> = {
        type: "Feature",
        geometry: routeGeometry,
        properties: {},
      };

      if (!map.getSource("route-source")) {
        map.addSource("route-source", {
          type: "geojson",
          data: routeGeoJSON,
        });

        map.addLayer(
          {
            id: "route-line",
            type: "line",
            source: "route-source",
            layout: {
              "line-join": "round",
              "line-cap": "round",
            },
            paint: {
              "line-color": emergencyMode ? "#DC2626" : "#0878FF",
              "line-width": 5,
              "line-opacity": 0.88,
            },
          },
          map.getLayer("clusters-halo")
            ? "clusters-halo"
            : map.getLayer("clusters")
              ? "clusters"
              : undefined
        );
      } else {
        (map.getSource("route-source") as GeoJSONSource).setData(routeGeoJSON);
      }

      const bounds = new LngLatBounds();
      routeGeometry.coordinates.forEach(([lng, lat]) => bounds.extend([lng, lat]));
      map.fitBounds(bounds, { padding: 48, maxZoom: 15 });
    } else if (map.getSource("route-source")) {
      map.removeLayer("route-line");
      map.removeSource("route-source");
    }
  }, [routeGeometry, mapLoaded, emergencyMode, geojsonVersion]);

  // User location marker & override handling
  const effectiveUserLoc = userLocationOverride ?? (userLocation ? { lat: userLocation.lat, lng: userLocation.lng } : null);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    if (effectiveUserLoc) {
      if (!userMarkerRef.current) {
        const el = document.createElement("div");
        el.className = "user-location-pin";
        el.innerHTML = `
          <div style="position:relative;width:24px;height:24px;">
            <style>
              @keyframes user-pulse { 0% { transform: scale(0.6); opacity: 0.8; } 100% { transform: scale(2.4); opacity: 0; } }
            </style>
            <div style="position:absolute;width:24px;height:24px;background:#0878FF;border-radius:50%;opacity:0.16;animation:user-pulse 1.8s infinite ease-out;"></div>
            <div style="position:absolute;top:4px;left:4px;width:16px;height:16px;background:#0878FF;border:2.5px solid #FFFFFF;border-radius:50%;box-shadow:0 2px 8px rgba(8,120,255,0.45);"></div>
          </div>
        `;

        userMarkerRef.current = new Marker({ element: el })
          .setLngLat([effectiveUserLoc.lng, effectiveUserLoc.lat])
          .addTo(map);
      } else {
        userMarkerRef.current.setLngLat([effectiveUserLoc.lng, effectiveUserLoc.lat]);
      }
    } else if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }
  }, [effectiveUserLoc, mapLoaded, geojsonVersion]);

  // Destination marker handling
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    if (destination) {
      if (!destMarkerRef.current) {
        const el = document.createElement("div");
        el.innerHTML = `
            <div style="width:28px;height:28px;background:#111318;border:2px solid #FFFFFF;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 3px 10px rgba(17,19,24,0.32);display:flex;align-items:center;justify-content:center;">
            <div style="width:8px;height:8px;background:#FFFFFF;border-radius:50%;transform:rotate(45deg);"></div>
          </div>
        `;
        destMarkerRef.current = new Marker({ element: el })
          .setLngLat([destination.lng, destination.lat])
          .addTo(map);
      } else {
        destMarkerRef.current.setLngLat([destination.lng, destination.lat]);
      }
    } else if (destMarkerRef.current) {
      destMarkerRef.current.remove();
      destMarkerRef.current = null;
    }
  }, [destination, mapLoaded, geojsonVersion]);

  // Trigger camera pan on initial valid bounds
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded || routeGeometry) return;

    if (emergencyMode && spots.length > 0) {
      const bounds = new LngLatBounds();
      let validCount = 0;
      if (effectiveUserLoc) {
        bounds.extend([effectiveUserLoc.lng, effectiveUserLoc.lat]);
        validCount++;
      }
      spots.forEach((s) => {
        const norm = normalizeCoordinates(s.coordinates?.lat ?? s.lat, s.coordinates?.lng ?? s.lng);
        if (norm) {
          bounds.extend([norm.lng, norm.lat]);
          validCount++;
        }
      });
      if (validCount > 1) {
        map.fitBounds(bounds, { padding: 48, maxZoom: 14 });
        return;
      }
    }

    if (effectiveUserLoc) {
      map.flyTo({ center: [effectiveUserLoc.lng, effectiveUserLoc.lat], zoom: 14 });
    } else if (spots.length > 0) {
      const bounds = new LngLatBounds();
      let validCount = 0;
      spots.forEach((s) => {
        const norm = normalizeCoordinates(s.coordinates?.lat ?? s.lat, s.coordinates?.lng ?? s.lng);
        if (norm) {
          bounds.extend([norm.lng, norm.lat]);
          validCount++;
        }
      });
      if (validCount > 0) {
        map.fitBounds(bounds, { padding: 48, maxZoom: 14 });
      }
    }
  }, [mapLoaded, effectiveUserLoc, spots, routeGeometry, emergencyMode, geojsonVersion]);

  // Recenter handler
  const handleRecenter = async () => {
    setLocationLoading(true);
    try {
      const loc = await getCurrentLocation();
      setUserLocation(loc);
      if (mapRef.current) {
        mapRef.current.flyTo({ center: [loc.lng, loc.lat], zoom: 14 });
      }
    } catch (err) {
      console.warn("Could not center on user location:", err);
    } finally {
      setLocationLoading(false);
    }
  };

  const containerStyle: React.CSSProperties | undefined = height ? { height, minHeight: height } : undefined;

  return (
    <div
      className={cn(
        "relative w-full rounded-[20px] overflow-hidden shadow-md border border-[#E2E6ED] bg-[#EEF0F4]",
        !height && "h-[500px] min-h-[380px]",
        className
      )}
      style={containerStyle}
    >
      {/* Initial Map Loading Indicator */}
      {!mapLoaded && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#EEF0F4]">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-[#E2E6ED] text-xs font-semibold text-[#111318]">
            <Loader2 className="w-4 h-4 animate-spin text-[#0878FF]" />
            <span>Loading map…</span>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {locationLoading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#FAFAFC]/70 backdrop-blur-xs">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg border border-[#E2E6ED] text-xs font-semibold text-[#111318]">
            <Loader2 className="w-4 h-4 animate-spin text-[#0878FF]" />
            <span>Finding your location...</span>
          </div>
        </div>
      )}

      {/* Recenter Control Button */}
      {showRecenter && (
        <button
          type="button"
          onClick={handleRecenter}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white/[0.95] backdrop-blur-md hover:bg-white text-[#111318] rounded-full shadow-[0_6px_18px_-6px_rgba(17,19,24,0.22)] border border-[#DCE2EB] transition-transform active:scale-95 cursor-pointer"
          title="Recenter on my location"
          aria-label="Recenter on my location"
        >
          <Navigation className="w-4 h-4 text-[#0878FF]" />
        </button>
      )}

      {/* Accuracy Banner */}
      {userLocation && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/[0.95] backdrop-blur-md rounded-full shadow-xs border border-[#DCE2EB] text-[11px] font-semibold text-[#4C5566]">
          {getAccuracyLabel(userLocation.accuracyTier, userLocation.accuracy)}
        </div>
      )}

      {/* Map Container Element */}
      <div ref={mapContainerRef} className="w-full h-full relative" />

      {/* Selected Spot Popup / Card Modal */}
      {activePopupSpot && (
        <div className="absolute bottom-4 left-4 right-4 z-20 max-w-sm mx-auto p-4 bg-white/[0.97] backdrop-blur-md rounded-[20px] shadow-[0_18px_40px_-14px_rgba(17,19,24,0.26)] border border-[#E2E6ED] animate-slide-up">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="font-display font-bold text-[#111318] text-[15px] flex items-center gap-1.5 leading-snug">
              {activePopupSpot.name}
              {activePopupSpot.isVerified && <BadgeCheck className="w-4 h-4 text-[#16A34A] shrink-0" />}
            </div>
            <button
              onClick={() => setActivePopupSpot(null)}
              className="text-xs text-[#646E80] hover:text-[#111318] p-1 rounded-full hover:bg-[#EEF0F4] transition-colors"
              aria-label="Close spot card"
            >
              ✕
            </button>
          </div>
          <div className="text-xs text-[#555F70] mb-3.5">
            {activePopupSpot.city || "Nearby Spot"} • {activePopupSpot.isNetworkStation && (!activePopupSpot.pricePerHour || activePopupSpot.pricePerHour === 0) ? "Pay at Station" : (activePopupSpot.pricePerHour ? `₹${activePopupSpot.pricePerHour}/hr` : "Free Charging")}
          </div>
          <button
            onClick={() => {
              if (onBookSpot) onBookSpot(activePopupSpot);
              setActivePopupSpot(null);
            }}
            className="w-full py-2.5 px-4 bg-[#0878FF] hover:bg-[#0666DC] text-white font-semibold text-xs rounded-full shadow-[0_10px_22px_-8px_rgba(8,120,255,0.5)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            Request Access
          </button>
        </div>
      )}
    </div>
  );
}

export default ChargePushMap;


