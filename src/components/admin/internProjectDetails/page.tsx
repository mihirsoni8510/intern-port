import { ProjectDeatils, Task } from "@/utils/type";

export default function InternProjects({
  projects,
}: {
  projects: ProjectDeatils[];
}) {
  const formatDate = (dateString: string) => {
    try { 
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (error) {
      return "Invalid date";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "pending":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Intern Projects ({projects.length})
      </h2>

      {projects.map((project) => (
        <div key={project.id} className="mb-8 border-l-4 border-blue-500 pl-4">
          {project.task.map((task: Task, taskIndex: number) => (
            <div
              key={`${project.id}-task-${taskIndex}`}
              className="bg-gray-50 rounded-lg p-5 mb-4 shadow-sm border"
            >
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-lg font-semibold text-gray-800">
                  {task.projectName}
                </h4>
                <span
                  className={`px-2 py-1 text-xs rounded ${getStatusColor(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-3">
                {(task.description ?? "").length > 150
                  ? `${(task.description ?? "").substring(0, 150)}...`
                  : task.description ?? ""}
              </p>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-3">
                <p>
                  <strong>Duration:</strong> {task.duration}
                </p>
                <p>
                  <strong>Priority:</strong>{" "}
                  <span
                    className={`px-2 py-1 text-xs rounded ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {task.priority}
                  </span>
                </p>
                <p>
                  <strong>Start Date:</strong> {formatDate(task.startDate)}
                </p>
                <p>
                  <strong>End Date:</strong>{" "}
                  {task.endDate ? formatDate(task.endDate) : "Ongoing"}
                </p>
              </div>

              {(task.technologies ?? []).length > 0 && (
                <div className="mb-3">
                  <strong className="block mb-1 text-sm text-gray-700">
                    Technologies:
                  </strong>
                  <div className="flex flex-wrap gap-2">
                    {(task.technologies ?? []).map((tech, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {task.zipFileUrl && (
                <div>
                  <a
                    href={task.zipFileUrl}
                    className="text-sm text-blue-600 underline hover:text-blue-800"
                    download
                  >
                    📁 Download Project File
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
