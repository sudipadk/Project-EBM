// // backend/utils/ReverseGeocode.js
// import axios from "axios";

// export const reverseGeocode = async (lat, lng) => {
//   try {
//     const response = await axios.get("https://nominatim.openstreetmap.org/reverse", {
//       params: {
//         lat,
//         lon: lng,
//         format: "json",
//       },
//       headers: {
//         "User-Agent": "asudip842@gmail.com",
//       },
//     });

//     return response.data?.display_name || "Address not found";
//   } catch (error) {
//     console.error("Reverse geocoding failed:", error.message);
//     return "Unknown location";
//   }
// };
