import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { navLinks, personalInfo, socialLinks } from '../data/portfolio';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
};

export default function Footer({ isDark }) {
  const handleNavClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const footerLinks = navLinks.filter(l => l.name !== 'Achievements');

  return (
    <footer className={`relative py-12 ${isDark ? 'border-t border-white/5' : 'border-t border-gray-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center font-bold text-white text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {personalInfo.initials}
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                <span className={isDark ? 'text-white' : 'text-gray-900'}>Thanu</span>
                <span className="gradient-text">sikan</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
              Software Engineering Student passionate about building modern web applications and solving real-world problems through technology.
            </p>
          </div>

          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map(link => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm text-left transition-colors ${isDark ? 'text-slate-500 hover:text-cyan-400' : 'text-slate-500 hover:text-cyan-600'}`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map(({ id, label, href }) => {
                const Icon = socialIcons[id] || FiMail;
                return (
                  <motion.a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      isDark
                        ? 'bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30'
                        : 'bg-gray-100 border border-gray-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-300'
                    }`}
                    aria-label={label}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.1 }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isDark
                    ? 'bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30'
                    : 'bg-gray-100 border border-gray-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-300'
                }`}
                aria-label="Email"
              >
                <FiMail size={16} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 ${isDark ? 'border-t border-white/5' : 'border-t border-gray-200'}`}>
          <p className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
            © {new Date().getFullYear()} {personalInfo.name}. Crafted with <FiHeart className="inline text-red-400" size={12} /> and React.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`flex items-center gap-1.5 text-xs transition-colors ${isDark ? 'text-slate-500 hover:text-cyan-400' : 'text-slate-400 hover:text-cyan-600'}`}
          >
            Back to top <FiArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
