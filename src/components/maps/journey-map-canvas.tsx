"use client";

import type { Feature, FeatureCollection, GeoJsonObject } from "geojson";
import type { PathOptions } from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { AttributionControl, CircleMarker, GeoJSON, MapContainer, Polyline, Popup } from "react-leaflet";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import "leaflet/dist/leaflet.css";

type MapCountry = { id: string; slug: string; isoCode: string; nameEn: string; nameFr: string; status: string; latitude: number; longitude: number };
type Segment = { id: string; routeType: string; status: string; fromCountry: MapCountry; toCountry: MapCountry };
type Checkpoint = { id: string; name: string; description: string; latitudeArea: number; longitudeArea: number; status: string; countryId: string };

const iso3ByIso2: Record<string, string> = { MA: "MAR", MR: "MRT", SN: "SEN", GM: "GMB", CI: "CIV", GH: "GHA", BJ: "BEN", GA: "GAB", AO: "AGO", NA: "NAM", ZA: "ZAF", BW: "BWA", TZ: "TZA", KE: "KEN", EG: "EGY" };

export default function JourneyMapCanvas({ locale, countries, segments, checkpoints }: { locale: Locale; countries: MapCountry[]; segments: Segment[]; checkpoints: Checkpoint[] }) {
  const [boundaries, setBoundaries] = useState<FeatureCollection | null>(null);
  const [selected, setSelected] = useState(countries[0]?.id ?? "");
  useEffect(() => {
    fetch("/geo/africa-natural-earth.geojson").then((response) => response.json()).then(setBoundaries).catch(() => setBoundaries(null));
  }, []);
  const selectedCountry = countries.find((country) => country.id === selected);
  const itinerary = useMemo(() => new Map(countries.map((country) => [iso3ByIso2[country.isoCode], country.status])), [countries]);

  return (
    <div>
      <div className="map-canvas" aria-label={locale === "en" ? "Interactive provisional map of Africa" : "Carte interactive provisoire de l'Afrique"}>
        <MapContainer center={[4, 17]} zoom={3} minZoom={2} maxZoom={7} maxBounds={[[-38, -22], [40, 58]]} scrollWheelZoom={false} attributionControl={false}>
          <AttributionControl position="bottomright" prefix="Natural Earth · public domain" />
          {boundaries && <GeoJSON data={boundaries as GeoJsonObject} style={(feature?: Feature) => {
            const status = feature?.properties?.ISO_A3 ? itinerary.get(feature.properties.ISO_A3) : undefined;
            const style: PathOptions = status === "VISITED" ? { fillColor: "#3c7568", fillOpacity: 0.72, color: "#a8c7bd", weight: 1 } : status ? { fillColor: "#d5a13d", fillOpacity: 0.48, color: "#f0d08b", weight: 1 } : { fillColor: "#46534f", fillOpacity: 0.42, color: "#6f7b76", weight: 0.65 };
            return style;
          }} />}
          {segments.map((segment) => <Polyline key={segment.id} positions={[[segment.fromCountry.latitude, segment.fromCountry.longitude], [segment.toCountry.latitude, segment.toCountry.longitude]]} pathOptions={{ color: segment.status === "COMPLETED" ? "#f7f3ea" : "#d5a13d", weight: segment.routeType === "MARITIME" ? 2 : 3, opacity: 0.85, dashArray: segment.routeType === "MARITIME" || segment.status === "PLANNED" ? "8 10" : undefined }} />)}
          {countries.map((country) => <CircleMarker key={country.id} center={[country.latitude, country.longitude]} radius={selected === country.id ? 8 : 5} pathOptions={{ color: "#ffffff", fillColor: country.status === "VISITED" ? "#3c7568" : "#d5a13d", fillOpacity: 1, weight: 2 }} eventHandlers={{ click: () => setSelected(country.id) }}><Popup><strong>{country[locale === "en" ? "nameEn" : "nameFr"]}</strong><br /><Link href={`/${locale}/explore/${country.slug}`}>{locale === "en" ? "Open country page" : "Ouvrir le pays"} →</Link></Popup></CircleMarker>)}
          {checkpoints.map((point) => <CircleMarker key={point.id} center={[point.latitudeArea, point.longitudeArea]} radius={3} pathOptions={{ color: "#287c8e", fillColor: "#287c8e", fillOpacity: 1 }}><Popup><strong>{point.name}</strong><p style={{ marginBottom: 0 }}>{point.description}</p></Popup></CircleMarker>)}
        </MapContainer>
      </div>
      <div className="map-legend"><span className="legend-item"><span className="legend-swatch" style={{ background: "#3c7568" }} />{locale === "en" ? "Visited" : "Visité"}</span><span className="legend-item"><span className="legend-swatch" />{locale === "en" ? "Planned" : "Prévu"}</span><span className="legend-item">— — {locale === "en" ? "Planned or maritime route" : "Route prévue ou maritime"}</span></div>
      {selectedCountry && <p style={{ color: "rgba(255,255,255,.72)", fontSize: ".78rem" }}>{locale === "en" ? "Selected: " : "Sélection : "}<Link href={`/${locale}/explore/${selectedCountry.slug}`} style={{ textDecoration: "underline" }}>{selectedCountry[locale === "en" ? "nameEn" : "nameFr"]}</Link></p>}
    </div>
  );
}
