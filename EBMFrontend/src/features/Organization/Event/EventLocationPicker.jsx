import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";

// This is a crucial fix for the default marker icon which is broken in some bundlers
// by default. It points to a CDN for the images.
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

/**
 * A sub-component that handles the map click event and reverse geocoding.
 * It's nested inside MapContainer to use the `useMapEvents` hook.
 *
 * @param {object} props
 * @param {function} props.onLocationChange - Callback function to send location data to parent.
 */
function LocationPickerLogic({ onLocationChange }) {
  const [position, setPosition] = useState(null);

  // This hook listens for events on the map container
  const map = useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);

      // Reverse geocoding using a public API (Nominatim).
      // This avoids the CORS issues you experienced with a local endpoint.
      try {
        // In your EventLocationPicker.jsx file
      const response = await axios.get(`http://localhost:4000/api/v1/geocode/reverse?lat=${e.latlng.lat}&lon=${e.latlng.lng}`);
        const address = response.data.display_name || "Unknown location";

        // Call the parent's callback with the new location data
        onLocationChange({
          latitude: lat,
          longitude: lng,
          address,
        });
      } catch (err) {
        console.error("Reverse geocoding failed:", err);
        onLocationChange({
          latitude: lat,
          longitude: lng,
          address: "Address not found",
        });
      }
    },
  });

  return position === null ? null : <Marker position={position} />;
}

/**
 * A reusable component for picking a location on a map.
 *
 * @param {object} props
 * @param {string} props.address - The address to display from the parent component.
 * @param {function} props.onLocationChange - The callback to receive the location data.
 */
export default function EventLocationPicker({ address, onLocationChange }) {
  // Default to a central position if no address/coordinates are provided.
  const defaultPosition = [27.7172, 85.324]; // Default to Kathmandu, Nepal
  const [position, setPosition] = useState(defaultPosition);

  // You can use a state to hold the position of the marker
  // or just let the LocationPickerLogic sub-component handle it
  // and pass the position up via onLocationChange.
  // The current implementation is simpler by letting the sub-component
  // handle the marker's state directly.

  return (
    <div style={{ position: "relative", height: "300px", width: "100%" }}>
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationPickerLogic onLocationChange={onLocationChange} />
      </MapContainer>
      {/* Display the selected address */}
      {address && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "10px",
            backgroundColor: "white",
            padding: "8px",
            borderRadius: "4px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            zIndex: 1,
            pointerEvents: "none", // Ensures clicks go through to the map
          }}
        >
          Selected Address: <strong>{address}</strong>
        </div>
      )}
    </div>
  );
}
