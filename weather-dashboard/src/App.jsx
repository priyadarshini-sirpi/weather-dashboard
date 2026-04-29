import { useState } from "react";
import { useWeather } from "./hooks/useWeather.js";
import { cities } from "./api/weatherApi.js";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import Loader from "./components/Loader.jsx";

export default function App() {
  const [city, setCity] = useState("bangalore");

  const { data, isLoading, isError, error, refetch, isFetching } =
    useWeather(city);

  return (
    <div className="app">
      <div className="card">
        <h1>Weather Dashboard</h1>

        <SearchBar onSearch={setCity} />

        {isLoading && <Loader />}

        {isError && (
          <p className="error">
            Failed to fetch weather: {error?.message}
          </p>
        )}

        {data && !isError && (
          <WeatherCard
            data={data}
            city={cities[city].name}
            onRefresh={refetch}
            isFetching={isFetching}
          />
        )}
      </div>
    </div>
  );
}