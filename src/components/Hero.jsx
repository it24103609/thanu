import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiArrowDown } from 'react-icons/hi';
import { personalInfo, socialLinks, typewriterRoles } from '../data/portfolio';
import ProfileAvatar from './ProfileAvatar';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
};

export default function Hero({ isDark }) {
  const typeSequence = typewriterRoles.flatMap(role => [role, 2000]);

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumePath;
    link.download = personalInfo.resumeFileName;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" style={{ animation: 'blob 8s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" style={{ animation: 'blob 8s ease-in-out infinite 2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-500/5 rounded-full blur-3xl" style={{ animation: 'blob 8s ease-in-out infinite 4s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              {personalInfo.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <span className={isDark ? 'text-white' : 'text-gray-900'}>Hi, I'm </span>
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={50}
                className="text-cyan-400"
                repeat={Infinity}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className={`text-base sm:text-lg max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0 ${
                isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-primary flex items-center gap-2">
                <span className="flex items-center gap-2"><FiMail size={18} /> Contact Me</span>
              </a>
              <button onClick={handleDownloadCV} className="btn-outline flex items-center gap-2">
                <FiDownload size={18} /> Download CV
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map(({ id, label, href }) => {
                const Icon = socialIcons[id];
                return (
                  <motion.a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isDark
                        ? 'bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/10'
                        : 'bg-gray-100 border border-gray-200 text-slate-500 hover:text-cyan-600 hover:border-cyan-300 hover:bg-cyan-50'
                    }`}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full opacity-50" style={{ background: 'conic-gradient(from 0deg, #06b6d4, #8b5cf6, #ec4899, #06b6d4)', animation: 'spin-slow 8s linear infinite', filter: 'blur(8px)' }} />
              <ProfileAvatar
                className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full border-4 border-white/10"
                style={{ animation: 'pulse-glow 4s ease-in-out infinite' }}
                initialsClassName="text-6xl sm:text-7xl lg:text-8xl"
              />
              <motion.div
                className="absolute -bottom-2 -right-2 glass-card px-3 py-2 flex items-center gap-2"
                style={{ animation: 'float 3s ease-in-out infinite' }}
              >
                <span className="text-lg">🚀</span>
                <span className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Full Stack Dev</span>
              </motion.div>
              <motion.div
                className="absolute -top-2 -left-2 glass-card px-3 py-2 flex items-center gap-2"
                style={{ animation: 'float-delayed 3s ease-in-out infinite 1s' }}
              >
                <span className="text-lg">💡</span>
                <span className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>SLIIT Student</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`flex flex-col items-center gap-2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll Down</span>
          <HiArrowDown size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}
