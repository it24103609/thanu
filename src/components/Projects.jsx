import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import { SiSpringboot, SiReact, SiNodedotjs, SiMongodb, SiMysql, SiSqlite, SiExpress } from 'react-icons/si';
import { projects } from '../data/portfolio';

const techIcons = {
  'Spring Boot': SiSpringboot,
  'React': SiReact,
  'Node.js': SiNodedotjs,
  'MongoDB': SiMongodb,
  'MySQL': SiMysql,
  'SQLite': SiSqlite,
  'Express.js': SiExpress,
};

const filters = ['All', 'Full Stack', 'Backend', 'Frontend'];

export default function Projects({ isDark }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 section-heading" style={{ fontFamily: "'Outfit', sans-serif" }}>
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className={`mt-6 text-base max-w-2xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg shadow-cyan-500/25'
                  : isDark
                    ? 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                    : 'bg-gray-100 border border-gray-200 text-slate-600 hover:text-gray-900 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card overflow-hidden group"
              >
                <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}88)` }} />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}30` }}>
                      <FiFolder size={22} style={{ color: project.color }} />
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <motion.a
                          whileHover={{ scale: 1.1 }}
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                            isDark ? 'bg-white/5 text-slate-400 hover:text-cyan-400 hover:bg-white/10' : 'bg-gray-100 text-slate-500 hover:text-cyan-600 hover:bg-gray-200'
                          }`}
                          aria-label="View code"
                        >
                          <FiGithub size={16} />
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a
                          whileHover={{ scale: 1.1 }}
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                            isDark ? 'bg-white/5 text-slate-400 hover:text-cyan-400 hover:bg-white/10' : 'bg-gray-100 text-slate-500 hover:text-cyan-600 hover:bg-gray-200'
                          }`}
                          aria-label="View project"
                        >
                          <FiExternalLink size={16} />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.description}
                  </p>

                  <div className="mb-4">
                    {project.features.map(feat => (
                      <div key={feat} className={`flex items-center gap-2 text-xs mb-1.5 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                        {feat}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
                    {project.tags.map(tag => {
                      const TagIcon = techIcons[tag];
                      return (
                        <span key={tag} className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg font-medium ${
                          isDark ? 'bg-white/5 text-slate-300' : 'bg-gray-100 text-slate-600'
                        }`}>
                          {TagIcon && <TagIcon size={12} />}
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
