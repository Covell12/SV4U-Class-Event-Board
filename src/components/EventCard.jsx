import { useState, useEffect } from 'react';

const EventCard = ({ event, isAdmin, onDelete }) => {
  const [formattedDate, setFormattedDate] = useState({});

  useEffect(() => {
    const formatDate = (date) => {
      if (!date) return { date: 'TBD', time: '', full: 'Date to be determined' };
      
      let eventDate;
      if (date.toDate) {
        // Firestore timestamp
        eventDate = date.toDate();
      } else if (date instanceof Date) {
        // JavaScript Date object
        eventDate = date;
      } else {
        // String date
        eventDate = new Date(date);
      }
      
      return {
        date: eventDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        }),
        time: eventDate.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        full: eventDate.toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        })
      };
    };

    setFormattedDate(formatDate(event.dateTime));
  }, [event.dateTime]);

  const handleEdit = () => {
    if (window.handleAdminEdit) {
      window.handleAdminEdit(event);
    }
  };

  return (
    <div className="event-item">
      <div className="event-header">
        <div className="flex-1">
          <h3 className="event-title">{event.title}</h3>
          <div className="event-meta">
            <div className="event-meta-item">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{formattedDate.full}</span>
            </div>
            <div className="event-meta-item">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{event.location}</span>
            </div>
          </div>
        </div>
        <div className="event-date-badge">
          {formattedDate.date}
        </div>
      </div>
      
      <p className="event-description">{event.description}</p>
      
      {isAdmin && (
        <div className="event-actions">
          <button
            onClick={handleEdit}
            className="btn btn-ghost"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(event.id)}
            className="btn btn-danger"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default EventCard;