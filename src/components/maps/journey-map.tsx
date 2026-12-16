"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n";

type MapCountry = { id: string; slug: string; isoCode: string; nameEn: string; nameFr: string; status: string; latitude: number; longitude: number };
type MapSegment = { id: string; routeType: string; status: string; fromCountry: MapCountry; toCountry: MapCountry };
type MapCheckpoint = { id: string; name: string; description: string; latitudeArea: number; longitudeArea: number; status: string; countryId: string };
export type JourneyMapProps = { locale: Locale; countries: MapCountry[]; segments: MapSegment[]; checkpoints: MapCheckpoint[] };

const ClientMap = dynamic(() => import("@/components/maps/journey-map-canvas"), {
  ssr: false,
  loading: () => <div className="map-canvas" style={{ display: "grid", placeItems: "center", color: "white" }}>Loading local map…</div>,
});

export function JourneyMap(props: JourneyMapProps) {
  return <ClientMap {...props} />;
}
