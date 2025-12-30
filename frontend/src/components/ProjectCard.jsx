const ProjectCard = ({ project, onClick, index }) => {
  const animationClass =
    index % 2 === 0 ? "animate-slideLeft" : "animate-slideRight";

  return (
    <div
      onClick={onClick}
      className={`
        ${animationClass}
        bg-white/5 backdrop-blur-xl border border-white/10
        rounded-2xl p-6 cursor-pointer
        transition-all duration-500
        hover:scale-105 hover:border-cyan-400
        hover:shadow-[0_0_40px_rgba(34,211,238,0.35)]
        group
      `}
    >
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">
        {project.title}
      </h3>

      <p className="text-gray-400 text-sm mb-4">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 text-xs rounded-full bg-cyan-500/10 text-cyan-400"
          >
            {tech}
          </span>
        ))}
      </div>

      <span className="text-sm text-cyan-400 opacity-0 group-hover:opacity-100 transition">
        View Details →
      </span>
    
    </div>
  );
};

export default ProjectCard;
