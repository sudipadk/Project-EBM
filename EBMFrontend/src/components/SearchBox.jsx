import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar.jsx";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const redirectToSearch = () => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      redirectToSearch();
    }
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <SearchBar
      value={query}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      onSearchClick={redirectToSearch}
    />
  );
}
