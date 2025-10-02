import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('pending');
  const hasVerified = useRef(false); // ✅ prevent double call

  useEffect(() => {
    if (hasVerified.current) return;
    hasVerified.current = true;

    console.log('🔁 Verifying email with token:', token);

    const verifyEmail = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/verify-email/${token}`);
        console.log('✅ Verification success:', res.data);
        setStatus('success');
      } catch (err) {
        console.error('❌ Verification error:', err.response?.data || err.message);
        setStatus('error');
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-orange-600 to-orange-300">
      <div className="bg-white p-6 rounded shadow-md text-center w-80">
        {status === 'pending' && <p className="text-gray-700">Verifying your email...</p>}

        {status === 'success' && (
          <>
            <h2 className="text-green-600 text-xl font-semibold mb-2">Email Verified!</h2>
            <p className="mb-4">You can now log in to your account.</p>
            <Link to="/login" className="text-blue-600 underline">Go to Login</Link>
          </>
        )}

        {status === 'error' && (
          <>
            <h2 className="text-red-600 text-xl font-semibold mb-2">Verification Failed</h2>
            <p className="mb-4">The verification link is invalid or expired.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
