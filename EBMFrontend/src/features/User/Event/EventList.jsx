import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import EventCard from "../../../components/EventCard";
import UserNavbar from "../../../components/UserNavbar";

import styles from "./EventList.module.css";

// Define your backend URL (use environment variables)
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000/api/v1"; // Adjusted port to 8000, using VITE_ for modern React setups

// --- START: YOU NEED TO IMPLEMENT THIS FUNCTION ---
// This function will convert a location string (e.g., "Kathmandu") into latitude and longitude.
// You need to replace this with an actual API call to a geocoding service (e.g., Google Maps Geocoding, Nominatim).
// Example: Using OpenStreetMap Nominatim (check their usage policy for limits)
const geocodeLocation = async (locationString) => {
  try {
    // Example with Nominatim (Public API, but respect limits and consider API key for production)
    const response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
      params: {
        q: locationString,
        format: 'json',
        limit: 1, // Get only the top result
        addressdetails: 1, // Include address details
      },
      headers: {
        'User-Agent': 'YourAppName/1.0 (your-email@example.com)' // Required by Nominatim
      }
    });

    if (response.data && response.data.length > 0) {
      const { lat, lon } = response.data[0];
      return { latitude: parseFloat(lat), longitude: parseFloat(lon) };
    } else {
      console.warn(`No geocoding results for: ${locationString}`);
      return null; // No results found
    }
  } catch (error) {
    console.error("Geocoding failed:", error);
    return null; // Geocoding failed
  }
};
// --- END: YOU NEED TO IMPLEMENT THIS FUNCTION ---


const EventList = () => {
  const [events, setEvents] = useState([]);
  const [locationInput, setLocationInput] = useState(""); // Input field state
  const [currentSearchLocation, setCurrentSearchLocation] = useState("all events"); // What's currently being displayed
  const [loading, setLoading] = useState(false); // Set to false initially, as we'll load on submit or initial render
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Function to fetch events based on search parameters (location or all)
  const fetchEvents = async (searchParams = {}) => {
    setLoading(true);
    setError(null); // Clear previous errors
    setEvents([]); // Clear previous events

    const { latitude, longitude, radiusKm, locationText } = searchParams;

    try {
      let res;
      if (latitude && longitude && radiusKm) {
        // Use the /nearby endpoint if coordinates are available
        res = await axios.get(`${BACKEND_URL}/events/nearby`, {
          params: {
            latitude: latitude,
            longitude: longitude,
            radiusKm: radiusKm,
            resolution: 9, // Can be dynamic if you add a slider for precision
          },
        });
        setCurrentSearchLocation(locationText || `within ${radiusKm}km of coordinates`);
      } else {
        // Default to fetching all events if no specific location/coordinates are provided
        res = await axios.get(`${BACKEND_URL}/events`, {
            // Your original filter for location string
            params: {
                locationQuery: locationText // Use locationQuery as per your backend's searchEvents filter
            }
        });
        setCurrentSearchLocation(locationText || "all events");
      }
      setEvents(res.data.data || []);
    } catch (err) {
      console.error("Failed to load events", err);
      setError("Failed to load events. Please try again or adjust your search.");
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Initial load: Fetch all events or default location
  useEffect(() => {
    // You can decide if you want to initially load all events, or a default location
    // For now, let's load all events, and then let the user search.
    fetchEvents({ locationText: "" }); // Calling with empty string to get all events initially
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!locationInput.trim()) {
      // If search input is empty, fetch all events
      fetchEvents({ locationText: "" });
      return;
    }

    setLoading(true);
    setError(null);
    const geocoded = await geocodeLocation(locationInput.trim());

    if (geocoded) {
      // If geocoding is successful, use coordinates for nearby search
      const { latitude, longitude } = geocoded;
      const defaultRadius = 10; // You might want to let the user select this
      fetchEvents({
        latitude,
        longitude,
        radiusKm: defaultRadius,
        locationText: locationInput.trim()
      });
    } else {
      // Fallback: if geocoding fails, try to search by location string (your old method)
      // This assumes your backend's /events endpoint with ?locationQuery works for text
      fetchEvents({ locationText: locationInput.trim() });
      setError("Could not pinpoint exact coordinates for this location, performing a text-based search instead.");
    }
  };

  return (
    <>
      <UserNavbar />

      <div className={styles.pageWrapper}>
        <div className={styles.headerSection}>
          <h1 className={styles.heading}>Explore Events</h1>

          <form className={styles.searchForm} onSubmit={handleSearch}>
            <input
              type="text"
              value={locationInput} // Use locationInput for the controlled component
              placeholder="Search by location (e.g., Kathmandu, New York)..."
              onChange={(e) => setLocationInput(e.target.value)}
              className={styles.searchInput}
              disabled={loading}
            />
            <button type="submit" className={styles.searchBtn} disabled={loading}>
              Search
            </button>
          </form>
        </div>

        {loading ? (
          <p className={styles.message}>Loading events...</p>
        ) : error ? (
          <p className={`${styles.message} ${styles.errorMessage}`}>{error}</p>
        ) : events.length === 0 ? (
          <p className={styles.message}>No events found for "{currentSearchLocation}".</p>
        ) : (
          <div className={styles.eventGrid}>
            {events.map((event) => (
              <div
                key={event._id}
                className={styles.eventCardWrapper}
                onClick={() => navigate(`/events/${event._id}`)}
              >
                <EventCard
                  _id={event._id}
                  eventTitle={event.eventTitle}
                  banner={event.banner}
                  organizer={event.createdBy?.companyName || "Unknown Organizer"} // Use createdBy.companyName as per your backend
                  address={event.address}
                  startDate={event.startDate}
                  endDate={event.endDate}
                  startTime={event.startTime}
                  endTime={event.endTime}
                  price={event.price}
                  eventType={event.eventType}
                  tags={event.tags?.slice(0, 5) || []}
                  views={event.views || 0}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default EventList;