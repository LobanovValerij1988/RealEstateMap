"use client";
import { useEffect, useState } from "react";
import {
  Root,
  Trigger,
  Portal,
  Content,
  Title,
  Overlay,
} from "@radix-ui/react-dialog";
import { LatLngExpression, LatLngTuple } from "leaflet";
import { Home } from "@/types/home";
import { useHomesContext } from "../context/homesContext";
import MapPreview from "./MapPreview";
import homesData from "@/../public/1000_homes.json";

const mapData = {
  posix: [59.9139, 10.7522] as LatLngExpression | LatLngTuple,
  zoom: 9,
};
export interface AccomidationMapProps {
  homes: Home[];
}

export default function AccommodationMap() {
  const [isClient, setIsClient] = useState(false);
  const allHomes = homesData as Home[];
  const { setHomes } = useHomesContext();
  const [homesAppeared, setHomesAppeared] = useState(allHomes);
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const onOpenChange = (e: boolean) => {
    if (!e) {
      setHomes(homesAppeared);
    } else {
      setHomesAppeared(allHomes);
    }
  };

  return (
    <Root onOpenChange={onOpenChange}>
      <Trigger className="w-60 h-60 z-0 pointer-cursor">
        <MapPreview
          posix={mapData.posix}
          zoom={mapData.zoom}
          isActive={false}
          withPolygonDrawer={false}
        />
      </Trigger>
      <Portal>
        <Overlay className="fixed inset-0 bg-black/50 z-10" />
        <Content
          className="fixed w-1/2 h-1/2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     bg-white p-10 z-20"
        >
          <Title className="sr-only">Map Preview</Title>
          <MapPreview
            posix={mapData.posix}
            zoom={mapData.zoom}
            homesAppeared={homesAppeared}
            setHomesAppeared={setHomesAppeared}
            isActive={true}
            withPolygonDrawer={true}
          />
        </Content>
      </Portal>
    </Root>
  );
}
