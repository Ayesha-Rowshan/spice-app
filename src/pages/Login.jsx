import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import FloatingSpices from '../components/FloatingSpices';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login
    login({ name: 'Spice Connoisseur', email });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 relative">
      <FloatingSpices />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="glass p-10 rounded-3xl border border-white/10 spice-shadow">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gradient mb-2">Welcome Back</h1>
            <p className="text-gray-400">Enter your credentials to explore the world of spices.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-spice-saffron transition-colors"
                placeholder="chef@spiceluxe.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <input
                type="password"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-spice-saffron transition-colors"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-spice-red to-spice-brown rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(139,0,0,0.5)] transition-all active:scale-95"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">
            Don't have an account? <button className="text-spice-saffron hover:underline">Register Now</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
