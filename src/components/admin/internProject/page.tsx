import { Project } from "@/utils/type";


interface InternProjectsProps {
  projects: Project[];
}

export default function InternProjects({ projects }: InternProjectsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Projects ({projects.length})</h2>
      
      {projects.length === 0 ? (
        <p className="text-gray-500">No projects found for this intern.</p>
      ) : (
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.projectName} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-medium text-gray-900">{project.projectName}</h3>
              
           
              
              {project.description && (
                <p className="mt-2 text-sm text-gray-600">
                  {project.description.length > 150 
                    ? `${project.description.substring(0, 150)}...` 
                    : project.description}
                </p>
              )}
              
              {project.technologies && project.technologies.length > 0 && (
                <div className="mt-3">
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-4 flex justify-end">
                <button className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
                  View Project Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}