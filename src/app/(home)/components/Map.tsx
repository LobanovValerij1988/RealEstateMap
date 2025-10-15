"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { LatLngExpression, Icon, divIcon } from "leaflet";
import { Home } from "@/types/home";
import MarkerClusterGroup from "react-leaflet-cluster";
import MarkerCluster from "leaflet.markercluster";

import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

export interface MapProps {
  posix: LatLngExpression;
  homes?: Home[];
  zoom?: number;
  isActive?: boolean;
}

const customMarker = new Icon({
  iconUrl: "/marker.png",
  iconSize: [16, 16],
});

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
      <MarkerClusterGroup
        //@ts-ignore
        iconCreateFunction={(cluster: any_) => {
          const count = cluster.getChildCount();
          return divIcon({
            html: `<div class="marker-cluster">${count}</div>`,
            className: "", // remove default styles
            iconSize: [40, 40],
          });
        }}
      >
        {homes.map((home, index) => {
          return (
            <Marker
              key={index}
              position={[home.lat, home.lng]}
              icon={customMarker}
            />
          );
        })}
      </MarkerClusterGroup>
    </MapContainer>
  );
}
