import React, { useState } from 'react';
import { supabase } from '../supabase/supabaseClient';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // Function to generate a random token
  const generateRandomToken = (length = 32) => {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    // Query the Supabase admin table to check if the provided credentials match
    const { data, error } = await supabase
    .from('admin') 
    .select('username, password')
    .eq('username', username)
    .eq('password', password);
    
    setLoading(false);
    
    if (error) {
      setError('Error logging in');
      console.error("Login error:", error);
    } else if (data.length > 0) {
      setSuccess(true);
      setError(null);
      console.log('Login successful!');
      const token = generateRandomToken();  
      
     
      localStorage.setItem('authToken', token);  

      navigate("/admin/dashboard");
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    
    <div className="admin-login">
      <style>{`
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
      `}</style>

      <h2>Admin Login</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {success && <p style={{ color: 'green' }}>Login successful! Redirecting...</p>}

      <form className="form" onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
