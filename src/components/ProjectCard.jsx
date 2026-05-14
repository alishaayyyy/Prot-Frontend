import { motion } from 'framer-motion';
import { Github, ExternalLink, Video } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Project Image */}
      <div className="h-48 overflow-hidden relative">
        <img 
          src={project.imageUrl || 'https://via.placeholder.com/400x200?text=No+Preview'} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <p className="text-white text-xs font-medium">View Details</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-accent-cyan transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2 italic">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, index) => (
            <span 
              key={index} 
              className="px-3 py-1 text-[10px] uppercase tracking-wider font-bold bg-slate-100 dark:bg-slate-800 text-accent-cyan rounded-full border border-slate-200 dark:border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-4">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-accent-cyan transition-colors">
              <Github size={20} />
            </a>
          )}
          
          {project.liveLink ? (
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-accent-cyan transition-colors">
              <ExternalLink size={20} />
            </a>
          ) : (
            /* Agar live link nahi hai, toh LinkedIn Video button */
            <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-accent-cyan hover:underline">
              <Video size={18} /> Watch Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;