// import axios from "axios";

// const BASE_URL = "http://localhost:4000/api/v1/events";

// // Create reusable axios instance
// const api = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//     "Accept": "application/json"
//   },
// });

// const fetchEvents = async (filters) => {
//   const queryParams = new URLSearchParams();

//   Object.entries(filters).forEach(([key, value]) => {
//     if (!value || (typeof value === "string" && value.trim() === "")) return;

//     if (Array.isArray(value)) {
//       value
//         .filter((item) => item && item.trim() !== "")
//         .forEach((item) => {
//           queryParams.append(key, item);
//         });
//     } else {
//       queryParams.append(key, value);
//     }
//   });

//   try {
//     const res = await api.get(`/events/search?${queryParams.toString()}`);
//     console.log("Axios Response:", res);

//     // Handle response structure
//     return res.data?.data || res.data || [];
//   } catch (err) {
//     console.error("Failed to fetch events:", err.response || err.message || err);
//     return [];
//   }
// };

// export default fetchEvents;