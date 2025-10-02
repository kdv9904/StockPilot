// src/pages/Logout.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        // 1. Call backend logout API
        await axios.post('http://localhost:5000/api/users/logout', {}, { withCredentials: true });

        // 2. Clear localStorage
        localStorage.clear();

        // 3. (Optional) Clear context or Redux if you're using it
        // e.g. dispatch(setUser(null))

        // 4. Redirect to login page
        navigate('/login');
      } catch (error) {
        console.error('Logout failed:', error);
        navigate('/login'); // still navigate on failure
      }
    };

    performLogout();
  }, [navigate]);

  return <p>Logging you out...</p>;
};

export default Logout;
