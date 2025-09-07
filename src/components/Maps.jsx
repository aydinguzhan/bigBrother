import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

export default function Maps({ pharmacies }) {
  const bounds = [
    [35.065, 32.85],
    [35.325, 34.0],
  ];

  return (
    <MapContainer
      id="container"
      bounds={bounds}
      zoom={11}
      scrollWheelZoom={true}
      style={{ height: "600px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pharmacies?.map((eczane, i) => (
        <Marker key={i} position={eczane.konum}>
          <Popup>{eczane.ad}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
