import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, CreditCard, Landmark, Wallet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Mock checkout
    alert('Order placed successfully!');
    clearCart();
    navigate('/tracking');
  };

  const paymentOptions = [
    { id: 'card', name: 'Credit / Debit Card', icon: <CreditCard size={20} /> },
    { id: 'bank', name: 'Net Banking', icon: <Landmark size={20} /> },
    { id: 'upi', name: 'UPI / Wallet', icon: <Wallet size={20} /> },
  ];

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={48} className="text-gray-600" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added any premium spices yet.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-spice-saffron text-spice-dark font-bold rounded-xl hover:bg-white transition-colors"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-12">Your <span className="text-gradient">Selection</span></h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass p-6 rounded-2xl flex items-center gap-6 border border-white/5"
                >
                  <div className="w-20 h-20 bg-spice-saffron/20 rounded-xl flex items-center justify-center text-3xl">
                    🏺
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <p className="text-gray-400 text-sm">{item.category}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <span className="text-spice-saffron font-bold">${item.price}</span>
                      <span className="text-gray-500">x {item.quantity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-gray-500 hover:text-spice-red hover:bg-spice-red/10 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-8 rounded-3xl border border-white/10 sticky top-32">
              <h2 className="text-2xl font-bold mb-8">Order Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-500">FREE</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-spice-saffron">${total}</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Mode of Payment</h3>
                <div className="space-y-3">
                  {paymentOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                        paymentMethod === opt.id
                        ? 'bg-spice-saffron/10 border-spice-saffron text-spice-saffron'
                        : 'border-white/5 text-gray-400 hover:border-white/20'
                      }`}
                    >
                      {opt.icon}
                      <span className="font-medium">{opt.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-gradient-to-r from-spice-red to-spice-brown rounded-xl font-bold text-lg hover:brightness-110 transition-all active:scale-95"
              >
                Complete Purchase
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
