'use client';

import 'mapbox-gl/dist/mapbox-gl.css';
import { useEffect, useRef, useState } from 'react';
import type { Map, Marker } from 'mapbox-gl';
import { useTravelStore } from '@/lib/store';

export function MapScene() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<Map | null>(null);
  const mapboxRef = useRef<typeof import('mapbox-gl')>();
  const pins = useTravelStore((state) => state.pins);
  const selectPin = useTravelStore((state) => state.selectPin);
  const selectedPin = useTravelStore((state) => state.selectedPin);
  const [isReady, setReady] = useState(false);

  useEffect(() => {
    if (mapboxRef.current || typeof window === 'undefined') return;

    import('mapbox-gl').then((module) => {
      module.default.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';
      mapboxRef.current = module;
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!mapContainer.current || mapRef.current || !mapboxRef.current || !isReady) return;

    const map = new mapboxRef.current.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [17.0832, -22.9576],
      zoom: 4,
      pitch: 45,
      bearing: -20
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [isReady]);

  useEffect(() => {
    if (!mapRef.current || !mapboxRef.current || !isReady) return;

    const map = mapRef.current;

    const markers: Marker[] = pins.map((pin) => {
      const el = document.createElement('button');
      el.className = `rounded-full bg-primary/80 text-xs font-semibold text-slate-900 w-6 h-6 flex items-center justify-center border border-white/70 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/90 focus:ring-offset-2 focus:ring-offset-slate-900 transition-transform ${
        selectedPin?.id === pin.id ? 'scale-125' : 'scale-100'
      }`;
      el.innerHTML = '•';
      el.setAttribute('aria-label', `View ${pin.name}`);
      el.addEventListener('click', () => selectPin(pin.id));

      return new mapboxRef.current!.Marker({ element: el })
        .setLngLat([pin.lng, pin.lat])
        .setPopup(
          new mapboxRef.current!.Popup({ offset: 25 }).setHTML(
            `<div class="font-semibold text-slate-900">${pin.name}</div><p class="text-slate-600 text-sm">${pin.description}</p>`
          )
        )
        .addTo(map);
    });

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [isReady, pins, selectPin, selectedPin?.id]);

  useEffect(() => {
    if (!selectedPin || !mapRef.current) return;
    mapRef.current.flyTo({
      center: [selectedPin.lng, selectedPin.lat],
      zoom: 7,
      pitch: 60,
      bearing: -10,
      speed: 1.4
    });
  }, [selectedPin]);

  return <div ref={mapContainer} className="h-full w-full rounded-3xl" aria-label="Namibia travel map" />;
}
