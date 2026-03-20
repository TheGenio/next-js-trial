"use client"

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: '#1e293b', padding: '16px' }} className="text-white">
      <div className="flex gap-6" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <a href="/" className="hover:text-blue-300">Home</a>
        <a href="/weather" className="hover:text-blue-300">Weather</a>
      </div>
    </nav>
  )
}
