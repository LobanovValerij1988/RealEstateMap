"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { MapProps } from "./Map";

export default function MapPreview(mapData: MapProps) {
  const Map = useMemo(
    () =>
      dynamic(() => import("./Map"), {
        loading: () => <p>A map is loading</p>,
        ssr: false,
      }),
    []
  );
  return <Map {...mapData} />;
}
