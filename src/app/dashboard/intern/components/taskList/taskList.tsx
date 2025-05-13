// "use client";
// import { useState } from "react";
// import { CheckCircle, Circle, AlertCircle, Clock } from "lucide-react";
// import React from "react";
// export default function TaskList() {
//   const [tasks, setTasks] = useState([
//     {
//       id: 1,
//       title: "Complete frontend dashboard components",
//       description: "Implement the UI components for the intern dashboard using React and Tailwind CSS",
//       status: "in-progress",
//       priority: "high",
//       dueDate: "2025-05-10",
//     },
//     {
//       id: 2,
//       title: "Review CSS best practices documentation",
//       description: "Go through the company's CSS style guide and best practices documentation",
//       status: "completed",
//       priority: "medium",
//       dueDate: "2025-05-03",
//     },
//     {
//       id: 3,
//       title: "Set up local development environment",
//       description: "Configure local environment with all necessary tools and dependencies",
//       status: "completed",
//       priority: "high",
//       dueDate: "2025-05-01",
//     },
//     {
//       id: 4,
//       title: "Implement responsive design for mobile views",
//       description: "Ensure all components work well on mobile devices and small screens",
//       status: "pending",
//       priority: "medium",
//       dueDate: "2025-05-12",
//     },
//     {
//       id: 5,
//       title: "Weekly progress meeting with mentor",
//       description: "Prepare updates and questions for the weekly check-in with your mentor",
//       status: "pending",
//       priority: "low",
//       dueDate: "2025-05-08",
//     }
//   ]);

//   interface Task {
//     id: number;
//     title: string;
//     description: string;
//     status: "completed" | "in-progress" | "pending";
//     priority: "high" | "medium" | "low";
//     dueDate: string;
//   }

//   interface StatusIconProps {
//     status: "completed" | "in-progress" | "pending";
//   }

//   const getStatusIcon = (status: StatusIconProps["status"]): JSX.Element => {
//     switch(status) {
//       case "completed":
//         return <CheckCircle className="w-5 h-5 text-green-500" />;
//       case "in-progress":
//         return <Clock className="w-5 h-5 text-yellow-500" />;
//       default:
//         return <Circle className="w-5 h-5 text-gray-400" />;
//     }
//   };

//   const getPriorityBadge = (priority) => {
//     switch(priority) {
//       case "high":
//         return <span className="px-2 py-1 text-xs rounded-full bg-red-50 text-red-700">High</span>;
//       case "medium":
//         return <span className="px-2 py-1 text-xs rounded-full bg-yellow-50 text-yellow-700">Medium</span>;
//       default:
//         return <span className="px-2 py-1 text-xs rounded-full bg-blue-50 text-blue-700">Low</span>;
//     }
//   };

//   const toggleTaskStatus = (id) => {
//     setTasks(tasks.map(task => {
//       if (task.id === id) {
//         const newStatus = task.status === "completed" ? "pending" : "completed";
//         return { ...task, status: newStatus };
//       }
//       return task;
//     }));
//   };

//   const formatDate = (dateString) => {
//     const options = { month: 'short', day: 'numeric' };
//     return new Date(dateString).toLocaleDateString(undefined, options);
//   };

//   const isOverdue = (dateString, status) => {
//     return new Date(dateString) < new Date() && status !== "completed";
//   };

//   return (
//     <div className="space-y-4">
//       {tasks.map((task) => (
//         <div
//           key={task.id}
//           className={`p-4 rounded-lg border ${
//             task.status === "completed" ? "border-gray-100 bg-gray-50" : "border-gray-200 bg-white"
//           } hover:shadow-sm transition-shadow`}
//         >
//           <div className="flex items-start gap-3">
//             <button
//               onClick={() => toggleTaskStatus(task.id)}
//               className="mt-1 flex-shrink-0"
//             >
//               {getStatusIcon(task.status)}
//             </button>

//             <div className="flex-grow min-w-0">
//               <div className="flex items-center justify-between mb-1">
//                 <h3 className={`font-medium ${
//                   task.status === "completed" ? "text-gray-500 line-through" : "text-gray-800"
//                 }`}>
//                   {task.title}
//                 </h3>
//                 {getPriorityBadge(task.priority)}
//               </div>

//               <p className={`text-sm ${
//                 task.status === "completed" ? "text-gray-400" : "text-gray-600"
//               }`}>
//                 {task.description}
//               </p>

//               <div className="mt-2 flex items-center justify-between">
//                 <div className={`text-xs flex items-center ${
//                   isOverdue(task.dueDate, task.status)
//                     ? "text-red-600"
//                     : task.status === "completed" ? "text-gray-400" : "text-gray-500"
//                 }`}>
//                   {isOverdue(task.dueDate, task.status) && (
//                     <AlertCircle className="w-3 h-3 mr-1" />
//                   )}
//                   Due {formatDate(task.dueDate)}
//                 </div>

//                 <div className="flex space-x-2">
//                   <button className="text-xs text-blue-600 hover:text-blue-800">
//                     Edit
//                   </button>
//                   <button className="text-xs text-gray-500 hover:text-gray-700">
//                     Details
//                   </button>
//                 </div>
//                 </div>
//                 </div>
//             </div>
//         </div>
//       ))}
//     </div>
//   );
// }

"use client"

import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";
import { useEffect, useState,useRef } from "react";
import { TaskData as TaskType } from "../type";
import { FormikProps } from "formik";
import { toast } from "sonner";



type FormValues = {
  title: string;
  description: string;
  status: string;
  priority: string;
  due_Date: string;
  task: any[];

}

const TaskList = () => {
  const { user: authUser } = useUser();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // const [taskData, setTaskData] = useState<TaskData | null>(null);
  const [dbData, setDbData] = useState<Partial<TaskType>>();
  const formikRef = useRef<FormikProps<FormValues>>(null);
   const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);


  useEffect(() => {
    async function fetchTask() {
        if (!authUser?.id) {
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .eq("id", authUser?.id)
          .single();

        if (error) throw error;
        // setTaskData(data);
        setError(null);
      } catch (err) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchTask();
  }, [authUser]);

  useEffect(() => {
    if(dbData && formikRef.current) {
      formikRef.current.setValues({
        title: dbData.title || "",
        description: dbData.description || "",
        status: dbData.status || "",
        priority: dbData.priority || "",
        due_Date: dbData.due_Date || "",
        task: dbData.task || []
      });
    }
  }, [dbData]);

  useEffect(() => {
    if (hasUnsavedChanges){
      const reminder = setTimeout(() => {
        toast.info("Don't forget to save your changes using the 'Save All Entries' button!");
    }, 2000);

    return () => clearTimeout(reminder);
  }
  }, [hasUnsavedChanges]);

  const handleSubmit = async (values: FormValues) => {
    const dbValues = {
      
    }
  }
};

export default TaskList;
