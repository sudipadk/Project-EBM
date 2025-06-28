import React, { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../../../../components/EventCard"; // Adjust path as needed
import styles from "./ReservedEvents.module.css";

const EventsReserved = () => {
  const [currentEvents, setCurrentEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCurrentEvents = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:4000/api/v1/registrations/current-events", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setCurrentEvents(res.data.data || []);
      } catch (err) {
        setError("Failed to fetch current booked events.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentEvents();
  }, []);

  if (loading) return <p className={styles.message}>Loading your reserved events...</p>;
  if (error) return <p className={styles.messageError}>{error}</p>;

  return (
    <section className={styles.mainWrapper}>
      <header className={styles.header}>
        <h2>Your Current Booked Events</h2>
      </header>

      {currentEvents.length === 0 ? (
        <p className={styles.message}>You have no current reserved events.</p>
      ) : (
        <div className={styles.eventsGrid}>
          {currentEvents.map(({ event }) => (
            <EventCard
              key={event._id}
              _id={event._id}
              eventTitle={event.eventTitle}
              organizer={event.createdBy?.companyName || "Unknown Organizer"}
              address={event.address || "Not Provided"}
              startDate={event.startDate}
              endDate={event.endDate}
              startTime={event.startTime}
              endTime={event.endTime}
              price={event.price || 0}
              eventType={event.eventType}
              tags={event.tags || []}
              views={event.views || 0}
              banner="/hackathon.jpeg"
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default EventsReserved;
