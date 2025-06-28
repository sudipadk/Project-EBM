import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './EventDetails.module.css';
import UserNavbar from '../../../components/UserNavbar';
import Footer from '../../../components/Footer';

const EventDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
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

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!event) return <div>Loading...</div>;

  return (
    <>
      <UserNavbar />

      <div className={styles.container}>
        <div className={styles.eventImage}>
          <img src={event.banner || "/hackathon.jpeg"} alt={event.eventTitle} />
        </div>

        <h1 className={styles.title}>{event.eventTitle}</h1>
        <p className={styles.views}>{event.views} views</p>

        <button
          className={styles.button}
          onClick={() => navigate(`/event-checkout/${id}`)}
        >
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
              <h2>Event Type</h2>
              <p>{event.eventType}</p>
            </div>

            <div className={styles.section}>
              <h2>Refund Policy</h2>
              <p>No Refunds</p>
            </div>

            <div className={styles.section}>
              <h2>Speaker</h2>
              <p>{event.speaker || "Not Available"}</p>
            </div>

            <div className={styles.section}>
              <h2>Speaker Biography</h2>
              <p>{event.speakerBio || "Not Available"}</p>
            </div>

            <div className={`${styles.section} ${styles.organizer}`}>
              <h2>Organized by</h2>
              <p>
                <strong>{event.createdBy?.companyName || "Unknown Organizer"}</strong><br />
                {event.createdBy?.email || "No contact available"}
              </p>
            </div>

            <div className={styles.section}>
              <h2>Posted On</h2>
              <p>{formatDate(event.createdAt)}</p>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.infoCard}>
            <div className={styles.section}>
              <h2>Date</h2>
              <p>{formatDate(event.startDate)} - {formatDate(event.endDate)}</p>
            </div>

            <div className={styles.section}>
              <h2>Time</h2>
              <p>{event.startTime} - {event.endTime}</p>
            </div>

            <div className={styles.section}>
              <h2>Location</h2>
              <p>{event.address}</p>
            </div>

            <div className={styles.section}>
              <h2>Price</h2>
              <p>{event.price === 0 ? "Free" : `Rs. ${event.price}`}</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <Footer />
      </div>
    </>
  );
};

export default EventDetails;
