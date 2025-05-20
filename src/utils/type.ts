export interface ProfileData {
  full_name?: string;
  position?: string;
  email?: string;
  department?: string;
  mentor?: string;
  start_date?: string;
  skills?: string[] | null;
  biography?: string;
}

export interface Project {
  projectName: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate: string;
  duration: string;
  zipFileUrl: string;
  status: "completed" | "in-progress" | "pending";
  priority: "high" | "medium" | "low";
}

export interface Intern {
  id: string | number;
  full_name?: string;
  email?: string;
  department?: string;
  projects_count?: number;
}

export interface InternDeatils {
  full_name?: string;
  email?: string;
  department?: string;
  position?: string;
  biography?: string;
  skills?: string[];
  mentor?: string;
  start_date?: string;
}


