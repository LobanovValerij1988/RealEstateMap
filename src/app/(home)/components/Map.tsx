"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { LatLngExpression, Icon, divIcon } from "leaflet";
import { Home } from "@/types/home";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { useState } from "react";
import * as turf from "@turf/turf";
import { Feature, Polygon, GeoJsonProperties } from "geojson";
import PolygonDrawer from "./PolygonDrawer";
import homesData from "@/../public/1000_homes.json";

import "leaflet.markercluster";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

export interface MapProps {
  posix: LatLngExpression;
  homesAppeared?: Home[];
  setHomesAppeared?: (homes: Home[]) => void;
  zoom?: number;
  isActive?: boolean;
  withPolygonDrawer?: boolean;
}

const customMarker = new Icon({
  iconUrl: "/marker.png",
  iconSize: [16, 16],
});

export default function Map({
  zoom = 19,
  isActive = true,
  homesAppeared = [],
  setHomesAppeared = () => {},
  posix,
  withPolygonDrawer = true,
}: MapProps) {
  const allHomes = homesData as Home[];
  const [polygons, setPolygons] = useState<
    Feature<Polygon, GeoJsonProperties>[]
  >([]);

  const onPolygonCreated = (e: any) => {
    const layer = e.layer;
    if (layer instanceof L.Polygon) {
      const polygonCoords = layer.getLatLngs() as L.LatLng[][];
      const coords = polygonCoords[0].map((p) => [p.lng, p.lat]);
      if (
        coords.length > 1 &&
        (coords[0][0] !== coords[coords.length - 1][0] ||
          coords[0][1] !== coords[coords.length - 1][1])
      ) {
        coords.push(coords[0]);
      }
      const polygon = turf.polygon([coords.map((p) => [p[0], p[1]])]);
      setPolygons((prev) => [...prev, polygon]);
      const filteredHomes = allHomes.filter((home) =>
        [...polygons, polygon].some((poly) =>
          turf.booleanPointInPolygon(turf.point([home.lng, home.lat]), poly)
        )
      );
      setHomesAppeared(filteredHomes);
    }
  };

  return (
    <MapContainer
      center={posix}
      zoom={zoom}
      scrollWheelZoom={isActive}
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
      {withPolygonDrawer && (
        <PolygonDrawer onPolygonCreated={onPolygonCreated} />
      )}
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
        {homesAppeared.map((home, index) => {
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
