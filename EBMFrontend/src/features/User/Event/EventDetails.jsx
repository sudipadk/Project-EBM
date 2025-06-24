import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import styles from './EventDetails.module.css';

const EventDetails = () => {
  const { id } = useParams(); // Get event ID from URL
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/v1/events/${id}`);
        setEvent(res.data.data);
      } catch (err) {
        console.error('Error fetching event details:', err);
      }
    };

    fetchEvent();
  }, [id]);

  if (!event) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.eventImage}>
        <img src={event.banner || "/default-event.jpg"} alt={event.eventTitle} />
      </div>

      <h1 className={styles.title}>{event.eventTitle}</h1>
      <p><strong>Speaker:</strong> {event.speaker}</p>
      <button className={styles.button}>
        Reserve a spot {event.price === 0 ? '- Free' : `- Rs. ${event.price}`}
      </button>

      <div className={styles.grid}>
        {/* Left Column */}
        <div>
          <div className={styles.section}>
            <h2>About this event</h2>
            <p>{event.eventDescription}</p>
          </div>

          <div className={`${styles.section} ${styles.tags}`}>
            <h2>Tags</h2>
            {event.tags.map((tag, idx) => (
              <span key={idx}>{tag}</span>
            ))}
          </div>

          <div className={styles.section}>
            <h2>Refund Policy</h2>
            <p>No Refunds</p>
          </div>

          <div className={styles.section}>
            <h2>Speaker Biography</h2>
            <p>{event.speakerBio || "Not Available"}</p>
          </div>

          <div className={`${styles.section} ${styles.organizer}`}>
            <h2>Organized by</h2>
            <p><strong>{event.organizer?.name || "Unknown Organizer"}</strong><br />
              {event.organizer?.description || "No details available"}
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.infoCard}>
          <div className={styles.section}>
            <h2>Date</h2>
            <p>{event.startDate} - {event.endDate}</p>
          </div>
          <div className={styles.section}>
            <h2>Time</h2>
            <p>{event.startTime}</p>
          </div>
          <div className={styles.section}>
            <h2>Location</h2>
            <p>{event.location}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
