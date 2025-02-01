import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase/supabaseClient';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard = () => {
  const [formData, setFormData] = useState({
    event_name: '',
    eventDate: '',
    ticket_name: '',
    venue: '',
    ticket_price: ''
  });
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null); // Track which event is being edited
  const navigate = useNavigate();

  // Check if token exists to validate session
  useEffect(() => {
    const token = localStorage.getItem('authToken'); // Retrieve token from localStorage
    if (!token) {
      // If no token, redirect to login
      navigate('/admin');
    }

    // Event listener for 'Back' button
    const handleBackButton = () => {
      localStorage.removeItem('authToken'); // Remove token on back navigation
      navigate('/admin'); // Redirect to login page
    };

    // Add event listener for the back button (popstate event)
    window.addEventListener('popstate', handleBackButton);

    return () => {
      // Clean up the event listener when the component is unmounted
      window.removeEventListener('popstate', handleBackButton);
    };
  }, [navigate]);


  

  // Fetch events from Supabase
  const fetchEvents = async () => {
    const { data, error } = await supabase.from('events').select('*');
    if (error) {
      setError('Error fetching events');
      console.error(error);
    } else {
      setEvents(data);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.event_name || !formData.eventDate || !formData.ticket_name || !formData.venue || !formData.ticket_price) {
      setError('Please fill out all fields');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    const eventData = {
      event_name: formData.event_name,
      eventDate: formData.eventDate,
      ticket_name: formData.ticket_name,
      venue: formData.venue,
      ticket_price: parseFloat(formData.ticket_price)
    };

    // If editing, update the event
    if (editing) {
      const { data, error } = await supabase.from('events').update(eventData).eq('id', editing.id);

      if (error) {
        setError('Error updating event');
        console.error(error);
      } else {
        setSuccess(true);
        fetchEvents(); 
        setEditing(null); 
        setFormData({ event_name: '', eventDate: '', ticket_name: '', venue: '', ticket_price: '' }); // Reset form
      }
    } else {
      // Insert new event
      const { data, error } = await supabase.from('events').insert([eventData]);

      if (error) {
        setError('Error submitting event');
        console.error(error);
      } else {
        setSuccess(true);
        fetchEvents(); // Refresh the event list
        setFormData({ event_name: '', eventDate: '', ticket_name: '', venue: '', ticket_price: '' }); // Reset form
      }
    }

    setLoading(false);
  };

  // Handle delete
  const handleDelete = async (id) => {
    const { data, error } = await supabase.from('events').delete().eq('id', id);

    if (error) {
      setError('Error deleting event');
      console.error(error);
    } else {
      fetchEvents(); // Refresh the event list
    }
  };

  // Handle edit
  const handleEdit = (event) => {
    setEditing(event); // Set event to edit
    setFormData({
      event_name: event.event_name,
      eventDate: event.eventDate,
      ticket_name: event.ticket_name,
      venue: event.venue,
      ticket_price: event.ticket_price.toString() // Convert number to string for input
    });
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('authToken'); // Remove token
    navigate('/admin'); // Redirect to login page
  };

  return (
    <div>
      <style>{`
        body {
          font-family: 'Arial', sans-serif;
          background-color: #f0f2f5;
          margin: 0;
          padding: 0;
        }
        .container {
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        .logout-btn {
          background-color: #ff4d4d;
          color: white;
          padding: 10px 20px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          margin-bottom: 20px;
          float: right;
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .form label {
          font-weight: bold;
        }
        .form input {
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 5px;
          font-size: 16px;
        }
        .form button {
          background-color: #28a745;
          color: white;
          padding: 10px 15px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 16px;
        }
        .form button[disabled] {
          background-color: #ccc;
          cursor: not-allowed;
        }
        .table {
          width: 100%;
          margin-top: 30px;
          border-collapse: collapse;
        }
        .table th, .table td {
          padding: 12px 15px;
          border: 1px solid #ddd;
          text-align: left;
        }
        .table th {
          background-color: #007bff;
          color: white;
        }
        .table tr:nth-child(even) {
          background-color: #f2f2f2;
        }
        .action-btns button {
          margin-right: 5px;
          padding: 5px 10px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        .edit-btn {
          background-color: #007bff;
          color: white;
        }
        .delete-btn {
          background-color: #dc3545;
          color: white;
        }
      `}</style>

      <div className="container">
        <button className="logout-btn" onClick={handleLogout}>Logout</button> {/* Logout Button */}

        <form className="form" onSubmit={handleSubmit}>
          <h2>{editing ? 'Edit Event' : 'Create Event'}</h2>

          {error && <p style={{ color: 'red' }}>{error}</p>}
          {success && <p style={{ color: 'green' }}>Event {editing ? 'updated' : 'created'} successfully!</p>}

          <div>
            <label>Event Name:</label>
            <input
              type="text"
              name="event_name"
              value={formData.event_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Event Date:</label>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Ticket Name:</label>
            <input
              type="text"
              name="ticket_name"
              value={formData.ticket_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Venue:</label>
            <input
              type="text"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Ticket Price:</label>
            <input
              type="number"
              name="ticket_price"
              value={formData.ticket_price}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : editing ? 'Update Event' : 'Create Event'}
          </button>
        </form>

        <h3>Event List</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Event Date</th>
              <th>Ticket Name</th>
              <th>Venue</th>
              <th>Ticket Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td>{event.event_name}</td>
                <td>{event.eventDate}</td>
                <td>{event.ticket_name}</td>
                <td>{event.venue}</td>
                <td>{event.ticket_price}</td>
                <td className="action-btns">
                  <button className="edit-btn" onClick={() => handleEdit(event)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(event.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
