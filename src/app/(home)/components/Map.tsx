"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { LatLngExpression, divIcon } from "leaflet";
import { Home } from "@/types/home";
// import MarkerClusterGroup from "react-leaflet-cluster";

import "leaflet/dist/leaflet.css";

export interface MapProps {
  posix: LatLngExpression;
  homes?: Home[];
  zoom?: number;
  isActive?: boolean;
}

export default function Map(Map: MapProps) {
  const { zoom = 19, isActive = true, homes = [], posix } = Map;
  return (
    <MapContainer
      center={posix}
      zoom={zoom}
      scrollWheelZoom={false}
      dragging={isActive}
      doubleClickZoom={isActive}
      zoomControl={isActive}
      touchZoom={isActive}
      keyboard={isActive}
      boxZoom={isActive}
      className="w-full h-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {homes.map((home, index) => {
        const customIcon = divIcon({
          className: "",
          html: `
            <div class="w-5 h-5 flex justify-center items-center rounded-full bg-black text-white">
              ${home.bedrooms ? home.bedrooms : "0"}
            </div>
          `,
          iconAnchor: [20, 40],
        });
        return (
          <Marker
            key={index}
            position={[home.lat, home.lng]}
            icon={customIcon}
          />
        );
      })}
    </MapContainer>
  );
}
