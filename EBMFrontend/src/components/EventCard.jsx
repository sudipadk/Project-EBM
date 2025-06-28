import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./EventCard.module.css"; // Update path if needed

export default function EventCard({
  _id,
  eventTitle,
  banner,
  organizer,
  address,
  startDate,
  endDate,
  startTime,
  endTime,
  price,
  eventType,
  tags = [],
  views,
  isOwnedByMe = false,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isOwnedByMe) {
      navigate(`/company/events/${_id}/bookings`);
    } else {
      navigate(`/events/${_id}`);
    }
  };

  return (
    <div className={styles.card} onClick={handleClick}>
      <div className={styles.imageWrapper}>
        <img
          src={banner || "/default-event.jpg"}
          alt={eventTitle}
          className={styles.banner}
        />
      </div>

      <div className={styles.details}>
        <h3 className={styles.title}>{eventTitle}</h3>
        <p className={styles.organizer}>{organizer}</p>
        <p className={styles.address}>{address}</p>

        <div className={styles.dateTime}>
          <span>
            {new Date(startDate).toLocaleDateString()} -{" "}
            {new Date(endDate).toLocaleDateString()}
          </span>
          <span>
            {startTime} - {endTime}
          </span>
        </div>

        <p className={styles.eventType}>
          <strong>Type:</strong> {eventType}
        </p>
        <p className={styles.price}>
          <strong>Price:</strong> {price === 0 ? "Free" : `Rs. ${price}`}
        </p>

        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((tag, idx) => (
              <span key={idx} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className={styles.views}>{views} views</p>
      </div>
    </div>
  );
}
