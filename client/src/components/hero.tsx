import { motion } from "framer-motion";
import { Rocket, Play, Star, Users, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent"></div>
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full blur-xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-secondary-500/20 to-primary-500/20 rounded-full blur-xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: -3 }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Create <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">AI-Powered Content</span> That Converts
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transform your content creation with our all-in-one AI platform. From script writing to image generation, social media automation to YouTube SEO - we've got you covered.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button 
              data-testid="button-get-started-hero"
              className="w-full sm:w-auto bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all transform hover:scale-105 shadow-lg"
            >
              <Rocket className="w-5 h-5 mr-2 inline" />
              Get Started Free
            </button>
            <button 
              data-testid="button-watch-demo"
              className="w-full sm:w-auto border border-gray-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              <Play className="w-5 h-5 mr-2 inline" />
              Watch Demo
            </button>
          </motion.div>
          
          {/* Trust Indicators */}
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-8 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center" data-testid="trust-rating">
              <div className="flex text-yellow-400 mr-2">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span>4.8/5 from 2,847 reviews</span>
            </div>
            <div className="flex items-center" data-testid="trust-users">
              <Users className="w-5 h-5 mr-2 text-primary-500" />
              <span>50,000+ active creators</span>
            </div>
            <div className="flex items-center" data-testid="trust-security">
              <Shield className="w-5 h-5 mr-2 text-green-500" />
              <span>SOC 2 Compliant</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
