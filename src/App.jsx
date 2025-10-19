import { useState, useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { eventsService } from './services/eventsService';
import EventCard from './components/EventCard';
import AdminPanel from './components/AdminPanel';
import LoginModal from './components/LoginModal';

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const eventsData = await eventsService.getEvents();
      setEvents(eventsData);
    } catch (error) {
      console.error('Error loading events:', error);
      alert('Error loading events. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      // Reload events to show non-admin view
      await loadEvents();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      await eventsService.deleteEvent(eventId);
      await loadEvents(); // Reload events after deletion
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Error deleting event. Please try again.');
    }
  };

  const handleEventCreated = () => {
    loadEvents(); // Reload events after creation
  };

  const handleEventUpdated = () => {
    loadEvents(); // Reload events after update
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="card p-8 text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <div className="text-lg font-semibold text-gray-700">Loading events...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      {/* Header */}
      <header>
        <div className="container">
          <div className="header-content">
            <div className="logo-container">
              <div className="logo">EF</div>
              <h1>EventFlow</h1>
            </div>
            
            <div className="header-actions">
              {user ? (
                <>
                  <span className="admin-badge">Admin Mode</span>
                  <button
                    onClick={handleLogout}
                    className="btn btn-secondary"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="btn btn-primary"
                >
                  Admin Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {/* Hero Section */}
        <div className="hero">
          <h2>Upcoming Events</h2>
          <p>Discover what's happening in your community</p>
          
          {user && (
            <div className="fade-in">
              <AdminPanel 
                onEventCreated={handleEventCreated}
                onEventUpdated={handleEventUpdated}
              />
            </div>
          )}
        </div>

        {/* Events List */}
        <div className="pb-12">
          {events.length === 0 ? (
            <div className="card text-center fade-in">
              <div className="empty-state">
                <div className="emoji">📅</div>
                <h3>No events scheduled</h3>
                <p>
                  {user 
                    ? "Create the first event to get started!" 
                    : "Check back soon for upcoming events."
                  }
                </p>
                {!user && (
                  <p className="text-sm text-muted">
                    Are you an admin? Sign in to manage events.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="events-list">
              {events.map((event, index) => (
                <div 
                  key={event.id} 
                  className="fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <EventCard
                    event={event}
                    isAdmin={!!user}
                    onDelete={handleDeleteEvent}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={() => {
            setShowLoginModal(false);
            loadEvents();
          }}
        />
      )}
    </div>
  );
}

export default App;