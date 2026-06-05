import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiBookOpen, FiMapPin } from 'react-icons/fi';
import { education } from '../data/portfolio';

export default function Education({ isDark }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-20 lg:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 section-heading" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="gradient-text">Education</span>
          </h2>
          <p className={`mt-6 text-base max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            My academic journey
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="gradient-border p-8 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center flex-shrink-0">
              <FiBookOpen className="text-white" size={28} />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {education.degree}
                </h3>
                <span className="text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1 rounded-full">
                  {education.level}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <FiAward className="text-violet-400" size={16} />
                  <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {education.institution}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMapPin className="text-cyan-400" size={16} />
                  <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{education.location}</span>
                </div>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {education.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {education.courses.map(course => (
                  <span key={course} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${
                    isDark
                      ? 'bg-white/5 text-slate-300 border border-white/10'
                      : 'bg-gray-100 text-slate-600 border border-gray-200'
                  }`}>
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
