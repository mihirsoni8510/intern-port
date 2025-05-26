import { Intern, Project } from "@/utils/type";
import React from "react";

interface ProjectDisplayProps {
  projects: Project[];
  interns: Intern[];
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

const ProjectDisplay = ({ 
  projects, 
  interns, 
  onEdit, 
  onDelete 
}: ProjectDisplayProps) => {
  
  // Get intern names by IDs
  const getInternNames = (internIds: string[]) => {
    if (!internIds || internIds.length === 0) return "No interns assigned";
    
    const assignedInterns = interns.filter((intern) =>
      internIds.includes(String(intern.id))
    );

    return assignedInterns.map((intern) => intern.full_name).join(", ");
  };

  if (projects.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No projects found. Create your first project above!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <div
          key={project.id}
          className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition duration-200"
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-semibold text-gray-800">
              {project.project_name}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(project)}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(project)}
                className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition duration-200"
              >
                Delete
              </button>
            </div>
          </div>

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
  );
};

export default ProjectDisplay;