// import { useEffect, useState } from "react";
// import axios from "axios";
// import EventCard from "../../../components/EventCard";

// import styles from "./CommonDesignCss.module.css";

// export default function MostInvolvedEvents() {
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:4000/api/v1/events?sort=-views")
//       .then((res) => {
//         setEvents(res.data.data?.slice(0, 4) || []);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch most involved events", err);
//       });
//   }, []);

//   return (
//     <section className={styles.wrapper}>
//       <h2>🔥 Most Involved Events</h2>
//       <div className={styles.grid}>
//         {events.map((event) => (
//           <EventCard key={event._id} {...event} />
//         ))}
//       </div>
//     </section>
//   );
// }
