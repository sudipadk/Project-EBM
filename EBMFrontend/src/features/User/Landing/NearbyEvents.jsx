import React, { useEffect, useState } from "react";
import axios from "axios";

import { IconLocation } from "../../../components/icons/IconLocation";
import EventCard from "../../../components/EventCard";

import styles from "./NearbyEvents.module.css";

export default function NearbyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNearbyEvents = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/events");
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch events", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNearbyEvents();
  }, []);

  return (
    <section className={styles.mainWrapper}>
      <header className={styles.header}>
        <IconLocation />
        <h1>Events near you</h1>
      </header>

      {loading ? (
        <p className={styles.message}>Loading events...</p>
      ) : events.length === 0 ? (
        <p className={styles.message}>No nearby events found.</p>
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
