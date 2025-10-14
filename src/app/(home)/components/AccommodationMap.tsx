import {
  Root,
  Trigger,
  Portal,
  Content,
  Title,
  Overlay,
} from "@radix-ui/react-dialog";
import MapPreview from "./MapPreview";
import { LatLngExpression, LatLngTuple } from "leaflet";

const mapData = {
  posix: [59.9139, 10.7522] as LatLngExpression | LatLngTuple,
  zoom: 9,
};

export default function AccommodationMap() {
  return (
    <Root>
      <Trigger className="w-60 h-60 z-0 pointer-cursor">
        <MapPreview
          posix={mapData.posix}
          zoom={mapData.zoom}
          isActive={false}
        />
      </Trigger>
      <Portal>
        <Overlay className="fixed inset-0 bg-black/50 z-10" />
        <Content
          className="fixed w-1/2 h-1/2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     bg-white p-10 z-20"
        >
          <Title className="sr-only">Map Preview</Title>
          <MapPreview posix={mapData.posix} zoom={mapData.zoom} />
        </Content>
      </Portal>
    </Root>
  );
}
