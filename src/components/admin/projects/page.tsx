import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import { Intern, Project } from "@/utils/type";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import ProjectForm from "./projectForm";
import DeleteModal from "./delete";
import ProjectDisplay from "./projectDisplay";

interface ProjectsProps {
  interns: Intern[];
}

const Projects = ({ interns }: ProjectsProps) => {
  const { user } = useUser();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase.from("projects").select("*");

        if (error) throw error;

        setProjects(data);
      } catch (error) {
        toast.error("Error fetching projects");
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [user]);

  // Start editing a project
  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setShowForm(false);
  };

  // Handle form submission (create or update)
  const handleFormSubmit = async (formData: any, selectedInterns: string[]) => {
    if (!user?.id) {
      toast.error("You must be logged in to create/update a project");
      return;
    }

    // Validate required fields
    if (!formData.project_name.trim()) {
      toast.error("Project name is required");
      return;
    }
    if (!formData.start_date) {
      toast.error("Start date is required");
      return;
    }
    if (!formData.duration || parseInt(formData.duration) <= 0) {
      toast.error("Duration must be a positive number");
      return;
    }

    try {
      setSubmitting(true);

      const projectData = {
        project_name: formData.project_name.trim(),
        start_date: formData.start_date,
        duration: parseInt(formData.duration),
        priority: formData.priority,
        description: formData.description.trim(),
        assignee: selectedInterns,
      };

      if (editingProject) {
        // Update existing project
        const { data, error } = await supabase
          .from("projects")
          .update(projectData)
          .eq("id", editingProject.id)
          .select();

        if (error) throw error;

        // Update local state
        if (data && data[0]) {
          setProjects((prev) =>
            prev.map((p) => (p.id === editingProject.id ? data[0] : p))
          );
        }

        toast.success("Project updated successfully!");
      } else {
        // Create new project
        const { data, error } = await supabase
          .from("projects")
          .insert(projectData)
          .select();

        if (error) throw error;

        // Add new project to local state
        if (data && data[0]) {
          setProjects((prev) => [...prev, data[0]]);
        }

        toast.success("Project created successfully!");
      }

      // Reset form
      handleCancel();
    } catch (error) {
      console.error("Submit error:", error);

      // More specific error handling
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as any).code === "23505"
      ) {
        toast.error("Duplicate project detected. Please check your data.");
      } else {
        toast.error(
          `Error ${editingProject ? "updating" : "creating"} project: ${
            typeof error === "object" && error !== null && "message" in error
              ? (error as any).message
              : "Unknown error"
          }`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Handle project deletion
  const handleDelete = async (project: Project) => {
    if (!user?.id) {
      toast.error("You must be logged in to delete a project");
      return;
    }

    try {
      setSubmitting(true);

      const { error } = await supabase
        .from("projects")
        .delete()
        .eq("id", project.id);

      if (error) throw error;

      // Remove from local state
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      setDeletingProject(null);
      toast.success("Project deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(
        `Error deleting project: ${
          typeof error === "object" && error !== null && "message" in error
            ? (error as any).message
            : "Unknown error"
        }`
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Reset form and hide it
  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  // Handle delete button click
  const handleDeleteClick = (project: Project) => {
    setDeletingProject(project);
  };

  // Handle delete modal cancel
  const handleDeleteCancel = () => {
    setDeletingProject(null);
  };

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex justify-end">
        {/* <h1 className="text-3xl font-bold text-gray-800 mb-4">My Projects</h1> */}

        {!showForm && !editingProject ? (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition duration-200"
          >
            + Create New Project
          </button>
        ) : (
          <ProjectForm
            interns={interns}
            editingProject={editingProject}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
            submitting={submitting}
          />
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        project={deletingProject}
        onConfirm={handleDelete}
        onCancel={handleDeleteCancel}
        submitting={submitting}
      />

      {/* Projects List */}
      <ProjectDisplay
        projects={projects}
        interns={interns}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />
    </div>
  );
};

export default Projects;
