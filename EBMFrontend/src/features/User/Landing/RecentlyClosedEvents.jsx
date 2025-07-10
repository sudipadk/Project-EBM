// import { useEffect, useState } from "react";
// import axios from "axios";
// import EventCard from "../../../components/EventCard";
// import styles from "./CommonDesignCss.module.css";

// export default function RecentlyClosedEvents() {
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     const today = new Date().toISOString();
//     axios.get(`http://localhost:4000/api/v1/events?endedBefore=${today}`)
//       .then((res) => {
//         setEvents(res.data.data?.slice(0, 4) || []);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch recently closed events", err);
//       });
//   }, []);

//   return (
//     <section className={styles.wrapper}>
//       <h2>⏳ Recently Closed Events</h2>
//       <div className={styles.grid}>
//         {events.map((event) => (
//           <EventCard key={event._id} {...event} />
//         ))}
//       </div>
//     </section>
//   );
// }
