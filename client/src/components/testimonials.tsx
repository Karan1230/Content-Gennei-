import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "YouTube Creator, 500K subscribers",
    image: "https://pixabay.com/get/g3588b2315422e19842ad08319c891e44df2d1820cb87fa5f61bd73379bd34c9202b4d52860442d2e12fd312678fe12a2b84bdbbd7863aa095d988b60760554c3_1280.jpg",
    content: "CreativeAI Pro completely transformed my content creation workflow. I'm now producing 3x more content in half the time, and my engagement rates have skyrocketed!"
  },
  {
    name: "Marcus Rodriguez",
    role: "Digital Marketing Agency Owner",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    content: "The AI script writing feature is incredible. It understands my brand voice perfectly and creates scripts that sound exactly like me. This tool is a game-changer!"
  },
  {
    name: "Emily Johnson",
    role: "Social Media Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    content: "I've tried many AI tools, but CreativeAI Pro is in a league of its own. The quality of content it generates is consistently outstanding, and it saves me hours every day."
  },
  {
    name: "David Kim",
    role: "Podcast Host, Tech Talk Weekly",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    content: "As a podcast host, the voice-to-text feature has been invaluable. The accuracy is amazing, and the AI voiceover sounds so natural that my audience can't tell the difference!"
  },
  {
    name: "Jessica Martinez",
    role: "Video Creator & Influencer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    content: "The thumbnail generator alone is worth the subscription. My click-through rates improved by 40% after switching to AI-generated thumbnails. Absolutely brilliant!"
  },
  {
    name: "Alex Thompson",
    role: "Creative Agency Owner",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
    content: "Managing content for multiple clients used to be overwhelming. CreativeAI Pro's scheduling and automation features have made my agency incredibly efficient and profitable."
  }
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Loved by <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Creators Worldwide</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See what our community of content creators has to say about CreativeAI Pro
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 p-8 rounded-2xl backdrop-blur-sm border border-slate-700/50"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-6">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} - ${testimonial.role}`}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <div className="font-semibold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-400" data-testid={`testimonial-role-${index}`}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
