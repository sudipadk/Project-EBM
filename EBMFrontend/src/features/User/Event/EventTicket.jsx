import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./EventTicket.module.css";

export default function EventTicket() {
  const { bookingId } = useParams();
  const [ticket, setTicket] = useState(null);
  const ticketRef = useRef();

  useEffect(() => {
    axios
      .get(`/api/registrations/${bookingId}`)
      .then((res) => setTicket(res.data))
      .catch((err) => console.error("Failed to fetch ticket", err));
  }, [bookingId]);

  const handleDownload = () => {
    window.print();
  };

  if (!ticket) return <div className={styles.loading}>Loading ticket...</div>;

  const { eventId: event, name, email, phone, bookingDate, status, paymentStatus, _id } = ticket;

  return (
    <div className={styles.container} ref={ticketRef}>
      <article className={styles.ticket}>
        <section className={styles.eventInfo}>
          <img src={event.bannerUrl} alt="Event Banner" className={styles.banner} />
          <h1 className={styles.title}>{event.title}</h1>
          <dl className={styles.detailsList}>
            <div>
              <dt>Location</dt>
              <dd>{event.location}</dd>
            </div>
            <div>
              <dt>Date & Time</dt>
              <dd>{new Date(event.date).toLocaleString()}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{event.type === "paid" ? `Rs. ${event.price}` : "Free"}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{event.type === "paid" ? "Paid" : "Free"}</dd>
            </div>
          </dl>
        </section>

        <section className={styles.userInfo}>
          <h2 className={styles.sectionTitle}>Attendee Information</h2>
          <dl className={styles.detailsList}>
            <div>
              <dt>Full Name</dt>
              <dd>{name}</dd>
            </div>
            <div>
              <dt>Email Address</dt>
              <dd>{email}</dd>
            </div>
            <div>
              <dt>Phone Number</dt>
              <dd>{phone}</dd>
            </div>
            <div>
              <dt>Booking Date</dt>
              <dd>{new Date(bookingDate).toLocaleString()}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={status === "confirmed" ? styles.confirmed : styles.pending}>
                {status}
              </dd>
            </div>
            {event.type === "paid" && (
              <div>
                <dt>Payment</dt>
                <dd className={paymentStatus === "paid" ? styles.paid : styles.unpaid}>
                  {paymentStatus === "paid" ? "Paid" : "Unpaid"}
                </dd>
              </div>
            )}
            <div>
              <dt>Ticket ID</dt>
              <dd>{_id}</dd>
            </div>
          </dl>

          <button className={styles.downloadButton} onClick={handleDownload}>
            Download Ticket
          </button>
        </section>
      </article>
    </div>
  );
}
