import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiLayers, FiZap, FiCoffee } from 'react-icons/fi';
import { personalInfo, aboutStats } from '../data/portfolio';
import ProfileAvatar from './ProfileAvatar';

const statIcons = [FiCode, FiLayers, FiZap, FiCoffee];

export default function About({ isDark }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 section-heading" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="gradient-text">About Me</span>
          </h2>
          <p className={`mt-6 text-base max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Get to know more about me and my journey
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden gradient-border">
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 flex items-center justify-center p-2">
                  <ProfileAvatar className="w-full h-full rounded-2xl" initialsClassName="text-7xl" />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-cyan-400/20 border border-cyan-400/30" style={{ animation: 'float 4s ease-in-out infinite' }} />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 rounded-full bg-violet-400/20 border border-violet-400/30" style={{ animation: 'float 4s ease-in-out infinite 1s' }} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
              {personalInfo.title} 🎓
            </h3>
            <div className={`space-y-4 text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <p>
                I'm <span className="text-cyan-400 font-semibold">{personalInfo.name}</span>, a passionate Software Engineering student at the Sri Lanka Institute of Information Technology (SLIIT) with a strong interest in full-stack web development, software engineering, UI/UX design, and modern web technologies.
              </p>
              <p>
                I enjoy building scalable applications, learning new technologies, and creating user-friendly digital experiences. My goal is to leverage technology to solve real-world problems and contribute to innovative software solutions.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new frameworks, contributing to academic projects, and continuously improving my skills in the ever-evolving world of software development.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {aboutStats.map(({ value, label }, i) => {
                const Icon = statIcons[i] || FiCode;
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="text-center glass-card p-4"
                  >
                    <Icon className="mx-auto text-cyan-400 mb-2" size={20} />
                    <div className="text-2xl font-bold gradient-text" style={{ fontFamily: "'Outfit', sans-serif" }}>{value}</div>
                    <div className={`text-xs mt-1 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>{label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
