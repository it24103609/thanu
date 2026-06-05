import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen, FiCode, FiLayers } from 'react-icons/fi';
import { experiences } from '../data/portfolio';

const iconMap = {
  book: FiBookOpen,
  code: FiCode,
  layers: FiLayers,
};

export default function Experience({ isDark }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 section-heading" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="gradient-text">Experience</span>
          </h2>
          <p className={`mt-6 text-base max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            My journey in software development
          </p>
        </motion.div>

        <div className="relative">
          <div className={`absolute left-8 lg:left-1/2 top-0 bottom-0 w-px ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} style={{ transform: 'translateX(-50%)' }} />

          {experiences.map((exp, i) => {
            const Icon = iconMap[exp.icon] || FiCode;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className={`relative flex flex-col lg:flex-row items-start gap-6 mb-12 last:mb-0 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div
                  className={`absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 border-4 z-10 ${
                    isDark ? 'border-[#030014]' : 'border-[#f8fafc]'
                  }`}
                  style={{ transform: 'translate(-50%, 8px)' }}
                />

                <div className={`flex-1 ml-16 lg:ml-0 ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                  <div className="glass-card p-6">
                    <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                        <Icon className="text-cyan-400" size={18} />
                      </div>
                      <span className="text-xs font-medium text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">{exp.period}</span>
                    </div>
                    <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: "'Outfit', sans-serif" }}>{exp.title}</h3>
                    <p className="text-cyan-400 text-sm font-medium mb-3">{exp.company}</p>
                    <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{exp.description}</p>
                    <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      {exp.skills.map(skill => (
                        <span key={skill} className={`text-xs px-3 py-1 rounded-full font-medium ${isDark ? 'bg-white/5 text-slate-300 border border-white/10' : 'bg-gray-100 text-slate-600 border border-gray-200'}`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block flex-1" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
