import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getAnimals } from '../lib/api';
import { animalEmoji } from '../lib/animalEmoji';

// Fix default marker icons broken by Vite bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function makeEmojiIcon(emoji) {
  return L.divIcon({
    html: `<div style="font-size:24px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))">${emoji}</div>`,
    className: '',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

function LocationTracker({ onLocation }) {
  const map = useMap();
  useEffect(() => {
    map.locate({ watch: true, enableHighAccuracy: true });
    map.on('locationfound', e => onLocation(e.latlng));
    return () => { map.stopLocate(); map.off('locationfound'); };
  }, [map, onLocation]);
  return null;
}

// Joburg Zoo centre
const ZOO_CENTER = [-26.1743, 28.0125];

export default function MapPage() {
  const [animals, setAnimals] = useState([]);
  const [userPos, setUserPos] = useState(null);

  useEffect(() => { getAnimals().then(setAnimals); }, []);

  return (
    <div className="map-container">
      <MapContainer
        center={ZOO_CENTER}
        zoom={17}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={20}
        />

        <LocationTracker onLocation={setUserPos} />

        {userPos && (
          <>
            <Circle center={userPos} radius={8}
              pathOptions={{ color: '#2d6a4f', fillColor: '#2d6a4f', fillOpacity: 1, weight: 2 }} />
            <Circle center={userPos} radius={20}
              pathOptions={{ color: '#2d6a4f', fillColor: '#74c69d', fillOpacity: 0.25, weight: 0 }} />
          </>
        )}

        {animals.map(animal => (
          animal.location && (
            <Marker
              key={animal.id}
              position={[animal.location.lat, animal.location.lng]}
              icon={makeEmojiIcon(animalEmoji(animal))}
            >
              <Popup>
                <div style={{ textAlign: 'center', minWidth: 120 }}>
                  <div style={{ fontSize: 32 }}>{animalEmoji(animal)}</div>
                  <strong style={{ fontSize: 14 }}>{animal.name}</strong>
                  <br />
                  <em style={{ fontSize: 11, color: '#6b7280' }}>{animal.enclosure}</em>
                  <br />
                  <Link
                    to={`/animals/${animal.id}`}
                    style={{ fontSize: 12, color: '#2d6a4f', fontWeight: 600 }}
                  >
                    View profile →
                  </Link>
                </div>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
    </div>
  );
}
