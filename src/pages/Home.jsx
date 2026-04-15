import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import FloatingSpices from '../components/FloatingSpices';

const Home = () => {
  return (
    <div className="relative overflow-hidden">
      <FloatingSpices />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative pt-20">
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-spice-saffron/10 text-spice-saffron text-sm font-bold border border-spice-saffron/20 mb-6 uppercase tracking-widest">
              The Art of Flavor
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
              PURE. <span className="text-gradient">EXOTIC.</span><br />
              PREMIUM.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Elevate your culinary journey with the world's most rare and potent spices,
              sourced ethically and delivered in premium sustainable packaging.
            </p>
            <div className="flex flex-col sm:row justify-center items-center gap-6">
              <Link
                to="/dashboard"
                className="px-10 py-5 bg-spice-red rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(139,0,0,0.6)] transition-all flex items-center gap-3 group"
              >
                Shop Collection <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="px-10 py-5 glass rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Explore Flavors
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Star className="text-spice-saffron" size={40} />, title: "Award Winning", desc: "Recognized globally for purity and intense aroma." },
              { icon: <ShieldCheck className="text-spice-saffron" size={40} />, title: "Lab Tested", desc: "Every batch is tested for zero additives or fillers." },
              { icon: <Zap className="text-spice-saffron" size={40} />, title: "Fast Shipping", desc: "Vacuum sealed and shipped within 24 hours of harvest." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl glass border border-white/5 hover:border-spice-saffron/30 transition-colors"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
