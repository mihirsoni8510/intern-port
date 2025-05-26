"use client";

import { useState, useEffect, useMemo } from "react";
import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import { toast } from "sonner";
import {
  Calendar,
  Clock,
  Filter,
  Save,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Briefcase,
} from "lucide-react";
import FileUpload from "@/components/ui/upload";
import useProjectRealtime from "@/utils/hooks/useProjectRealtime";
import useNotificationListener from "@/utils/hooks/useNotificationListener";

type InternTask = {
  projectName: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate: string;
  duration: string;
  zipFileUrl: string;
  status: "completed" | "in-progress" | "pending";
  priority: "high" | "medium" | "low";
};

type AssignedProject = {
  id: string;
  project_name: string;
  description: string;
  start_date: string;
  duration: number;
  priority: "high" | "medium" | "low";
  assignee: string[];
  created_at: string;
};

interface TaskListProps {
  showControls?: boolean;
  limit?: number;
}

const TaskList = ({ showControls = true, limit }: TaskListProps) => {
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<InternTask[]>([]);
  const [assignedProjects, setAssignedProjects] = useState<AssignedProject[]>(
    []
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [expandedTasks, setExpandedTasks] = useState<{
    [key: number]: boolean;
  }>({});
  const [expandedProjects, setExpandedProjects] = useState<{
    [key: string]: boolean;
  }>({});

  const techOptions = [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Python",
    "Java",
    "C#",
    "PHP",
    "Angular",
    "Vue.js",
    "Flutter",
    "Swift",
    "Kotlin",
    "SQL",
    "MongoDB",
    "Firebase",
    "AWS",
    "Azure",
  ];

  useProjectRealtime();
  const userId = useMemo(() => user?.id || "", [user?.id]);
  useNotificationListener(userId);

  // Fetch personal tasks
  useEffect(() => {
    async function fetchTasks() {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("tasks")
          .select("task")
          .eq("id", user.id)
          .single();

        if (error && error.code !== "PGRST116") throw error; // PGRST116 is "not found"
        setTasks(data?.task || []);
      } catch (error) {
        console.error("Error fetching tasks:", error);
        setTasks([]);
      }
    }

    fetchTasks();
  }, [user]);

  // Fetch assigned projects from admin
  useEffect(() => {
    async function fetchAssignedProjects() {
      if (!user?.id) {
        return;
      }

      try {
        // Fetch all projects and filter on client side for exact match
        const { data, error } = await supabase.from("projects").select("*");

        if (error) throw error;

        // Filter on client side to ensure exact match
        const filteredData =
          data?.filter((project) => {
            try {
              const assignees =
                typeof project.assignee === "string"
                  ? JSON.parse(project.assignee)
                  : project.assignee;
              return Array.isArray(assignees) && assignees.includes(user.id);
            } catch {
              return false;
            }
          }) || [];

        console.log(filteredData, "assign");
        setAssignedProjects(filteredData);
      } catch (error) {
        console.error("Error fetching assigned projects:", error);
        toast.error("Error fetching assigned projects");
      } finally {
        setLoading(false);
      }
    }

    fetchAssignedProjects();
  }, [user]);

  // Real-time listener for new project assignments
  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase
      .channel("project-assignments")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "projects",
        },
        async (payload) => {
          // Type the project data properly
          const project = (payload.new || payload.old) as AssignedProject;

          // Check if this intern is assigned to this project
          if (project?.assignee?.includes(user.id)) {
            if (payload.eventType === "INSERT") {
              setAssignedProjects((prev) => [...prev, project]);
              toast.success(`New project assigned: ${project.project_name}`);
            } else if (payload.eventType === "UPDATE") {
              setAssignedProjects((prev) =>
                prev.map((p) => (p.id === project.id ? project : p))
              );
              toast.info(`Project updated: ${project.project_name}`);
            } else if (payload.eventType === "DELETE") {
              setAssignedProjects((prev) =>
                prev.filter((p) => p.id !== project.id)
              );
              toast.info(`Project removed: ${project.project_name}`);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  useEffect(() => {
    if (hasUnsavedChanges) {
      const reminder = setTimeout(() => {
        toast.info("Don't forget to save your changes!");
      }, 2000);
      return () => clearTimeout(reminder);
    }
  }, [hasUnsavedChanges]);

  const handleSave = async () => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from("tasks")
        .upsert([{ id: user.id, task: tasks }], { onConflict: "id" });

      if (error) throw error;

      toast.success("Tasks saved successfully!");
      setHasUnsavedChanges(false);
    } catch (error) {
      toast.error("Failed to save tasks");
      console.error(error);
    }
  };

  const addTask = () => {
    const currentDate = new Date().toISOString().split("T")[0];
    setTasks((prev) => [
      ...prev,
      {
        projectName: "",
        description: "",
        technologies: [],
        startDate: currentDate,
        endDate: "",
        duration: "1 week",
        zipFileUrl: "",
        status: "pending",
        priority: "medium",
      },
    ]);
    const newTaskIndex = tasks.length;
    setExpandedTasks((prev) => ({ ...prev, [newTaskIndex]: true }));
    setHasUnsavedChanges(true);
  };

  const deleteTask = (index: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
    setHasUnsavedChanges(true);
  };

  const updateTask = (index: number, field: keyof InternTask, value: any) => {
    const updatedTasks = [...tasks];
    updatedTasks[index] = { ...updatedTasks[index], [field]: value };
    setTasks(updatedTasks);
    setHasUnsavedChanges(true);
  };

  const toggleTechnology = (index: number, tech: string) => {
    const task = tasks[index];
    const updatedTechs = task.technologies.includes(tech)
      ? task.technologies.filter((t) => t !== tech)
      : [...task.technologies, tech];

    updateTask(index, "technologies", updatedTechs);
  };

  const toggleTaskExpand = (index: number) => {
    setExpandedTasks((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleProjectExpand = (projectId: string) => {
    setExpandedProjects((prev) => ({ ...prev, [projectId]: !prev[projectId] }));
  };

  // Convert assigned project to task format for display
  const convertProjectToTask = (project: AssignedProject): InternTask => {
    const endDate = new Date(project.start_date);
    endDate.setDate(endDate.getDate() + project.duration);

    return {
      projectName: project.project_name,
      description: project.description,
      technologies: [],
      startDate: project.start_date,
      endDate: endDate.toISOString().split("T")[0],
      duration: `${project.duration} days`,
      zipFileUrl: "",
      status: "pending",
      priority: project.priority,
    };
  };

  // Combine personal tasks and assigned projects
  const allTasks = [...tasks, ...assignedProjects.map(convertProjectToTask)];

  // Apply filtering and limiting
  let filteredTasks = allTasks.filter(
    (task) => filterStatus === "all" || task.status === filterStatus
  );

  if (limit && limit > 0) {
    filteredTasks = filteredTasks.slice(0, limit);
  }

  function handleFileSelect(index: number, url: string | null): void {
    updateTask(index, "zipFileUrl", url || "");
  }

  if (loading) {
    return <div className="flex justify-center p-8">Loading your tasks...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {showControls && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold">My Tasks & Projects</h1>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center bg-white rounded-md shadow px-3 py-2">
              <Filter size={16} className="text-gray-500 mr-2" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent outline-none"
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <button
              onClick={addTask}
              className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md transition-colors"
            >
              <Plus size={16} className="mr-1" />
              <span>Add Personal Task</span>
            </button>

            <button
              onClick={handleSave}
              disabled={!hasUnsavedChanges}
              className={`flex items-center px-3 py-2 rounded-md transition-colors ${
                hasUnsavedChanges
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-200 text-gray-500 cursor-not-allowed"
              }`}
            >
              <Save size={16} className="mr-1" />
              <span>Save All</span>
            </button>
          </div>
        </div>
      )}

      {/* Assigned Projects Section */}
      {assignedProjects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Briefcase size={20} className="mr-2" />
            Assigned Projects ({assignedProjects.length})
          </h2>
          <div className="space-y-4">
            {assignedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm overflow-hidden"
              >
                <div
                  className="flex justify-between items-center p-4 cursor-pointer hover:bg-blue-100/50"
                  onClick={() => toggleProjectExpand(project.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <h3 className="font-medium text-gray-800">
                        {project.project_name}
                      </h3>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        Admin Assigned
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        <span>
                          {new Date(project.start_date).toDateString()}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        <span>{project.duration} days</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        project.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : project.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {project.priority}
                    </div>
                    {expandedProjects[project.id] ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </div>

                {expandedProjects[project.id] && (
                  <div className="border-t border-blue-200 p-4 bg-white/50">
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Project Description
                        </label>
                        <p className="text-gray-600 bg-white p-3 rounded border">
                          {project.description || "No description provided"}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">
                            Start Date:
                          </span>
                          <p className="text-gray-600">
                            {new Date(project.start_date).toDateString()}
                          </p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Duration:
                          </span>
                          <p className="text-gray-600">
                            {project.duration} days
                          </p>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Priority:
                          </span>
                          <p
                            className={`font-medium ${
                              project.priority === "high"
                                ? "text-red-600"
                                : project.priority === "medium"
                                ? "text-yellow-600"
                                : "text-green-600"
                            }`}
                          >
                            {project.priority.toUpperCase()}
                          </p>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-400">
                        <p className="text-sm text-blue-800">
                          📌 This is a project assigned by your administrator.
                          You can track your progress by adding personal tasks
                          below.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Tasks Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Personal Projects ({tasks.length})
        </h2>

        {tasks.length === 0 ? (
          <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-gray-500">
              No personal tasks added yet.{" "}
              {showControls &&
                'Click "Add Personal Task" to create your first task.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.slice(0, limit || tasks.length).map((task, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
              >
                <div
                  className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleTaskExpand(index)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          task.status === "completed"
                            ? "bg-green-500"
                            : task.status === "in-progress"
                            ? "bg-yellow-500"
                            : "bg-gray-400"
                        }`}
                      ></div>
                      <h3 className="font-medium">
                        {task.projectName || "Untitled Project"}
                      </h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        Personal
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                      {task.startDate && (
                        <div className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          <span>{task.startDate}</span>
                        </div>
                      )}
                      {task.duration && (
                        <div className="flex items-center">
                          <Clock size={14} className="mr-1" />
                          <span>{task.duration}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        task.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : task.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {task.priority}
                    </div>
                    {expandedTasks[index] ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </div>

                {expandedTasks[index] && (
                  <div className="border-t border-gray-200 p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Project Name
                        </label>
                        <input
                          type="text"
                          value={task.projectName}
                          onChange={(e) =>
                            updateTask(index, "projectName", e.target.value)
                          }
                          placeholder="Enter project name"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Status
                        </label>
                        <select
                          value={task.status}
                          onChange={(e) =>
                            updateTask(index, "status", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Start Date
                        </label>
                        <input
                          type="date"
                          value={task.startDate}
                          onChange={(e) =>
                            updateTask(index, "startDate", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          End Date
                        </label>
                        <input
                          type="date"
                          value={task.endDate}
                          onChange={(e) =>
                            updateTask(index, "endDate", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Duration
                        </label>
                        <select
                          value={task.duration}
                          onChange={(e) =>
                            updateTask(index, "duration", e.target.value)
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        >
                          <option value="1 week">1 Week</option>
                          <option value="2 weeks">2 Weeks</option>
                          <option value="3 weeks">3 Weeks</option>
                          <option value="1 month">1 Month</option>
                          <option value="2 months">2 Months</option>
                          <option value="3 months">3 Months</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Zip File
                        </label>
                        {showControls ? (
                          <FileUpload
                            onFileSelect={(url) => handleFileSelect(index, url)}
                            url={task.zipFileUrl}
                            maxSizeMB={50}
                          />
                        ) : (
                          <div className="w-full border border-gray-300 rounded-md px-3 py-2">
                            {task.zipFileUrl
                              ? "File uploaded"
                              : "No file uploaded"}
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Priority
                        </label>
                        <select
                          value={task.priority}
                          onChange={(e) =>
                            updateTask(
                              index,
                              "priority",
                              e.target.value as "high" | "medium" | "low"
                            )
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          value={task.description}
                          onChange={(e) =>
                            updateTask(index, "description", e.target.value)
                          }
                          placeholder="Enter task description"
                          rows={3}
                          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          disabled={!showControls}
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Technologies Used
                        </label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {showControls
                            ? techOptions.map((tech) => (
                                <button
                                  key={tech}
                                  type="button"
                                  onClick={() => toggleTechnology(index, tech)}
                                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                                    task.technologies?.includes(tech)
                                      ? "bg-blue-100 border-blue-300 text-blue-800"
                                      : "bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200"
                                  }`}
                                >
                                  {tech}
                                </button>
                              ))
                            : task.technologies?.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 border-blue-300 text-blue-800"
                                >
                                  {tech}
                                </span>
                              ))}
                        </div>
                      </div>
                    </div>

                    {showControls && (
                      <div className="flex justify-end pt-2">
                        <button
                          onClick={() => deleteTask(index)}
                          className="flex items-center text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={16} className="mr-1" />
                          <span>Delete Task</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {showControls && hasUnsavedChanges && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md shadow-lg flex items-center">
          <span>You have unsaved changes!</span>
          <button
            onClick={handleSave}
            className="ml-4 bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded-md text-sm"
          >
            Save Now
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
