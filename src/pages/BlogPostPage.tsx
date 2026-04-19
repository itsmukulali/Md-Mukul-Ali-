import React from "react";
import { motion } from "motion/react";
import { useParams, Link } from "react-router-dom";
import { 
  Calendar, 
  User, 
  ArrowRight, 
  ChevronRight, 
  Share2, 
  Bookmark, 
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  CheckCircle2,
  TrendingUp,
  Zap,
  Target
} from "lucide-react";

// Mock data for blog posts
const BLOG_POSTS = {
  "how-to-scale-google-ads": {
    title: "How to Scale Your Google Ads Campaigns Without Losing ROI",
    subtitle: "Scaling is more than just increasing your budget. Learn the strategic approach to growing your reach while maintaining profitability.",
    author: "Mukul Ali",
    date: "April 12, 2024",
    category: "Google Ads",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    content: (
      <>
        <p className="text-xl text-gray-300 leading-relaxed mb-8 font-medium">
          Scaling a Google Ads campaign is one of the most challenging tasks for any digital marketer. It's not as simple as doubling your budget and expecting double the results. In fact, without a proper strategy, scaling often leads to a significant drop in ROAS (Return on Ad Spend).
        </p>

        <h2 className="text-3xl font-black tracking-tighter mb-6 mt-12 text-white">1. The Foundation: Clean Data</h2>
        <p className="mb-6">
          Before you even think about increasing your budget, you must ensure your tracking is 100% accurate. If you're scaling based on flawed data, you're just scaling your mistakes. This is where GA4 and GTM come into play.
        </p>
        <p className="mb-8">
          Ensure that your conversion actions are correctly defined and that you're tracking the right metrics. Are you tracking leads, or are you tracking qualified leads? The difference is crucial when scaling.
        </p>

        <h2 className="text-3xl font-black tracking-tighter mb-6 mt-12 text-white">2. Incremental Budget Increases</h2>
        <p className="mb-6">
          One of the biggest mistakes marketers make is increasing the budget too quickly. Google's algorithm needs time to adjust to new spending levels. A good rule of thumb is to increase your budget by no more than 20% every 2-3 days.
        </p>
        <p className="mb-8">
          This allow the smart bidding algorithms to stay within the "learning phase" without being completely reset, which can happen if you make drastic changes.
        </p>

        <div className="my-12 p-10 rounded-[40px] bg-gradient-to-br from-brand-primary/20 to-purple-500/20 border border-white/10 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-2xl font-black tracking-tighter mb-4 text-white">Need help with Google Ads?</h3>
            <p className="text-gray-300 mb-8 max-w-xl">
              I help businesses scale their Google Ads campaigns with data-driven strategies and accurate tracking.
            </p>
            <Link 
              to="/free-audit"
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-primary rounded-full text-white font-black uppercase tracking-widest hover:bg-brand-accent transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              Book a Free Audit
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-3xl group-hover:bg-brand-primary/40 transition-colors" />
        </div>

        <h2 className="text-3xl font-black tracking-tighter mb-6 mt-12 text-white">3. Expanding Your Reach</h2>
        <p className="mb-6">
          Once you've maximized your current keywords, it's time to look for new opportunities. This could mean:
        </p>
        <ul className="list-none space-y-4 mb-8">
          {[
            "Testing Broad Match with Smart Bidding",
            "Expanding into Performance Max campaigns",
            "Targeting new geographic locations",
            "Creating dedicated landing pages for specific sub-niches"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={20} className="text-brand-primary mt-1 shrink-0" />
              <span className="text-gray-300 font-medium">{item}</span>
            </li>
          ))}
        </ul>

        <h3 className="text-2xl font-black tracking-tighter mb-4 mt-10 text-white">Conclusion</h3>
        <p className="mb-8">
          Scaling is a marathon, not a sprint. By focusing on clean data, incremental changes, and strategic expansion, you can grow your Google Ads presence while maintaining the profitability your business needs to thrive.
        </p>
      </>
    )
  }
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = BLOG_POSTS[slug as keyof typeof BLOG_POSTS];

  React.useEffect(() => {
    if (post) {
      document.title = `${post.title} | Mukul Ali Blog`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", post.subtitle);
      } else {
        const meta = document.createElement('meta');
        meta.name = "description";
        meta.content = post.subtitle;
        document.head.appendChild(meta);
      }
    }
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-brand-primary font-bold hover:underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
          <ChevronRight size={12} />
          <span className="text-brand-primary">{post.category}</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-16">
          {/* Main Content */}
          <article className="max-w-4xl">
            {/* Header */}
            <header className="mb-12">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8"
              >
                {post.title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed"
              >
                {post.subtitle}
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap items-center gap-8 py-8 border-y border-white/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                    <img 
                      src="https://i.postimg.cc/wBQWJKqZ/Md-Mukul-netro.png" 
                      alt={post.author} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-black uppercase tracking-widest text-white">{post.author}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">Ads Specialist</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-400 uppercase tracking-widest font-bold">
                  <Calendar size={16} className="text-brand-primary" />
                  {post.date}
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <button className="p-2 hover:text-brand-primary transition-colors" aria-label="Share">
                    <Share2 size={20} />
                  </button>
                  <button className="p-2 hover:text-brand-primary transition-colors" aria-label="Save">
                    <Bookmark size={20} />
                  </button>
                </div>
              </motion.div>
            </header>

            {/* Featured Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="aspect-[21/9] rounded-[40px] overflow-hidden mb-16 border border-white/10"
            >
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Article Content */}
            <div className="prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tighter prose-p:text-gray-300 prose-p:leading-relaxed prose-li:text-gray-300 prose-strong:text-white prose-a:text-brand-primary hover:prose-a:text-brand-accent transition-colors">
              {post.content}
            </div>

            {/* End Section CTA */}
            <div className="mt-24 p-12 md:p-20 rounded-[60px] bg-white/[0.03] border border-white/10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8">
                  Let’s grow your business with better ads
                </h2>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                  Ready to stop wasting budget and start seeing real conversions? Let's discuss your strategy today.
                </p>
                <a 
                  href="https://wa.me/8801727380542"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-12 py-6 bg-white text-bg-main rounded-full font-black uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  Contact Me
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* CTA Sidebar */}
            <div className="p-8 rounded-3xl bg-brand-primary/10 border border-brand-primary/20 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-black tracking-tighter mb-4 text-white">Ready for a Change?</h3>
                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  Get a free audit of your current tracking and ad setup.
                </p>
                <Link 
                  to="/free-audit"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-brand-primary rounded-2xl text-white font-black uppercase tracking-widest text-xs hover:bg-brand-accent transition-all"
                >
                  Book a Free Audit
                </Link>
              </div>
            </div>

            {/* Recent Posts */}
            <div>
              <h3 className="text-xl font-black tracking-tighter mb-6 uppercase tracking-widest text-brand-primary">Recent Posts</h3>
              <div className="space-y-6">
                {[
                  { title: "The Ultimate Guide to GA4 Conversion Tracking", slug: "ga4-conversion-tracking-guide", date: "Mar 28, 2024" },
                  { title: "Why Server-Side Tracking is No Longer Optional", slug: "server-side-tracking-benefits", date: "Mar 15, 2024" }
                ].map((p) => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="group block">
                    <h4 className="font-bold text-gray-200 group-hover:text-brand-primary transition-colors mb-2 leading-tight">
                      {p.title}
                    </h4>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">{p.date}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xl font-black tracking-tighter mb-6 uppercase tracking-widest text-brand-primary">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {["Google Ads", "Analytics", "Tracking", "Strategy", "CRO"].map((cat) => (
                  <button 
                    key={cat}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 hover:border-brand-primary/30 transition-all text-gray-400 hover:text-white"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Share */}
            <div>
              <h3 className="text-xl font-black tracking-tighter mb-6 uppercase tracking-widest text-brand-primary">Follow Me</h3>
              <div className="flex items-center gap-4">
                {[
                  { icon: <Facebook size={20} />, link: "#" },
                  { icon: <Twitter size={20} />, link: "#" },
                  { icon: <Linkedin size={20} />, link: "#" }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href={social.link}
                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary/30 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;
