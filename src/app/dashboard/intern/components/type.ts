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
  

export interface TaskData {
  task?: string[] | null;
} 