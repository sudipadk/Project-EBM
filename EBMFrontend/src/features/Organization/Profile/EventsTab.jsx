import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./EventsTab.module.css";
import EventCard from "../../../components/EventCard";
import { useAuth } from "../../../context/AuthContext";

export default function EventsTab() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { accessToken } = useAuth();

  useEffect(() => {
    const fetchCompanyEvents = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/events/company/me", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        setEvents(res.data?.data || []);
      } catch (err) {
        console.error("Failed to fetch company events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyEvents();
  }, [accessToken]);

  return (
    <div className={styles.eventsTabSection}>
      <h2>Your Events</h2>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className={styles.eventsGrid}>
          {events.map((event) => (
            <EventCard
              key={event._id}
              _id={event._id}
              eventTitle={event.eventTitle}
              organizer={event.createdBy?.companyName || "You"}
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
              isOwnedByMe={true}

            />
          ))}
        </div>
      )}
    </div>
  );
}
