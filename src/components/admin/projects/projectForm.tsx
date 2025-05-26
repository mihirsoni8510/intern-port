import { Intern, Project } from "@/utils/type";
import React, { useState, useEffect } from "react";

interface ProjectFormProps {
  interns: Intern[];
  editingProject: Project | null;
  onSubmit: (formData: any, selectedInterns: string[]) => void;
  onCancel: () => void;
  submitting: boolean;
}

const ProjectForm = ({
  interns,
  editingProject,
  onSubmit,
  onCancel,
  submitting,
}: ProjectFormProps) => {
  const [selectedInterns, setSelectedInterns] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    project_name: "",
    start_date: "",
    duration: "",
    priority: "low",
    description: "",
  });

  // Update form data when editing project changes
  useEffect(() => {
    if (editingProject) {
      setFormData({
        project_name: editingProject.project_name,
        start_date: editingProject.start_date,
        duration: String(editingProject.duration),
        priority: editingProject.priority,
        description: editingProject.description || "",
      });
      setSelectedInterns(editingProject.assignee || []);
    } else {
      setFormData({
        project_name: "",
        start_date: "",
        duration: "",
        priority: "low",
        description: "",
      });
      setSelectedInterns([]);
    }
  }, [editingProject]);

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
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData, selectedInterns);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {editingProject ? "Edit Project" : "Create New Project"}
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
                      checked={selectedInterns.includes(String(intern.id))}
                      onChange={() => handleInternToggle(String(intern.id))}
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
          />
        </div>

        {/* Form Actions */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-2 rounded-md font-medium transition duration-200"
          >
            {submitting
              ? editingProject
                ? "Updating..."
                : "Creating..."
              : editingProject
              ? "Update Project"
              : "Create Project"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition duration-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
