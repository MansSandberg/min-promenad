// src/App.tsx
import './Home.css';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
// import Post from '../components/post';
import { useEffect, useState } from 'react';
import { checkpoint } from '../models/checkpoint';
import Post from '../components/post';
import { finishIcon, homeIcon, walkIcon, walkStopIcon } from '../kart-ikoner';

// Skapa en typ-säker markörikon
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function Home() {

  const [route, setRoute] = useState<[number, number][]>([]);
  const [checkpoints, setCheckpoints] = useState<checkpoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/path/hoglandsleden')
      .then(res => res.json())
      .then(data => {
        setRoute(data);
        setLoading(false);
      });

    fetch('/checkpoint')
      .then(res => res.json())
      .then(data => {
        setCheckpoints(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="Home">
      <MapContainer
        center={[57.65010178029813, 14.711905373807852]}
        zoom={13}
        scrollWheelZoom={true}
        className='map'
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Nässjö station */}
        <Marker position={[57.65215543322559, 14.694626973247694]} icon={homeIcon} />
        {/* Eksjö station */}
        <Marker position={[57.66417438381572, 14.976175425012608]} icon={finishIcon} />


        {checkpoints.length > 0 && (
          <>
            {
              checkpoints.map(el => {
                return (
                  <Marker
                    key={el.id}
                    position={[el.lat, el.long]}
                    icon={DefaultIcon}
                  >
                    <Popup>
                      {new Date(+el.timestamp * 1000).toLocaleDateString('sv-SE')} {new Date(+el.timestamp * 1000).toLocaleTimeString('sv-SE')}<br />
                      {el.title}<br />
                      {el.message}
                    </Popup>
                  </Marker>
                );
              })
            }
          </>
        )}


        <Polyline
          positions={route}
          pathOptions={{
            color: 'red',
            weight: 4,
          }}
        />

        {route.length > 0 && (
          <>
            <Marker position={route[0]} icon={walkIcon}>
                    <Popup>
                      Här börjar <a href='https://www.naturkartan.se/sv/jonkopings-lan/ho16-lovhult-ranneborg' target='blank'>
                      Höglandsleden etapp HÖ16 Lövhult - Ränneborg - En del av Smålandsleden</a>
                    </Popup>
              </Marker>
            <Marker position={route[route.length - 1]} icon={walkStopIcon}>
                    <Popup>
                      Här slutar <a href='https://www.naturkartan.se/sv/jonkopings-lan/ho16-lovhult-ranneborg' target='blank'>
                      Höglandsleden etapp HÖ16 Lövhult - Ränneborg - En del av Smålandsleden</a>
                    </Popup>
              </Marker>
          </>
        )}

      </MapContainer>

      <div className='posts'>
        <h1>Min promenad</h1>

        {checkpoints.length > 0 && (
          <>
            {
              checkpoints.sort((a, b) => +b.timestamp - +a.timestamp).map(el => {
                return (
                  <Post title={el.title} message={el.message} timestamp={new Date(+el.timestamp * 1000)} imageURL={el.image_name} steps={el.steps} />
                )
              })
            }
          </>
        )}
      </div>
    </div>
  );
}

export default Home;

