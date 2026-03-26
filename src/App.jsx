import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State to store the events fetched from the API
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch data from Laravel API when the component mounts
  useEffect(() => {
    fetch('http://localhost/api/events')
      .then(response => response.json())
      .then(data => {
        setEvents(data); // Store the fetched data in state
        setLoading(false); // Remove the loading screen
      })
      .catch(error => {
        console.error("Error fetching data from API:", error);
        setLoading(false);
      });
  }, [])

  // Show a loading state until the data arrives
  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <h2>Loading Amazing Events...</h2>
      </div>
    )
  }

  // Render the events once the data is ready
  return (
    <div className="container">
      <header className="header">
        <h1><span className="emoji">🔥</span> Upcoming Awesome Events</h1>
        <p>Discover the best experiences near you, live from our Laravel API!</p>
      </header>

      <div className="grid">
        {events.map(event => (
          <div key={event.id} className="card">
            <div className="card-header">
              <h2>{event.title}</h2>
              <div className="card-meta">
                <span className="meta-icon">📍</span> 
                {event.location}
              </div>
              <div className="date-badge">
                <span className="meta-icon">📅</span>
                {new Date(event.start_date).toLocaleString('en-US', {
                  weekday: 'short', month: 'short', day: 'numeric', 
                  hour: 'numeric', minute: '2-digit'
                })}
              </div>
            </div>
            
            <p className="description">
              {event.description ? event.description : "Get ready for an unforgettable experience! This amazing event is highly anticipated. Secure your spot now."}
            </p>
            
            <div className="card-footer">
              <div className="price-container">
                <span className="capacity">Capacity: {event.capacity}</span>
                <span className="price">${parseFloat(event.price).toFixed(2)}</span>
              </div>
              <button className="buy-btn">Buy Ticket</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App