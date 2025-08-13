import { useEffect } from "react";

export default function SEOHead() {
  useEffect(() => {
    // Set document title
    document.title = "CreativeAI Pro - All-in-One AI Content Creation App | AI Script Writer & Image Generator";
    
    // Set meta tags
    const setMetaTag = (name: string, content: string, property?: string) => {
      const selector = property ? `meta[property="${property}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', property);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // SEO Meta Tags
    setMetaTag('description', 'CreativeAI Pro - The ultimate AI content creation app for creators. AI script writer, image generator, YouTube SEO tool, social media automation, and more. Try free today!');
    setMetaTag('keywords', 'AI content creation app, AI script writer, AI image generator, YouTube SEO tool, AI captions generator, social media automation, best AI app for creators, AI meme generator, content calendar');
    setMetaTag('author', 'CreativeAI Pro');
    setMetaTag('robots', 'index, follow');
    
    // Open Graph Meta Tags
    setMetaTag('', 'CreativeAI Pro - All-in-One AI Content Creation App', 'og:title');
    setMetaTag('', 'Transform your content creation with AI-powered tools. Script writing, image generation, social media automation, and more in one powerful platform.', 'og:description');
    setMetaTag('', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630', 'og:image');
    setMetaTag('', window.location.href, 'og:url');
    setMetaTag('', 'website', 'og:type');
    setMetaTag('', 'CreativeAI Pro', 'og:site_name');
    
    // Twitter Card Meta Tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', 'CreativeAI Pro - All-in-One AI Content Creation App');
    setMetaTag('twitter:description', 'Transform your content creation with AI-powered tools. Script writing, image generation, social media automation, and more.');
    setMetaTag('twitter:image', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630');

    // JSON-LD Schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "CreativeAI Pro",
      "description": "All-in-One AI Content Creation App with script writing, image generation, social media automation, and YouTube SEO tools",
      "url": window.location.href,
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "priceValidUntil": "2024-12-31"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "2847"
      },
      "author": {
        "@type": "Organization",
        "name": "CreativeAI Pro"
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}
