'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

export default function ServiceAreaMap() {
    const mapRef = useRef<HTMLDivElement>(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    useEffect(() => {
        // Dynamically import Leaflet to avoid SSR issues
        const loadMap = async () => {
            const L = (await import('leaflet')).default;

            if (!mapRef.current || mapLoaded) return;

            const map = L.map(mapRef.current, {
                center: [7.3775, 3.9470], // Ibadan coordinates
                zoom: 12,
                scrollWheelZoom: false,
                zoomControl: true,
            });

            // Use OpenStreetMap tiles (no API key needed)
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18,
            }).addTo(map);

            // Custom marker icon
            const customIcon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="background:#00A8A8;width:32px;height:32px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C7 2 4 5.5 4 10c0 3 1.5 5 3 7l5 7 5-7c1.5-2 3-4 3-7 0-4.5-3-8-8-8zm0 11a3 3 0 100-6 3 3 0 000 6z"/></svg>
        </div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 32],
            });

            // Service area locations
            const locations = [
                { lat: 7.3775, lng: 3.9470, name: 'Halo Dental HQ - Ibadan' },
                { lat: 7.4000, lng: 3.9167, name: 'Bodija Area' },
                { lat: 7.3900, lng: 3.8800, name: 'UI / Agbowo Area' },
                { lat: 7.3600, lng: 3.9700, name: 'Ring Road Area' },
                { lat: 7.4200, lng: 3.9400, name: 'Mokola / Dugbe' },
                { lat: 7.3400, lng: 3.8600, name: 'Apata Area' },
            ];

            locations.forEach((loc) => {
                L.marker([loc.lat, loc.lng], { icon: customIcon })
                    .addTo(map)
                    .bindPopup(`<strong>${loc.name}</strong><br><small>Halo Dental service area</small>`);
            });

            // Service area circle
            L.circle([7.3775, 3.9470], {
                radius: 8000,
                fillColor: '#00A8A8',
                fillOpacity: 0.08,
                color: '#00A8A8',
                weight: 2,
                dashArray: '5, 10',
            }).addTo(map);

            setMapLoaded(true);
        };

        loadMap();
    }, [mapLoaded]);

    return (
        <section className="py-24 gradient-teal-dark relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-accent-green text-sm font-semibold uppercase tracking-wider mb-3">
                        <MapPin className="w-4 h-4" />
                        Service Areas
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                        We Come to You
                    </h2>
                    <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
                        Serving Ibadan and surrounding areas. Our mobile dental team brings professional care right to your doorstep.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    {/* Map */}
                    <div className="lg:col-span-2">
                        <div
                            ref={mapRef}
                            className="h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10"
                            aria-label="Map showing Halo Dental service areas in Ibadan"
                        />
                    </div>

                    {/* Areas List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white font-[family-name:var(--font-heading)] mb-6">
                            Areas We Serve
                        </h3>
                        {['Bodija', 'UI / Agbowo', 'Ring Road', 'Mokola / Dugbe', 'Apata', 'Challenge', 'Oluyole', 'Iwo Road'].map((area) => (
                            <div key={area} className="flex items-center gap-3 glass px-4 py-3 rounded-xl">
                                <div className="w-2 h-2 rounded-full bg-accent-green shrink-0" />
                                <span className="text-white/90 text-sm font-medium">{area}</span>
                            </div>
                        ))}
                        <p className="text-white/50 text-xs mt-4 italic">
                            * Contact us for locations outside listed areas
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
