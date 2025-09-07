import React, { useState, useEffect } from "react";
import { MapContainer, ImageOverlay, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
export default function Room() {
  // Alanın sınırlarını tanımla (resim boyutuna göre ayarlanır)
  const bounds = [
    [0, 0],
    [500, 500],
  ];

  const [position, setPosition] = useState([250, 250]);
  const [position2, setPosition2] = useState([250, 250]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition([100 + Math.random() * 300, 100 + Math.random() * 300]);
      setPosition2([200 + Math.random() * 150, 120 + Math.random() * 150]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1 min-h-[300px] md:min-h-[350px] p-2">
        <div className="font-semibold">Room-1</div>
        <MapContainer
          center={[250, 250]} // Resmin ortasına odaklan
          zoom={-1} // Görseli sığdırmak için uygun zoom
          style={{ height: "600px", width: "100%" }}
          crs={L.CRS.Simple} // Özel koordinat sistemi (resim haritaları için gerekli)
        >
          <ImageOverlay url="/room1.png" bounds={bounds} />

          <Marker position={position}>
            <Popup>IoT Cihazı burada</Popup>
          </Marker>
        </MapContainer>
      </div>
      <div className="flex-1 min-h-[300px] md:min-h-[350px] p-2">
        <div className="font-semibold">Room-2</div>

        <MapContainer
          center={[250, 250]} // Resmin ortasına odaklan
          zoom={-1} // Görseli sığdırmak için uygun zoom
          style={{ height: "600px", width: "100%" }}
          crs={L.CRS.Simple} // Özel koordinat sistemi (resim haritaları için gerekli)
        >
          <ImageOverlay url="/room1.png" bounds={bounds} />

          <Marker position={position2}>
            <Popup>IoT Cihazı burada</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
