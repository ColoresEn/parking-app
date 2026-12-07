"use client";

import { useState } from "react";
import {
  Map,
  MapControls,
  MapMarker,
  MarkerContent,
  MarkerPopup,
} from "@/components/ui/map";
import { Card } from "@/components/ui/card";

const parkingLocation = {
  latitude: 38.966703607785895,
  longitude: -0.18268598770092703,
};

export default function MapPage() {
  const [location, setLocation] = useState(parkingLocation);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-6 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Ubicación
        </h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Esoma Parking está en el centro de Gandia. Arrastra el marcador y
          haz clic en él para consultar sus coordenadas actuales.
        </p>
      </header>

      <Card
        role="region"
        aria-label="Mapa de Esoma Parking en el centro de Gandia"
        className="h-[420px] p-0 sm:h-[520px]"
      >
        <Map
          center={[parkingLocation.longitude, parkingLocation.latitude]}
          zoom={11}
          className="h-full w-full"
        >
          <MapMarker
            longitude={location.longitude}
            latitude={location.latitude}
            draggable
            onDragEnd={({ lat, lng }) =>
              setLocation({ latitude: lat, longitude: lng })
            }
          >
            <MarkerContent />
            <MarkerPopup>
              <p className="font-semibold text-foreground">Esoma Parking</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Latitud: {location.latitude.toFixed(6)}
              </p>
              <p className="text-sm text-muted-foreground">
                Longitud: {location.longitude.toFixed(6)}
              </p>
            </MarkerPopup>
          </MapMarker>
          <MapControls
            position="top-right"
            showZoom
            showCompass
            showLocate
            showFullscreen
          />
        </Map>
      </Card>
    </main>
  );
}
