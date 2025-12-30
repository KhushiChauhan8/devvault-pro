const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      
      <div className="bg-gray-900 text-white w-[90%] max-w-xl rounded-2xl p-6 animate-scaleIn relative">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-400 text-xl"
        >
          ✕
        </button>

        <h2 className="text-3xl font-bold mb-3 text-cyan-400">
          {project.title}
        </h2>

        <p className="text-gray-300 mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 text-sm bg-cyan-500/10 border border-cyan-400/30 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition"
          >
            GitHub
          </a>

          <a
            href={project.live}
            target="_blank"
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition font-semibold"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
