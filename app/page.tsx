export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center" style={{ backgroundColor: '#f8fafc' }}>
      <main className="flex flex-col items-center gap-8 py-20 px-6 text-center" style={{ maxWidth: '600px' }}>
        <img
          src="/weather-hero.svg"
          alt="Weather illustration"
          style={{ width: '200px', height: '150px' }}
        />
        <h1 className="text-4xl font-bold" style={{ color: '#1e293b' }}>
          Welcome to Weather App
        </h1>
        <p className="text-lg" style={{ color: '#64748b', lineHeight: '1.8' }}>
          Get real-time weather information for any city in the world.
          Search for current conditions, temperature, wind speed, and a 7-day forecast.
        </p>
        <a
          href="/weather"
          className="rounded-full text-white font-medium px-8 py-3"
          style={{ backgroundColor: '#3b82f6', textDecoration: 'none' }}
        >
          Check Weather →
        </a>
      </main>
    </div>
  );
}
