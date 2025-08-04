import React, { useEffect, useState } from "react";
import axios from "axios";

import { IconLocation } from "../../../components/icons/IconLocation";
import EventCard from "../../../components/EventCard";

import styles from "./NearbyEvents.module.css";

// Define your backend URL (use environment variables in a real app)
const BACKEND_URL ="http://localhost:4000/api/v1";

export default function NearbyEvents() {
  const [events, setEvents] = useState([]);
  const [loadingLocation, setLoadingLocation] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [eventsError, setEventsError] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [radiusKm, setRadiusKm] = useState(5); // Default search radius in km

  // 1. Get User's Current Location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
          setLoadingLocation(false);
          setLocationError(null); // Clear any previous location errors
        },
        (error) => {
          console.error("Geolocation Error:", error);
          let errorMessage = "Unable to retrieve your location.";
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage += " Permission denied. Please enable location services in your browser settings.";
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage += " Location information is unavailable.";
              break;
            case error.TIMEOUT:
              errorMessage += " The request to get user location timed out.";
              break;
            case error.UNKNOWN_ERROR:
              errorMessage += " An unknown error occurred.";
              break;
            default:
              errorMessage += " Please ensure location services are enabled and granted permissions for this site.";
          }
          setLocationError(errorMessage);
          setLoadingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 } // Options for getCurrentPosition
      );
    } else {
      setLocationError("Geolocation is not supported by your browser.");
      setLoadingLocation(false);
    }
  }, []); // Run once on component mount

  // 2. Fetch Nearby Events when location is available or radius changes
  useEffect(() => {
    const fetchEvents = async () => {
      if (latitude === null || longitude === null) {
        // Don't fetch if location isn't available yet
        return;
      }
      if (radiusKm <= 0) {
        setEventsError("Radius must be a positive number.");
        return;
      }

      setLoadingEvents(true);
      setEventsError(null); // Clear previous errors
      setEvents([]); // Clear previous results

      try {
        const res = await axios.get(`${BACKEND_URL}/events/nearby`, {
          params: {
            latitude: latitude,
            longitude: longitude,
            radiusKm: radiusKm,
            resolution: 9, // Using resolution 9 as discussed
          },
        });
        // Assuming res.data.data holds the array of events
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch nearby events", err);
        setEventsError("Failed to fetch nearby events. Please try again.");
        if (err.response && err.response.data && err.response.data.message) {
            setEventsError(err.response.data.message); // Use backend error message if available
        }
      } finally {
        setLoadingEvents(false);
      }
    };

    // Only fetch events if location data is present and no location error occurred
    if (!loadingLocation && latitude !== null && longitude !== null && !locationError) {
      fetchEvents();
    }
  }, [latitude, longitude, radiusKm, loadingLocation, locationError]); // Re-run when these dependencies change

  return (
    <section className={styles.mainWrapper}>
      <header className={styles.header}>
        <IconLocation />
        <h1>Events near you</h1>
      </header>

      {/* Displaying location status */}
      {loadingLocation && (
        <p className={styles.message}>Detecting your location...</p>
      )}
      {locationError && (
        <p className={`${styles.message} ${styles.errorMessage}`}>
          {locationError}
        </p>
      )}

      {/* Radius control and manual search button (optional, can be removed if auto-fetch on location is sufficient) */}
      {!loadingLocation && !locationError && (
        <div className={styles.searchControls}>
          <label htmlFor="radius">Search Radius (km):</label>
          <input
            type="number"
            id="radius"
            value={radiusKm}
            onChange={(e) => setRadiusKm(parseFloat(e.target.value) || 0)}
            min="1"
            max="100"
            disabled={loadingEvents}
          />
          {/* You can add a button here if you want to trigger search manually,
              but the useEffect will already trigger on radiusKm change.
              <button onClick={() => fetchNearbyEvents()} disabled={loadingEvents}>
                Search
              </button>
          */}
        </div>
      )}

      {/* Displaying events status */}
      {loadingEvents ? (
        <p className={styles.message}>Loading nearby events...</p>
      ) : eventsError ? (
        <p className={`${styles.message} ${styles.errorMessage}`}>
          {eventsError}
        </p>
      ) : events.length === 0 ? (
        !loadingLocation && !locationError && ( // Only show "No events" if location is confirmed and no error
          <p className={styles.message}>
            No events found within {radiusKm} km of your location. Try a larger radius or check back later.
          </p>
        )
      ) : (
        <div className={styles.eventsGrid}>
          {events.map((event) => (
            <EventCard
              key={event._id}
              _id={event._id}
              eventTitle={event.eventTitle}
              organizer={event.createdBy?.companyName || "Unknown Organizer"}
              address={event.address || "Online / Not Provided"}
              startDate={event.startDate}
              endDate={event.endDate}
              startTime={event.startTime}
              endTime={event.endTime}
              price={event.price || 0}
              eventType={event.eventType || "General"}
              tags={event.tags || []}
              views={event.views || 0}
              banner={event.banner || "/default-event.jpg"}
            />
          ))}
        </div>
      )}
    </section>
  );
}