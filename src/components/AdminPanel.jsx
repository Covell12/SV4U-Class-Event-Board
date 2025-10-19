import { useState, useEffect } from 'react';
import { eventsService } from '../services/eventsService';

const AdminPanel = ({ onEventCreated, onEventUpdated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    dateTime: '',
    location: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setFormData({
      title: '',
      dateTime: '',
      location: '',
      description: ''
    });
    setEditingEvent(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingEvent) {
        await eventsService.updateEvent(editingEvent.id, formData);
        onEventUpdated?.();
      } else {
        await eventsService.createEvent(formData);
        onEventCreated?.();
      }
      
      resetForm();
      setIsOpen(false);
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Error saving event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    
    // Format date for datetime-local input
    const date = new Date(event.dateTime);
    const formattedDate = date.toISOString().slice(0, 16);
    
    setFormData({
      title: event.title,
      dateTime: formattedDate,
      location: event.location,
      description: event.description
    });
    setIsOpen(true);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
      resetForm();
    }
  };

  // Expose handleEdit to parent
  useEffect(() => {
    window.handleAdminEdit = handleEdit;
    
    return () => {
      window.handleAdminEdit = null;
    };
  }, []);

  return (
    <div className="text-center mb-8">
      <button
        onClick={() => setIsOpen(true)}
        className="btn btn-primary"
      >
        + Create New Event
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleOverlayClick}>
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingEvent ? 'Edit Event' : 'Create New Event'}</h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  resetForm();
                }}
                className="modal-close"
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="input-group">
                  <label className="label">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="input"
                    placeholder="Enter event title"
                  />
                </div>

                <div className="input-group">
                  <label className="label">Date & Time *</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.dateTime}
                    onChange={(e) => setFormData(prev => ({ ...prev, dateTime: e.target.value }))}
                    className="input"
                  />
                </div>

                <div className="input-group">
                  <label className="label">Location *</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="input"
                    placeholder="Enter event location"
                  />
                </div>

                <div className="input-group">
                  <label className="label">Description *</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="input textarea"
                    placeholder="Describe your event..."
                    rows="5"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                  >
                    {loading ? 'Saving...' : (editingEvent ? 'Update Event' : 'Create Event')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      resetForm();
                    }}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;