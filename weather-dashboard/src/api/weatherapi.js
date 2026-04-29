import axios from "axios";

export const cities = {
  bangalore: { name: "Bangalore", lat: 12.97, lon: 77.59 },
  mumbai: { name: "Mumbai", lat: 19.07, lon: 72.87 },
  delhi: { name: "Delhi", lat: 28.61, lon: 77.2 },
  chennai: { name: "Chennai", lat: 13.08, lon: 80.27 },
  hyderabad: { name: "Hyderabad", lat: 17.38, lon: 78.48 },
  kolkata: { name: "Kolkata", lat: 22.57, lon: 88.36 },
  pune: { name: "Pune", lat: 18.52, lon: 73.85 },
};

export async function fetchWeather(city) {
  const location = cities[city];

  if (!location) {
    throw new Error("City not found");
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current_weather=true`;

  const response = await axios.get(url);

  return response.data.current_weather;
}