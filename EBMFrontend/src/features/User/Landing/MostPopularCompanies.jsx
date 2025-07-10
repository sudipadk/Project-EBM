// import { useEffect, useState } from "react";
// import axios from "axios";
// import styles from "./CommonDesignCss.module.css";

// export default function MostPopularCompanies() {
//   const [companies, setCompanies] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:4000/api/v1/companies/popular")
//       .then((res) => {
//         setCompanies(res.data.data?.slice(0, 4) || []);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch popular companies", err);
//       });
//   }, []);

//   return (
//     <section className={styles.wrapper}>
//       <h2>🏢 Most Popular Companies</h2>
//       <div className={styles.grid}>
//         {companies.map((company) => (
//           <div key={company._id} className={styles.card}>
//             <img
//               src={company.logo || "/default-company.png"}
//               alt={company.name}
//               className={styles.logo}
//             />
//             <h3>{company.name}</h3>
//             <p>{company.description?.slice(0, 100) || "No description."}</p>
//             <span>{company.totalEvents || 0} Events</span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
