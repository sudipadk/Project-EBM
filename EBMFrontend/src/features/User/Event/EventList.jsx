import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import EventCard from "../../../components/EventCard";
import UserNavbar from "../../../components/UserNavbar";

import styles from "./EventList.module.css";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/events");
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Failed to load events", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <>
      <UserNavbar />

      <div className={styles.pageWrapper}>
        <h1 className={styles.heading}>Upcoming Events</h1>

        {loading ? (
          <p className={styles.message}>Loading events...</p>
        ) : events.length === 0 ? (
          <p className={styles.message}>No events available at the moment.</p>
        ) : (
          <div className={styles.eventListContainer}>
            {events.map((event) => (
              <div
                key={event._id}
                className={styles.eventCardWrapper}
                onClick={() => navigate(`/events/${event._id}`)}
              >
                <EventCard
                  date={new Date(event.startDate).toLocaleDateString()}
                  attendees={event.attendees || "1000+"}
                  EventTitle={event.eventTitle}
                  EventCompany={event.organizer?.name || "Unknown Organizer"}
                  tags={event.tags?.slice(0, 5) || []}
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
