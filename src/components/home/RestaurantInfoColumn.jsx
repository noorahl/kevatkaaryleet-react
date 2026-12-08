import {Icon} from 'leaflet';
import {useEffect, useState} from 'react';
import {MapContainer, Marker, Popup, TileLayer} from 'react-leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

const GEOCODE_CACHE_KEY = 'restaurant-geocode-cache-v1';
const geocodeCache = new Map();
let geocodeQueue = Promise.resolve();
let lastGeocodeRequestAt = 0;

/**
 * Custom Leaflet icon configured for the restaurant marker.
 *
 * @constant
 * @type {Icon}
 */
const restaurantMarkerIcon = new Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function getCachedCoordinates(addressKey) {
  if (geocodeCache.has(addressKey)) {
    return geocodeCache.get(addressKey);
  }

  try {
    const stored = JSON.parse(localStorage.getItem(GEOCODE_CACHE_KEY) || '{}');
    if (
      !stored ||
      typeof stored !== 'object' ||
      !Object.prototype.hasOwnProperty.call(stored, addressKey)
    ) {
      return undefined;
    }

    const coordinates = stored[addressKey];
    if (
      coordinates === null ||
      (Number.isFinite(coordinates?.latitude) &&
        Number.isFinite(coordinates?.longitude))
    ) {
      geocodeCache.set(addressKey, coordinates);
      return coordinates;
    }
  } catch (error) {
    console.warn('Failed to read restaurant geocode cache:', error);
  }

  return undefined;
}

function cacheCoordinates(addressKey, coordinates) {
  geocodeCache.set(addressKey, coordinates);

  try {
    const stored = JSON.parse(localStorage.getItem(GEOCODE_CACHE_KEY) || '{}');
    const cache =
      stored && typeof stored === 'object' && !Array.isArray(stored)
        ? stored
        : {};
    localStorage.setItem(
      GEOCODE_CACHE_KEY,
      JSON.stringify({...cache, [addressKey]: coordinates}),
    );
  } catch (error) {
    console.warn('Failed to persist restaurant geocode cache:', error);
  }
}

function geocodeAddress(address, signal) {
  const addressKey = address.trim().toLowerCase();
  const cachedCoordinates = getCachedCoordinates(addressKey);
  if (cachedCoordinates !== undefined) {
    return Promise.resolve(cachedCoordinates);
  }

  const request = geocodeQueue.then(async () => {
    const delay = Math.max(0, 1000 - (Date.now() - lastGeocodeRequestAt));
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    if (signal.aborted) {
      const error = new Error('Geocoding request was cancelled.');
      error.name = 'AbortError';
      throw error;
    }

    lastGeocodeRequestAt = Date.now();
    const url = new URL('https://nominatim.openstreetmap.org/search');
    url.searchParams.set('format', 'jsonv2');
    url.searchParams.set('limit', '1');
    url.searchParams.set('q', address);

    const response = await fetch(url, {
      headers: {'Accept-Language': 'fi'},
      signal,
    });
    if (!response.ok) {
      throw new Error(`Nominatim returned HTTP ${response.status}.`);
    }

    const results = await response.json();
    const result = results[0];
    const latitude = Number(result?.lat);
    const longitude = Number(result?.lon);
    const coordinates =
      Number.isFinite(latitude) && Number.isFinite(longitude)
        ? {latitude, longitude}
        : null;

    cacheCoordinates(addressKey, coordinates);
    return coordinates;
  });

  geocodeQueue = request.catch(() => {});
  return request;
}

/**
 * Displays restaurant contact details, opening hours and a mapped location.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object|null} props.activeRestaurant - Selected restaurant data.
 * @param {boolean} [props.loading=false] - Whether restaurant data is loading.
 * @param {string} [props.error=''] - Restaurant loading error message.
 * @returns {JSX.Element} Restaurant information column.
 */
export default function RestaurantInfoColumn({
  activeRestaurant,
  loading = false,
  error = '',
}) {
  const hours = activeRestaurant?.opening_hours || '';
  const infoText = activeRestaurant?.info_text_fi || '';
  const phone = activeRestaurant?.phone_number || activeRestaurant?.phone || '';
  const address = activeRestaurant?.address?.trim() || '';
  const [geocodeResult, setGeocodeResult] = useState(null);
  const allWeekHours = hours.match(/^\s*ma\s*[-–]\s*su\b(.*)$/i);
  const parsedOpeningHourRows = hours.match(
    /(?:^|\s)(?:ma|ti|ke|to|pe|la|su)(?:\s*[-–]\s*(?:ma|ti|ke|to|pe|la|su))?\b[\s\S]*?(?=\s+(?:ma|ti|ke|to|pe|la|su)(?:\s*[-–]\s*(?:ma|ti|ke|to|pe|la|su))?\b|$)/gi,
  );
  const openingHourRows = allWeekHours
    ? [`ma-pe${allWeekHours[1]}`, `la-su${allWeekHours[1]}`]
    : (parsedOpeningHourRows?.map((row) => row.trim()) ??
      hours.split(/\s*[,;\n]\s*/).filter(Boolean));

  useEffect(() => {
    if (!address) return undefined;

    const controller = new AbortController();
    geocodeAddress(address, controller.signal)
      .then((coordinates) => {
        if (!controller.signal.aborted) {
          setGeocodeResult({address, coordinates});
        }
      })
      .catch((geocodeError) => {
        if (!controller.signal.aborted) {
          console.error('Failed to geocode restaurant address:', geocodeError);
          setGeocodeResult({
            address,
            error: 'Sijainnin haku epäonnistui. Yritä myöhemmin uudelleen.',
          });
        }
      });

    return () => controller.abort();
  }, [address]);

  const currentGeocodeResult =
    geocodeResult?.address === address ? geocodeResult : null;

  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-2xl bg-[#9c8f82] p-4 text-white">
        <h2 className="mb-3 text-xl font-semibold">Aukioloajat</h2>

        {loading && (
          <p className="mb-2 text-xs text-white/85">
            Päivitetään ravintolan tietoja...
          </p>
        )}
        {error && <p className="mb-2 text-xs text-amber-200">{error}</p>}

        <ul className="my-1 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {openingHourRows.map((row, index) => (
            <li key={`${row}-${index}`}>{row}</li>
          ))}
        </ul>
        <div className="my-1 space-y-1 text-sm leading-relaxed">
          {activeRestaurant?.address && <p>{activeRestaurant.address}</p>}
          {phone && <p>{phone}</p>}
          {activeRestaurant?.email && <p>{activeRestaurant.email}</p>}
        </div>

        {infoText && (
          <>
            <h3 className="mt-4 mb-2 text-lg font-semibold">
              Tietoa ravintolasta
            </h3>
            <p className="text-sm leading-relaxed">{infoText}</p>
          </>
        )}

        <h3 className="mt-4 mb-2 text-lg font-semibold">Reittiohjeet</h3>
        {!address || currentGeocodeResult?.error || !currentGeocodeResult ? (
          <div
            className="grid h-52 place-items-center rounded-xl bg-[#dedad3] p-3 text-center text-sm text-[#333333]"
            role={currentGeocodeResult?.error ? 'alert' : 'status'}
          >
            {!address
              ? 'Ravintolalle ei ole määritetty osoitetta.'
              : currentGeocodeResult?.error ||
                'Haetaan ravintolan sijaintia kartalle...'}
          </div>
        ) : currentGeocodeResult.coordinates ? (
          <div className="relative h-52 w-full overflow-hidden rounded-xl bg-[#dedad3]">
            <MapContainer
              center={[
                currentGeocodeResult.coordinates.latitude,
                currentGeocodeResult.coordinates.longitude,
              ]}
              zoom={16}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                position={[
                  currentGeocodeResult.coordinates.latitude,
                  currentGeocodeResult.coordinates.longitude,
                ]}
                icon={restaurantMarkerIcon}
              >
                <Popup>
                  {activeRestaurant?.name || 'Ravintola'}
                  <br />
                  {address}
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        ) : (
          <div
            className="grid h-52 place-items-center rounded-xl bg-[#dedad3] p-3 text-center text-sm text-[#333333]"
            role="status"
          >
            Osoitteelle ei löytynyt sijaintia kartalta.
          </div>
        )}
      </div>
    </aside>
  );
}
