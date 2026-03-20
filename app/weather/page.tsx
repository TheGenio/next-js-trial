/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect } from "react"

export default function WeatherPage() {
  const [city, setCity] = useState("London")
  const [inputValue, setInputValue] = useState("London")
  const [weather, setWeather] = useState<any>(null)

  useEffect(() => {
    console.log("Fetching weather for:", city)

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
      .then((res) => res.json())
      .then((data: any) => {
        console.log("Geocoding result:", data)
        const loc = data.results[0]
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
        )
      })
      .then((res) => res.json())
      .then((data: any) => {
        console.log("Weather data:", data)
        setWeather(data)
      })
  }, [city])

  const handleSubmit = (e: any) => {
    e.preventDefault()
    console.log("Search submitted:", inputValue)
    setCity(inputValue)
  }

  const getWeatherLabel = (code: any) => {
    if (code === 0) return "Clear sky"
    if (code <= 3) return "Partly cloudy"
    if (code <= 48) return "Foggy"
    if (code <= 57) return "Drizzle"
    if (code <= 65) return "Rain"
    if (code <= 77) return "Snow"
    if (code <= 82) return "Rain showers"
    if (code <= 86) return "Snow showers"
    if (code <= 99) return "Thunderstorm"
    return "Unknown"
  }

  return (
    <div className="flex-1 py-10 px-4" style={{ backgroundColor: "#f8fafc" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h1 className="text-3xl font-bold mb-6" style={{ color: "#1e293b" }}>
          Weather Forecast
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
          <input
            type="text"
            value={inputValue}
            onChange={(e: any) => setInputValue(e.target.value)}
            className="flex-1 rounded-lg border px-4 py-2"
            style={{ borderColor: "#cbd5e1" }}
            placeholder="Enter city name..."
          />
          <button
            type="submit"
            className="rounded-lg text-white px-6 py-2 font-medium"
            style={{ backgroundColor: "#3b82f6" }}
          >
            Search
          </button>
        </form>

        {weather && (
          <div>
            <div
              className="rounded-xl p-6 mb-6"
              style={{ backgroundColor: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={`https://www.google.com/s2/favicons?sz=64&domain=open-meteo.com`}
                  alt="Weather icon"
                  style={{ width: "64px", height: "64px" }}
                />
                <div>
                  <h2 className="text-2xl font-semibold" style={{ color: "#1e293b" }}>
                    {city}
                  </h2>
                  <p style={{ color: "#64748b" }}>
                    {getWeatherLabel(weather.current.weather_code)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg p-4" style={{ backgroundColor: "#f1f5f9" }}>
                  <p className="text-sm" style={{ color: "#64748b" }}>Temperature</p>
                  <p className="text-2xl font-bold" style={{ color: "#1e293b" }}>
                    {weather.current.temperature_2m}°C
                  </p>
                </div>
                <div className="rounded-lg p-4" style={{ backgroundColor: "#f1f5f9" }}>
                  <p className="text-sm" style={{ color: "#64748b" }}>Wind Speed</p>
                  <p className="text-2xl font-bold" style={{ color: "#1e293b" }}>
                    {weather.current.wind_speed_10m} km/h
                  </p>
                </div>
              </div>
            </div>

            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}
            >
              <h3 className="text-xl font-semibold mb-4" style={{ color: "#1e293b" }}>
                7-Day Forecast
              </h3>
              <div className="space-y-3">
                {weather.daily.time.map((date: any, i: any) => (
                  <div
                    key={date}
                    className="flex justify-between items-center rounded-lg p-3"
                    style={{ backgroundColor: "#f8fafc" }}
                  >
                    <span className="font-medium" style={{ color: "#334155" }}>
                      {new Date(date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span style={{ color: "#64748b" }}>
                      {weather.daily.temperature_2m_min[i]}° / {weather.daily.temperature_2m_max[i]}°
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
