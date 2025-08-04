import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './EventDetails.module.css';
import UserNavbar from '../../../components/UserNavbar';
import Button from '../../../components/Button';
import Footer from '../../../components/Footer';
import { useAuth } from '../../../context/AuthContext';

const EventDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, accessToken } = useAuth();
  const [event, setEvent] = useState(null);
  const [hasBooked, setHasBooked] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelError, setCancelError] = useState('');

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

  useEffect(() => {
    const checkBooking = async () => {
      if (!user || !accessToken) return;

      try {
        const res = await axios.get(
          `http://localhost:4000/api/v1/registrations/check?userId=${user._id}&eventId=${id}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        setHasBooked(res.data.data.booked);
      } catch (err) {
        console.error('Error checking booking:', err);
      }
    };

    checkBooking();
  }, [user, accessToken, id]);


  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) return;

    axios.post(`http://localhost:4000/api/v1/registrations/confirm-paid-booking`,
      { sessionId },
      { headers: { Authorization: `Bearer ${accessToken}` } }
    )
      .then((res) => {
        console.log("Booking created:", res.data);
      })
      .catch((err) => {
        console.error("Booking creation failed:", err.response?.data || err.message);
      });
  }, [accessToken]);

  const handleCancelBooking = async () => {
    setIsCancelling(true);
    setCancelError('');
    try {
      await axios.post(
        `http://localhost:4000/api/v1/registrations/cancel?eventId=${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      setHasBooked(false); // Update UI: booking canceled
      alert('Your booking has been canceled successfully.');
    } catch (err) {
      console.error('Error canceling booking:', err);
      setCancelError(
        err.response?.data?.message || 'Failed to cancel booking. Please try again later.'
      );
    } finally {
      setIsCancelling(false);
    }
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  const isEventStarted = (startDateStr) => {
    const now = new Date();
    const start = new Date(startDateStr);
    return start <= now;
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
        {/* <p className={styles.views}>{event.views} views</p> */}

        {/* Conditionally show buttons */}
        {user && !hasBooked && !isEventStarted(event.startDate) && (
          <Button
            className={styles.button}
            onClick={() => navigate(`/event-checkout/${id}`)}
          >
            Reserve a spot {event.price === 0 ? '- Free' : `- Rs. ${event.price}`}
          </Button>
        )}

        {user && hasBooked && !isEventStarted(event.startDate) && (
          <>
            <Button
              className={styles.cancelButton}
              onClick={handleCancelBooking}
              disabled={isCancelling}
            >
              {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
            </Button>
            {cancelError && <p className={styles.errorMessage}>{cancelError}</p>}
          </>
        )}

        {user && hasBooked && isEventStarted(event.startDate) && (
          <>
            <div className={styles.alreadyBookedMessage}>
              You have already reserved a spot for this event.
            </div>

            {/* View Ticket only if current date < event end date */}
            {new Date() < new Date(event.endDate) && (
              <Button
                className={styles.button}
                onClick={() => navigate(`/event-ticket/${id}`)}
              >
                View Ticket
              </Button>
            )}
          </>
        )}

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

              {user && hasBooked && new Date() < new Date(event.endDate) && (
                <Button
                  className={styles.downloadButton}
                  onClick={() => navigate(`/event-ticket/${id}`)}
                >
                  🎫 Download Ticket
                </Button>
              )}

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