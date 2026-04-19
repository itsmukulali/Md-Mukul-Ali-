import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    slug: "how-to-scale-google-ads",
    title: "How to Scale Your Google Ads Campaigns Without Losing ROI",
    excerpt: "Scaling is more than just increasing your budget. Learn the strategic approach to growing your reach while maintaining profitability.",
    author: "Mukul Ali",
    date: "April 12, 2024",
    category: "Google Ads",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "ga4-conversion-tracking-guide",
    title: "The Ultimate Guide to GA4 Conversion Tracking in 2024",
    excerpt: "Everything you need to know about setting up accurate conversion tracking in the new Google Analytics 4 environment.",
    author: "Mukul Ali",
    date: "March 28, 2024",
    category: "Analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    slug: "server-side-tracking-benefits",
    title: "Why Server-Side Tracking is No Longer Optional",
    excerpt: "With the death of third-party cookies, server-side tracking is the only way to ensure your data remains accurate and actionable.",
    author: "Mukul Ali",
    date: "March 15, 2024",
    category: "Tracking",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
  }
];

const BlogListingPage = () => {
  React.useEffect(() => {
    document.title = "Latest Insights | Mukul Ali Blog";
  }, []);

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
          >
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-400">Insights</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Deep dives into Google Ads, Analytics, and conversion tracking to help you grow your business.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col bg-white/[0.03] border border-white/10 rounded-[32px] overflow-hidden hover:border-brand-primary/30 transition-all duration-500"
            >
              <Link to={`/blog/${post.slug}`} className="block aspect-video overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </Link>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 mb-4 text-xs font-black uppercase tracking-widest text-brand-primary">
                  <span>{post.category}</span>
                </div>
                
                <Link to={`/blog/${post.slug}`}>
                  <h2 className="text-2xl font-bold mb-4 group-hover:text-brand-primary transition-colors leading-tight">
                    {post.title}
                  </h2>
                </Link>
                
                <p className="text-gray-400 mb-8 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-white group/link"
                  >
                    Read More
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogListingPage;
