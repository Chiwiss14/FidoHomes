"use client";

import { useEffect } from "react";
import mapboxgl from "mapbox-gl";

export default function MapBox() {
  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    const map = new mapboxgl.Map({
      container: "map", // ID of the container div
      style: "mapbox://styles/mapbox/streets-v11",
      center: [3.3792, 6.5244], // Lagos, Nigeria
      zoom: 10,
    });

    return () => map.remove(); // cleanup on unmount
  }, []);

  return (
    <div
      id="map"
      style={{ width: "100%", height: "400px", borderRadius: "10px" }}
    />
  );
}
