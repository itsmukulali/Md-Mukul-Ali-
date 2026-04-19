import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Instagram, Facebook, Linkedin, Send, MapPin, Clock, CheckCircle2, MessageCircle, ChevronDown } from "lucide-react";

interface ContactProps {
  DATA: any;
  setShowThankYou: (show: boolean) => void;
}

export const Contact = ({ DATA, setShowThankYou }: ContactProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    website: "",
    subject: "",
    message: "",
    services: [] as string[],
    otherService: "",
    honeypot: "" // Basic spam protection
  });

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const sanitizeInput = (str: string) => {
    return str.replace(/[<>]/g, "").trim();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic spam protection: if honeypot is filled, it's likely a bot
    if (formData.honeypot) {
      console.warn("Spam detected");
      return;
    }

    setIsSubmitting(true);

    // Sanitize data
    const sanitizedData = {
      ...formData,
      firstName: sanitizeInput(formData.firstName),
      lastName: sanitizeInput(formData.lastName),
      message: sanitizeInput(formData.message),
      subject: sanitizeInput(formData.subject)
    };

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Form submitted:", sanitizedData);
      setShowThankYou(true);
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        website: "",
        subject: "",
        message: "",
        services: [],
        otherService: "",
        honeypot: ""
      });
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 relative overflow-hidden bg-[#0a0a0c] border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-primary/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full w-fit">
                <Send size={12} className="text-brand-accent" />
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent">Free Audit</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-none">
                GET YOUR <span className="gradient-text">FREE AUDIT</span>
              </h2>
              <p className="text-base text-text-muted leading-relaxed font-medium max-w-md">
                Ready to take your business to the next level? Fill out the form and we'll get back to you within 24 hours.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group">
                <div className="w-9 h-9 rounded-lg bg-brand-primary/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Mail className="text-brand-primary" size={18} />
                </div>
                <div className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">Email Us</div>
                <a href={`mailto:${DATA.contact.email}`} className="text-sm font-bold break-all hover:text-brand-accent transition-colors">{DATA.contact.email}</a>
              </div>

              <a 
                href="https://wa.me/8801727380542?text=Hi%20Mukul,%20I'm%20interested%20in%20your%20services!" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group block"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <MessageCircle className="text-emerald-400" size={18} />
                </div>
                <div className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">WhatsApp</div>
                <div className="text-sm font-bold group-hover:text-emerald-400 transition-colors">+880 1727 380542</div>
              </a>

              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group">
                <div className="w-9 h-9 rounded-lg bg-brand-accent/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <MapPin className="text-brand-accent" size={18} />
                </div>
                <div className="text-[9px] font-black uppercase tracking-widest text-text-muted mb-1">Location</div>
                <div className="text-sm font-bold">Rajshahi, Bangladesh</div>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-6 border-t border-white/10">
              <span className="text-xs font-black uppercase tracking-widest text-text-muted">Follow Us</span>
              <div className="flex items-center gap-4">
                {[
                  { icon: <Linkedin size={20} />, link: DATA.social.linkedin, label: "LinkedIn" },
                  { icon: <Facebook size={20} />, link: DATA.social.facebook, label: "Facebook" },
                  { icon: <Instagram size={20} />, link: DATA.social.instagram, label: "Instagram" }
                ].map((social, i) => (
                  <a 
                    key={i}
                    href={social.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-bg-main transition-all hover:scale-110"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 bg-white/5 border border-white/10 rounded-[32px] backdrop-blur-xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Honeypot field - hidden from users */}
              <div className="hidden">
                <input 
                  type="text" 
                  name="honeypot" 
                  value={formData.honeypot} 
                  onChange={(e) => setFormData({...formData, honeypot: e.target.value})} 
                  tabIndex={-1} 
                  autoComplete="off" 
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="firstName" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">First Name</label>
                  <input 
                    id="firstName"
                    type="text" 
                    required
                    placeholder="John"
                    className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="lastName" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Last Name</label>
                  <input 
                    id="lastName"
                    type="text" 
                    required
                    placeholder="Doe"
                    className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Phone</label>
                  <input 
                    id="phone"
                    type="tel" 
                    required
                    placeholder="+880 1234 567890"
                    className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Email Address</label>
                  <input 
                    id="email"
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 relative">
                <label className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Select Services</label>
                <button
                  type="button"
                  onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                  className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-sm text-left flex items-center justify-between group"
                >
                  <span className={formData.services.length > 0 ? "text-bg-main" : "text-gray-400"}>
                    {formData.services.length > 0 
                      ? formData.services.join(", ") 
                      : "Choose services..."}
                  </span>
                  <ChevronDown size={14} className={`text-bg-main/50 transition-transform duration-300 ${isServiceDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isServiceDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsServiceDropdownOpen(false)} 
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 p-2 bg-[#1a1a1e] border border-white/10 rounded-xl shadow-2xl z-20 max-h-60 overflow-y-auto custom-scrollbar"
                      >
                        {[
                          "Google Ads",
                          "Facebook Ads",
                          "Conversion Tracking",
                          "Server Side Tracking",
                          "GA4 & GTM Setup"
                        ].map((service) => (
                          <button
                            key={service}
                            type="button"
                            onClick={() => handleServiceChange(service)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left font-bold text-xs mb-1 last:mb-0 ${
                              formData.services.includes(service)
                                ? "bg-brand-accent/10 text-brand-accent"
                                : "hover:bg-white/5 text-text-muted hover:text-white"
                            }`}
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                              formData.services.includes(service)
                                ? "bg-brand-accent border-brand-accent"
                                : "border-white/20"
                            }`}>
                              {formData.services.includes(service) && <CheckCircle2 size={10} className="text-white" />}
                            </div>
                            {service}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
                
                <div className="flex flex-col gap-1.5 mt-1">
                  <label htmlFor="otherService" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Others service</label>
                  <input 
                    id="otherService"
                    type="text" 
                    placeholder="Please specify other service..."
                    className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                    value={formData.otherService}
                    onChange={(e) => setFormData({...formData, otherService: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="website" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Website URL</label>
                <input 
                  id="website"
                  type="url" 
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Subject</label>
                <input 
                  id="subject"
                  type="text" 
                  required
                  placeholder="How can we help?"
                  className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 text-sm"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[9px] font-black uppercase tracking-widest text-text-muted ml-2">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={2}
                  placeholder="Tell us about your project goals..."
                  className="w-full px-4 py-2.5 bg-white border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all font-bold text-bg-main placeholder:text-gray-400 resize-none text-sm"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-white text-bg-main rounded-lg font-black text-[11px] uppercase tracking-widest hover:bg-brand-accent hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit"} <Send size={14} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
