import { useState } from "react";
import { cities } from "../api/weatherApi.js";

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState("bangalore");

  function handleSearch() {
    const city = input.toLowerCase().trim();

    if (cities[city]) {
      onSearch(city);
    } else {
      alert("City not found. Try bangalore, mumbai, delhi, chennai, hyderabad, kolkata, or pune.");
    }
  }

  return (
    <div className="search-box">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        placeholder="Enter city"
      />

      <button type="button" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}