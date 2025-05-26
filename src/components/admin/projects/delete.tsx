import { Project } from "@/utils/type";
import React from "react";

interface DeleteModalProps {
  project: Project | null;
  onConfirm: (project: Project) => void;
  onCancel: () => void;
  submitting: boolean;
}

const DeleteModal = ({ 
  project, 
  onConfirm, 
  onCancel, 
  submitting 
}: DeleteModalProps) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Delete Project
        </h3>
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete "{project.project_name}"? 
          This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-200"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(project)}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400 transition duration-200"
            disabled={submitting}
          >
            {submitting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;