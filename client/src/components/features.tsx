import { motion } from "framer-motion";
import { 
  PenTool, 
  Hash, 
  Youtube, 
  Image, 
  Lightbulb, 
  Mic,
  Video,
  Calendar,
  Smile,
  Edit
} from "lucide-react";

const features = [
  {
    icon: PenTool,
    title: "AI Script Writing",
    description: "Generate engaging scripts for YouTube, Instagram, podcasts, and storytelling with advanced AI algorithms.",
    benefits: [
      "YouTube video scripts",
      "Instagram Reels content",
      "Podcast episode outlines"
    ]
  },
  {
    icon: Hash,
    title: "Social Media Captions & Hashtags",
    description: "Create viral captions and trending hashtags that boost engagement across all social platforms.",
    benefits: [
      "Platform-specific captions",
      "Trending hashtag research",
      "Engagement optimization"
    ]
  },
  {
    icon: Youtube,
    title: "YouTube SEO Tool",
    description: "Optimize your YouTube content with AI-generated descriptions, tags, and SEO strategies.",
    benefits: [
      "SEO-optimized descriptions",
      "Keyword-rich tags",
      "Competitor analysis"
    ]
  },
  {
    icon: Image,
    title: "AI Image & Thumbnail Generator",
    description: "Create stunning visuals and eye-catching thumbnails that drive clicks and engagement.",
    benefits: [
      "Custom image generation",
      "YouTube thumbnails",
      "Social media graphics"
    ]
  },
  {
    icon: Lightbulb,
    title: "Content Ideas & Trending Topics",
    description: "Never run out of content ideas with AI-powered trend analysis and topic suggestions.",
    benefits: [
      "Trending topic discovery",
      "Content brainstorming",
      "Niche-specific ideas"
    ]
  },
  {
    icon: Mic,
    title: "Voice-to-Text & AI Voiceover",
    description: "Convert speech to text and generate professional voiceovers with natural-sounding AI voices.",
    benefits: [
      "Accurate transcription",
      "Multiple voice options",
      "Multiple languages"
    ]
  }
];

const additionalFeatures = [
  { icon: Video, title: "Auto Video Generator", description: "Create videos automatically from your scripts and images" },
  { icon: Calendar, title: "Content Calendar & Scheduler", description: "Plan and schedule your content across all platforms" },
  { icon: Smile, title: "AI Meme Generator", description: "Generate viral memes and funny content instantly" },
  { icon: Edit, title: "Blog & Ad Copy Writer", description: "Write compelling blog posts and ad copy that converts" }
];

export default function Features() {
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
    <>
      <section id="features" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need to <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Create & Scale</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powerful AI tools designed to streamline your content creation workflow and boost your productivity
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-gradient-to-br from-slate-800/50 to-slate-700/30 p-8 rounded-2xl backdrop-blur-sm border border-slate-700/50 hover:border-primary-500/50 transition-all duration-300 transform hover:-translate-y-2"
                data-testid={`feature-card-${index}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-gray-300 mb-4">{feature.description}</p>
                  <ul className="text-sm text-gray-400 space-y-1">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center p-6"
                data-testid={`additional-feature-${index}`}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
