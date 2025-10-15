import { FeatureGroup } from "react-leaflet";
import { EditControl } from "react-leaflet-draw";

import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";

export interface PolygonDrawerProps {
  onPolygonCreated: (e: any) => void;
}

export default function PolygonDrawer({
  onPolygonCreated,
}: PolygonDrawerProps) {
  return (
    <FeatureGroup>
      <EditControl
        position="topright"
        onCreated={onPolygonCreated}
        draw={{
          rectangle: false,
          circle: false,
          circlemarker: false,
          marker: false,
          polyline: false,
          polygon: true,
        }}
        edit={{
          remove: true,
          edit: false,
        }}
      />
    </FeatureGroup>
  );
}
