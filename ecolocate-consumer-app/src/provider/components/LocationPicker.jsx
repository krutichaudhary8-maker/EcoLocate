import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

// Free vector basemap - no API key needed. Swap for a MapTiler style +
// VITE_MAPTILER_KEY if you want nicer cartography later.
const MAP_STYLE = 'https://demotiles.maplibre.org/style.json';
const DEFAULT_CENTER = [78.9629, 22.5937]; // roughly the center of India
const DEFAULT_ZOOM = 4;

/**
 * props:
 *  - value: { latitude, longitude } | null
 *  - onChange: ({ latitude, longitude }) => void
 */
export default function LocationPicker({ value, onChange }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const [searchText, setSearchText] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  // Initialize map once.
  useEffect(() => {
    if (mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: MAP_STYLE,
      center: value ? [value.longitude, value.latitude] : DEFAULT_CENTER,
      zoom: value ? 14 : DEFAULT_ZOOM,
    });

    map.addControl(new maplibregl.NavigationControl(), 'top-right');
    map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), 'top-right');

    map.on('click', (e) => {
      placeMarker(e.lngLat.lat, e.lngLat.lng);
    });

    mapRef.current = map;

    if (value) {
      placeMarker(value.latitude, value.longitude, { fly: false });
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function placeMarker(lat, lng, { fly = true } = {}) {
    const map = mapRef.current;
    if (!map) return;

    if (!markerRef.current) {
      markerRef.current = new maplibregl.Marker({ draggable: true, color: '#B9713D' })
        .setLngLat([lng, lat])
        .addTo(map);

      markerRef.current.on('dragend', () => {
        const pos = markerRef.current.getLngLat();
        onChange({ latitude: pos.lat, longitude: pos.lng });
      });
    } else {
      markerRef.current.setLngLat([lng, lat]);
    }

    if (fly) {
      map.flyTo({ center: [lng, lat], zoom: Math.max(map.getZoom(), 14) });
    }

    onChange({ latitude: lat, longitude: lng });
  }

  async function handleSearch(e) {
    if (e) e.preventDefault();
    if (!searchText.trim()) return;

    setSearching(true);
    setSearchError('');
    try {
      // Nominatim (OpenStreetMap) free geocoding - fine for dev use.
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
          searchText
        )}`
      );
      const results = await res.json();
      if (!results.length) {
        setSearchError('No matching location found. Try a more specific search.');
        return;
      }
      const { lat, lon } = results[0];
      placeMarker(parseFloat(lat), parseFloat(lon));
    } catch {
      setSearchError('Search failed. You can still click the map to set a location.');
    } finally {
      setSearching(false);
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch(e);
          }}
          placeholder="Search for an address or area"
          className="flex-1 rounded-md border border-canopy/20 px-3 py-2 text-sm focus:border-copper focus:ring-1 focus:ring-copper outline-none"
        />
        <button
          type="button"
          onClick={handleSearch}
          disabled={searching}
          className="px-4 py-2 rounded-md bg-canopy text-paper text-sm font-medium hover:bg-canopy-light transition-colors disabled:opacity-60"
        >
          {searching ? 'Searching…' : 'Search'}
        </button>
      </div>
      {searchError && <p className="text-rust text-sm mb-2">{searchError}</p>}

      <div
        ref={mapContainerRef}
        className="w-full h-72 sm:h-96 rounded-lg overflow-hidden border border-canopy/15"
      />

      <div className="mt-3 text-sm">
        {value ? (
          <div className="inline-flex flex-col gap-0.5 bg-moss/10 border border-moss/25 rounded-md px-3 py-2 font-mono text-canopy-dark">
            <span>Latitude: {value.latitude.toFixed(6)}</span>
            <span>Longitude: {value.longitude.toFixed(6)}</span>
          </div>
        ) : (
          <p className="text-ink/50">
            Search above, or click the map to drop a pin at your facility.
          </p>
        )}
      </div>
    </div>
  );
}
