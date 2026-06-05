import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { personalInfo, socialLinks } from '../data/portfolio';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
};

const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailJsConfigured = EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_KEY;

export default function Contact({ isDark }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (isEmailJsConfigured) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE,
          EMAILJS_TEMPLATE,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: personalInfo.name,
          },
          EMAILJS_KEY
        );
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
        return;
      } catch {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
        return;
      }
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 section-heading" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className={`mt-6 text-base max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
                Let's work together
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Let's create something amazing together!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                  <FiMail className="text-cyan-400" size={20} />
                </div>
                <div>
                  <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Email</p>
                  <a href={`mailto:${personalInfo.email}`} className={`text-sm font-medium hover:text-cyan-400 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-400/10 border border-violet-400/20 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-violet-400" size={20} />
                </div>
                <div>
                  <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>Location</p>
                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div>
              <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Connect with me</p>
              <div className="flex gap-3">
                {socialLinks.map(({ id, label, href }) => {
                  const Icon = socialIcons[id] || FiMail;
                  return (
                    <motion.a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isDark
                          ? 'bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30'
                          : 'bg-gray-100 border border-gray-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-300'
                      }`}
                      aria-label={label}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400/50 focus:bg-white/8'
                        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-slate-400 focus:border-cyan-400 focus:bg-white'
                    }`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your email"
                    className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400/50 focus:bg-white/8'
                        : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-slate-400 focus:border-cyan-400 focus:bg-white'
                    }`}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className={`block text-sm font-medium mb-2 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-300 resize-none ${
                    isDark
                      ? 'bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:border-cyan-400/50 focus:bg-white/8'
                      : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-slate-400 focus:border-cyan-400 focus:bg-white'
                  }`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 disabled:opacity-60"
              >
                <span className="flex items-center gap-2">
                  {status === 'sending' ? (
                    <>Sending...</>
                  ) : status === 'success' ? (
                    <><FiCheckCircle size={18} /> Message Sent!</>
                  ) : status === 'error' ? (
                    <><FiAlertCircle size={18} /> Failed — try again</>
                  ) : (
                    <><FiSend size={18} /> Send Message</>
                  )}
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
