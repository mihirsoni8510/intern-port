import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import { Intern, Project } from "@/utils/type";
import { closeSync } from "fs";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

interface ProjectsProps {
  interns: Intern[];
}

const Projects = ({ interns }: ProjectsProps) => {
  const { user } = useUser();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedInterns, setSelectedInterns] = useState<string[]>([]);

  // Form state
  const [formData, setFormData] = useState({
    project_name: "",
    start_date: "",
    duration: "",
    priority: "low",
    description: "",
  });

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

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle intern selection
  const handleInternToggle = (internId: string) => {
    setSelectedInterns((prev) => {
      if (prev.includes(internId)) {
        return prev.filter((id) => id !== internId);
      } else {
        return [...prev, internId];
      }
    });
  };

  // Select all interns
  const handleSelectAllInterns = () => {
    if (selectedInterns.length === interns.length) {
      setSelectedInterns([]);
    } else {
      setSelectedInterns(interns.map((intern) => String(intern.id)));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user?.id) {
      toast.error("You must be logged in to create a project");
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

      const { data, error } = await supabase
        .from("projects")
        .insert({
          project_name: formData.project_name.trim(),
          start_date: formData.start_date,
          duration: parseInt(formData.duration),
          priority: formData.priority,
          description: formData.description.trim(),
          assignee: selectedInterns, // Store as array of intern IDs
        })
        .select();

      if (error) throw error;

      // Add new project to local state
      if (data && data[0]) {
        setProjects((prev) => [...prev, data[0]]);
      }

      // Reset form
      setFormData({
        project_name: "",
        start_date: "",
        duration: "",
        priority: "low",
        description: "",
      });
      setSelectedInterns([]);

      setShowForm(false);
      toast.success("Project created successfully!");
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
          `Error creating project: ${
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

  // Reset form and hide it
  const handleCancel = () => {
    setFormData({
      project_name: "",
      start_date: "",
      duration: "",
      priority: "low",
      description: "",
    });
    setSelectedInterns([]);
    setShowForm(false);
  };

  // Get intern names by IDs
  const getInternNames = (internIds: string[]) => {
    if (!internIds || internIds.length === 0) return "No interns assigned";
    
    const assignedInterns = interns.filter((intern) =>
      internIds.includes(String(intern.id))
    );

    return assignedInterns.map((intern) => intern.full_name).join(", ");
  };

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">My Projects</h1>

        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200"
          >
            + Create New Project
          </button>
        ) : (
          // Project Creation Form
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Create New Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Project Name */}
              <div>
                <label
                  htmlFor="project_name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Project Name :
                </label>
                <input
                  type="text"
                  id="project_name"
                  name="project_name"
                  value={formData.project_name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter project name"
                  required
                />
              </div>

              {/* Start Date */}
              <div>
                <label
                  htmlFor="start_date"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Date :
                </label>
                <input
                  type="date"
                  id="start_date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* Duration */}
              <div>
                <label
                  htmlFor="duration"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Duration (days) :
                </label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter duration in days"
                  min="1"
                  required
                />
              </div>

              {/* Priority */}
              <div>
                <label
                  htmlFor="priority"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Priority :
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Assign Interns */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign Interns :
                </label>

                {interns && interns.length > 0 ? (
                  <div className="space-y-2">
                    {/* Select All Option */}
                    <div className="flex items-center p-2 bg-gray-50 rounded-md">
                      <input
                        type="checkbox"
                        id="select-all"
                        checked={selectedInterns.length === interns.length}
                        onChange={handleSelectAllInterns}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label
                        htmlFor="select-all"
                        className="ml-2 text-sm font-medium text-gray-700"
                      >
                        Select All ({interns.length} interns)
                      </label>
                    </div>

                    {/* Individual Intern Checkboxes */}
                    <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-md p-2">
                      {interns.map((intern) => (
                        <div key={intern.id} className="flex items-center py-2">
                          <input
                            type="checkbox"
                            id={`intern-${intern.id}`}
                            checked={selectedInterns.includes(
                              String(intern.id)
                            )}
                            onChange={() =>
                              handleInternToggle(String(intern.id))
                            }
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label
                            htmlFor={`intern-${intern.id}`}
                            className="ml-2 text-sm text-gray-700 cursor-pointer"
                          >
                            {intern.full_name}
                            {intern.email && (
                              <span className="text-gray-500 text-xs ml-1">
                                ({intern.email})
                              </span>
                            )}
                          </label>
                        </div>
                      ))}
                    </div>

                    {/* Selected Count */}
                    <div className="text-sm text-gray-600">
                      {selectedInterns.length} intern(s) selected
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 p-3 bg-gray-50 rounded-md">
                    No interns available to assign
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description (optional) :
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter project description"
                  required
                />
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-2 rounded-md font-medium transition duration-200"
                >
                  {submitting ? "Creating..." : "Create Project"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Projects List */}
      {projects.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No projects found. Create your first project above!
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition duration-200"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {project.project_name}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Start Date:</span>{" "}
                  {new Date(project.start_date).toDateString()}
                </div>

                <div>
                  <span className="font-medium">Duration:</span>{" "}
                  {project.duration} days
                </div>

                <div>
                  <span className="font-medium">Priority:</span>{" "}
                  <span
                    className={`font-medium capitalize ${
                      project.priority === "high"
                        ? "text-red-600"
                        : project.priority === "medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {project.priority}
                  </span>
                </div>

                <div className="md:col-span-2">
                  <span className="font-medium">Assigned Interns:</span>{" "}
                  <span className="text-blue-600">
                    {getInternNames(project.assignee || [])}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <span className="font-medium text-gray-700">Description:</span>
                <p className="text-gray-600 mt-1">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
