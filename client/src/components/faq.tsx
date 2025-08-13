import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the AI content generation work?",
    answer: "Our AI uses advanced natural language processing and machine learning algorithms trained on millions of high-quality content pieces. Simply provide a topic or brief description, and our AI will generate relevant, engaging content tailored to your specific platform and audience."
  },
  {
    question: "Can I customize the AI's writing style to match my brand?",
    answer: "Absolutely! CreativeAI Pro learns from your existing content and preferences to match your unique brand voice and tone. You can also set specific style guidelines, preferred vocabulary, and content parameters to ensure consistency across all generated content."
  },
  {
    question: "What platforms does CreativeAI Pro support?",
    answer: "We support all major social media platforms including YouTube, Instagram, TikTok, Twitter, LinkedIn, Facebook, and more. Our platform-specific optimization ensures your content is formatted and optimized for each platform's unique requirements and audience expectations."
  },
  {
    question: "Is there a limit to how much content I can generate?",
    answer: "The Free plan includes 5 AI generations per day. Pro plan users get unlimited generations, while Enterprise customers have no restrictions and access to priority processing for faster content creation at scale."
  },
  {
    question: "How accurate is the YouTube SEO optimization?",
    answer: "Our YouTube SEO tool analyzes current trending topics, competitor performance, and YouTube's algorithm preferences to generate optimized titles, descriptions, and tags. Users typically see a 25-40% improvement in video discoverability and engagement within the first month."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes! You can cancel your subscription at any time. Your access will continue until the end of your current billing period, and you can reactivate whenever you'd like. We also offer a 14-day money-back guarantee for all paid plans."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about CreativeAI Pro
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index}
                value={`item-${index}`}
                className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 rounded-2xl backdrop-blur-sm border border-slate-700/50 px-6"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger 
                  className="text-left text-lg font-semibold text-white hover:text-primary-500 transition-colors py-6"
                  data-testid={`faq-trigger-${index}`}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent 
                  className="text-gray-300 pb-6"
                  data-testid={`faq-content-${index}`}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
