import React, { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../../../../components/EventCard"; // Adjust path as needed
import styles from "./EventHistory.module.css";

const EventHistory = () => {
  const [pastEvents, setPastEvents] = useState([]);

  useEffect(() => {
    const fetchPastEvents = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/registrations/past-events", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });

        setPastEvents(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch past events:", err);
      }
    };

    fetchPastEvents();
  }, []);

  return (
    <section className={styles.mainWrapper}>
      <header className={styles.header}>
        <h2>Past Events You've Booked</h2>
      </header>

      {pastEvents.length === 0 ? (
        <p className={styles.message}>No past bookings found.</p>
      ) : (
        <div className={styles.eventsGrid}>
          {pastEvents.map(({ event }) => (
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
              banner= "/hackathon.jpeg"
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default EventHistory;
