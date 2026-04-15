import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-gradient">
              SPICE LUXE
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className="hover:text-spice-saffron transition-colors">Home</Link>
              <Link to="/dashboard" className="hover:text-spice-saffron transition-colors">Shop</Link>
              <Link to="/tracking" className="hover:text-spice-saffron transition-colors">Track Order</Link>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/cart" className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-spice-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-spice-saffron">{user.name}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-lg bg-spice-red/20 hover:bg-spice-red/40 border border-spice-red/50 transition-all text-xs"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-spice-saffron/20 hover:bg-spice-saffron/40 border border-spice-saffron/50 transition-all"
              >
                <User size={20} />
                <span className="text-sm font-medium">Login</span>
              </Link>
            )}
            <button className="md:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
