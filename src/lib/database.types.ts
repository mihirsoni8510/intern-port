// lib/database.types.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          created_at: string;
          role:string;
        };
        Insert: {
          id?: string;
          email: string;
          created_at?: string;
          role:string;
        };
        Update: {
          id?: string;
          email?: string;
          created_at?: string;
          role:string;
        };
      };
      // Add other tables here
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}
