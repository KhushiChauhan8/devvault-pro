import { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import ProjectForm from "../components/ProjectForm";
import { getProjects } from "../api/projectApi";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  const loadProjects = async () => {
    const data = await getProjects();
    setProjects(data);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-8 pt-28">

      {/* Heading */}
      <h1 className="text-4xl font-bold mb-10">
        Dashboard <span className="text-cyan-400">Overview</span>
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
        <StatCard title="Projects" value={projects.length} />
        <StatCard title="Skills" value="12+" />
        <StatCard title="GitHub Repos" value="25+" />
        <StatCard title="Experience" value="1+ Year" />
      </div>

      {/* Add / Edit Project */}
      <ProjectForm
        refresh={loadProjects}
        editingProject={editingProject}
        setEditingProject={setEditingProject}
      />

      {/* Recent Projects */}
      <h2 className="text-2xl font-semibold mb-6">
        Recent Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.slice(0, 3).map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onClick={() => setSelectedProject(p)}
            onEdit={() => setEditingProject(p)}
          />
        ))}
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Dashboard;
