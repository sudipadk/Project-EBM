// import { cns } from "../utils/classNames.js";
import { IconEyeOpen } from "./icons/IconEyeOpen.jsx";
import { IconHourglass } from "./icons/IconHourglass.jsx";
import { IconLightBulb } from "./icons/IconLightBulb.jsx";
import styles from "./EventCard.module.css";
import Tag from "./Tag.jsx";
import { Link } from "react-router-dom";

export default function EventCard({
  eventTitle,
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
  banner,
  _id
}) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Link to={`/event/${_id}`} className={styles.cardLink}>
      <div className={styles.mainWrapper}>
        <div className={styles.shrinkWrapper}>
          <div className={styles.topMainWrapper}>
            <div className={styles.topLWrapper}>
              <img
                className={styles.loginimg}
                src={banner || "/default-event.jpg"}
                alt={eventTitle}
              />
            </div>
            <div className={styles.topRWrapper}>
              <h1>{eventTitle}</h1>
              <h2>Organized by: {organizer}</h2> {/* organizer as string */}
              <h3>Type: {eventType}</h3>
              
              <div className={styles.tagsWrapper}>
                <IconLightBulb />
                <h3>Tags:</h3>
                {tags.slice(0, 3).map((tag, index) => (
                  <Tag key={index} tags={tag} />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.bottomMainWrapper}>
            <div className={styles.bottomLWrapper}>
              <IconHourglass />
              <h3>
                {formatDate(startDate)} - {formatDate(endDate)}
              </h3>
              <h3>
                {startTime} - {endTime}
              </h3>
            </div>

            <div className={styles.bottomRWrapper}>
              <IconEyeOpen />
              <h3>{views} views</h3>
              <h3>Price: ${price}</h3>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
