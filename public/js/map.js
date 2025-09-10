"use client";

import { useEffect } from "react";
import mapboxgl from "mapbox-gl";
import ReactDOMServer from "react-dom/server";
import PropertyPopup from "./PropertyPopup";

export default function PropertyMap() {
  useEffect(() => {
    mapboxgl.accessToken =
      "pk.eyJ1IjoiaG9hbmdoYW5kbiIsImEiOiJjbHp3YnUyc2cwMTl3MmtweWo1MjU0cnQ3In0.kJvlxTy_K1nVvwR8y5O8xA";

    const locations = [
      {
        coordinates: [-73.994601, 40.711536],
        properties: {
          image: "/images/section/box-house.jpg",
          url: "/property-details-v1",
          title: "Elegant studio flat",
          location: "102 Ingraham St, Brooklyn...",
          price: "$8.600",
          beds: 3,
          baths: 2,
          sqft: "2,100",
        },
      },
      {
        coordinates: [-74.016245, 40.710885],
        properties: {
          image: "/images/section/box-house-2.jpg",
          url: "/property-details-v1",
          title: "Modern apartment",
          location: "34 Broadway, NYC",
          price: "$9.200",
          beds: 2,
          baths: 2,
          sqft: "1,800",
        },
      },
    ];

    const map = new mapboxgl.Map({
      container: "map",
      style: "mapbox://styles/mapbox/light-v11",
      center: [-74.003099, 40.709295],
      zoom: 13,
      cooperativeGestures: true,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-left");
    map.addControl(
      new mapboxgl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
        showUserHeading: true,
      }),
      "top-left"
    );

    const popup = new mapboxgl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: [0, -15],
      className: "property-popup",
    });

    locations.forEach((location) => {
      const el = document.createElement("div");
      el.className = "map-marker-container";
      el.innerHTML = `
        <div class="marker-container">
          <div class="marker-card">
            <div class="face"></div>
          </div>
        </div>
      `;

      const marker = new mapboxgl.Marker(el)
        .setLngLat(location.coordinates)
        .addTo(map);

      el.addEventListener("click", () => {
        const markerContainer = el.querySelector(".marker-container");

        if (markerContainer.classList.contains("clicked")) {
          markerContainer.classList.remove("clicked");
          popup.remove();
        } else {
          markerContainer.classList.add("clicked");

          const popupHtml = ReactDOMServer.renderToString(
            <PropertyPopup
              property={location.properties}
              onClose={() => {
                markerContainer.classList.remove("clicked");
                popup.remove();
              }}
            />
          );

          popup.setLngLat(location.coordinates).setHTML(popupHtml).addTo(map);
        }
      });
    });

    map.dragRotate.disable();
    map.touchZoomRotate.disableRotation();

    return () => map.remove();
  }, []);

  return (
    <div
      id="map"
      style={{ width: "100%", height: "500px", borderRadius: "10px" }}
    />
  );
}
