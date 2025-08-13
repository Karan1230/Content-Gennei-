import { useEffect } from "react";
import SEOHead from "@/components/seo-head";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Add scroll effect to navigation
    const handleScroll = () => {
      const nav = document.querySelector('nav');
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add('bg-slate-900/90');
        } else {
          nav.classList.remove('bg-slate-900/90');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <SEOHead />
      <div className="font-inter bg-slate-900 text-white overflow-x-hidden">
        <Navigation />
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
        <div className="py-20 bg-gradient-to-br from-primary-500/10 to-secondary-500/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Transform Your <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Content Creation?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of creators who are already using CreativeAI Pro to create amazing content faster than ever before.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                data-testid="button-start-trial"
                className="w-full sm:w-auto bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all transform hover:scale-105 shadow-lg"
              >
                <i className="fas fa-rocket mr-2"></i>
                Start Your Free Trial
              </button>
              <button 
                data-testid="button-schedule-demo"
                className="w-full sm:w-auto border border-gray-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all"
              >
                <i className="fas fa-calendar mr-2"></i>
                Schedule Demo
              </button>
            </div>
            
            <p className="text-gray-400 mt-6">
              <i className="fas fa-shield-alt mr-2 text-green-500"></i>
              No credit card required • 14-day money-back guarantee
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
