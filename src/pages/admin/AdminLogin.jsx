import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isAdmin } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [isAdmin, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Incorrect password');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 pt-32 pb-24">
      <div className="bg-white rounded-lg shadow-xl p-10 max-w-md w-full">
        <h2 className="text-3xl font-light mb-6 text-black text-center font-cinzel">
          Admin Login
        </h2>
        <p className="text-gray-600 mb-8 text-center font-jost">
          Enter your password to access the dashboard
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-center font-jost">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 mb-6 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
          />
          <button
            type="submit"
            className="w-full py-3 bg-gold text-white hover:bg-gold-dark transition-all duration-300 rounded-md text-sm tracking-widest font-medium uppercase font-jost"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center italic font-jost">
          Demo password: dance2024
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
