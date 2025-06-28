import { Link } from "react-router-dom";
import styles from "./EventCard.module.css";
import { IconEyeOpen } from "./icons/IconEyeOpen.jsx";
import { IconHourglass } from "./icons/IconHourglass.jsx";
import { IconLightBulb } from "./icons/IconLightBulb.jsx";
import Tag from "./Tag.jsx";

export default function EventCard({
  eventTitle,
  organizer,
  startDate,
  endDate,
  startTime,
  endTime,
  price,
  eventType,
  tags = [],
  views,
  _id,
  // banner
}) {
  const formatDate = (date) =>
    new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <Link to={`/event/${_id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <img
            src= "/public/hackathon.jpeg"
            alt={eventTitle}
            className={styles.banner}
          />
        </div>

        <div className={styles.content}>
          <h2 className={styles.title}>{eventTitle}</h2>
          <p className={styles.organizer}>
            Organized by: <strong>{organizer || "Unknown"}</strong>
          </p>
          <p className={styles.type}><strong>Type:</strong> {eventType}</p>

          <div className={styles.tags}>
            <IconLightBulb />
            {tags.slice(0, 3).map((tag, i) => (
              <Tag key={i} tags={tag} />
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.date}>
            <IconHourglass />
            <span>
              {formatDate(startDate)} - {formatDate(endDate)} | {startTime} - {endTime}
            </span>
          </div>
          <div className={styles.meta}>
            <span><IconEyeOpen /> {views} views</span>
            <span className={styles.price}>${price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
