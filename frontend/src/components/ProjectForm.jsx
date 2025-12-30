import { useEffect, useState } from "react";
import { createProject, updateProject } from "../api/projectApi";

const ProjectForm = ({ refresh, editingProject, setEditingProject }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title);
      setDescription(editingProject.description);
    }
  }, [editingProject]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingProject) {
      await updateProject(editingProject.id, { title, description });
    } else {
      await createProject({ title, description });
    }

    setTitle("");
    setDescription("");
    setEditingProject(null);
    refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/5 p-6 rounded-2xl mb-10 backdrop-blur"
    >
      <h2 className="text-xl mb-4">
        {editingProject ? "Edit Project" : "Add Project"}
      </h2>

      <input
        className="input"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="input"
        placeholder="Project Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button className="bg-cyan-500 px-6 py-2 rounded-lg font-semibold">
        {editingProject ? "Update" : "Create"}
      </button>
    </form>
  );
};

export default ProjectForm;
