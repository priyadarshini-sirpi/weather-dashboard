function getWeatherCondition(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  if (code <= 77) return "Snowy";
  if (code <= 99) return "Thunderstorm";

  return "Unknown";
}

export default function WeatherCard({ data, city, onRefresh, isFetching }) {
  return (
    <div className="weather">
      <h2>{city}</h2>

      <p>🌡 Temperature: {data.temperature}°C</p>
      <p>💨 Wind Speed: {data.windspeed} km/h</p>
      <p>🌤 Condition: {getWeatherCondition(data.weathercode)}</p>

      <button type="button" onClick={onRefresh}>
        {isFetching ? "Refreshing..." : "Refresh Weather"}
      </button>
    </div>
  );
}