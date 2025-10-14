"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LatLngExpression, LatLngTuple } from "leaflet";

import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

export interface MapProps {
  posix: LatLngExpression | LatLngTuple;
  zoom?: number;
  isActive?: boolean;
}

const Map = (Map: MapProps) => {
  const { zoom = 19, isActive = true, posix } = Map;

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
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
};

export default Map;
