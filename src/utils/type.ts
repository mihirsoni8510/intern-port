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

export type Task = {
  id: string;
  projectName: string;
  description?: string;
  duration: string;
  status: string;
  priority: string;
  startDate: string;
  endDate?: string;
  technologies?: string[];
  zipFileUrl?: string;
};

export type ProjectDeatils = {
  id: string;
  task: Task[];
};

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

export interface Project {
  id: string;
  project_name: string;
  description: string;
  start_date: string;
  duration: number;
  priority: string;
  assignee: string[];
}
