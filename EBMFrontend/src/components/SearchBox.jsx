// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import SearchBar from "./SearchBar.jsx";

// export default function SearchBox() {
//   const [query, setQuery] = useState("");
//   const navigate = useNavigate();

//   const handleSearch = () => {
//     const trimmedQuery = query.trim();
//     console.log("Searching:", trimmedQuery); // Debug
//     if (trimmedQuery) {
//       navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
//       setQuery("");
//     }
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       handleSearch();
//     }
//   };

//   return (
//     <SearchBar
//       value={query}
//       onChange={(e) => setQuery(e.target.value)}
//       onKeyDown={handleKeyDown}
//       onSearchClick={handleSearch}
//     />
//   );
// }