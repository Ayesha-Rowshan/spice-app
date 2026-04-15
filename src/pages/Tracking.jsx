import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, Truck, Home as HomeIcon } from 'lucide-react';

const Tracking = () => {
  const steps = [
    { id: 1, title: 'Order Placed', time: 'Today, 10:30 AM', icon: <Package />, completed: true },
    { id: 2, title: 'Processing', time: 'Today, 11:45 AM', icon: <CheckCircle2 />, completed: true },
    { id: 3, title: 'Shipped', time: 'In Transit', icon: <Truck />, completed: false },
    { id: 4, title: 'Delivered', time: 'Estimated: Tomorrow', icon: <HomeIcon />, completed: false },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="glass p-10 rounded-3xl border border-white/10 mb-12">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-3xl font-bold mb-2">Track Your <span className="text-gradient">Order</span></h1>
              <p className="text-gray-400">Order ID: #SL-88429-PX</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-4 py-1 rounded-full bg-spice-saffron/20 text-spice-saffron text-sm font-bold border border-spice-saffron/30">
                In Transit
              </span>
            </div>
          </div>

          <div className="space-y-12 relative">
            {/* Connection Line */}
            <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-white/10 -z-10" />

            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="flex items-start gap-8"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${
                  step.completed ? 'bg-spice-saffron text-spice-dark shadow-[0_0_15px_rgba(244,196,48,0.5)]' : 'bg-white/5 text-gray-600'
                }`}>
                  {step.icon}
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${step.completed ? 'text-white' : 'text-gray-500'}`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">{step.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/10">
          <h3 className="text-xl font-bold mb-6">Delivery Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-500 mb-2 uppercase tracking-wider">Shipping Address</p>
              <p className="text-gray-300">
                John Doe<br />
                123 Spice Garden Street<br />
                Flavour Town, FT 56789
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2 uppercase tracking-wider">Courier Partner</p>
              <p className="text-gray-300 font-bold">LuxeExpress Logistics</p>
              <button className="text-spice-saffron text-sm hover:underline mt-2">View Shipment details</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
