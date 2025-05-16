"use client";

import supabase from "@/lib/supabaseClient";
import useUser from "@/utils/hooks/useUser";

import { useCallback, useEffect, useState } from "react";
import { useDropzone, FileRejection } from "react-dropzone";
import { uploadFile } from "./uploadFile";
import { toast } from "sonner";

interface Props {
  onFileSelect?: (url: string | null) => void;
  url?: string;
  acceptedFileTypes?: Record<string, string[]>;
  maxSizeMB?: number;
}

const FileUpload: React.FC<Props> = ({
  onFileSelect,
  url,
  acceptedFileTypes = {
    "application/zip": [],
    "application/x-zip-compressed": [],
    "application/x-rar-compressed": [],
    "application/pdf": [],
    "application/msword": [],
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      [],
  },
  maxSizeMB = 10,
}) => {
  const [existingUrl, setExistingUrl] = useState<string | null>(url || null);
  const [isUploading, setIsUploading] = useState(false);
  const [rejectedFiles, setRejectedFiles] = useState<FileRejection[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const { user } = useUser();

  useEffect(() => {
    setExistingUrl(url || null);
  }, [url]);

  const handleUpload = async (selectedFile: File) => {
    setIsUploading(true);
    try {
      const { error, url } = await uploadFile(selectedFile);
      if (error) {
        handleRemoveFile();
      } else {
        setExistingUrl(null);
        onFileSelect?.(url as string);
        toast.success("File uploaded successfully!");
      }
    } finally {
      setIsUploading(false);
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[], rejections: FileRejection[]) => {
      if (acceptedFiles.length) {
        const selectedFile = acceptedFiles[0];
        setFile(selectedFile);
        setPreviewUrl(URL.createObjectURL(selectedFile));
        handleUpload(selectedFile);
      }

      if (rejections.length) {
        setRejectedFiles(rejections);
        const rejection = rejections[0];
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes,
    maxSize: 10 * 1024 * 1024,
    maxFiles: 1,
  });

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleRemoveFile = () => {
    if (file) {
      setFile(null);
      setPreviewUrl(null);

      if (user?.id) {
        const fileName = `${user.id}/-${file.name}`;
        supabase.storage.from("document").remove([`${fileName}`]);
      }
    }

    if (existingUrl) {
      setExistingUrl(null);
    }

    onFileSelect?.(null);
  };

  const getFileNameFromUrl = (fileUrl: string) => {
    if (!fileUrl) return "File";
    try {
      const url = new URL(fileUrl);
      const pathParts = url.pathname.split("/");
      return pathParts[pathParts.length - 1] || "File";
    } catch {
      return fileUrl.split("/").pop() || "File";
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " bytes";
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    else return (bytes / 1048576).toFixed(1) + " MB";
  };
  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center transition-colors hover:border-blue-300 hover:bg-blue-50"
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        <p className="text-blue-600 font-medium">Drop the file here ...</p>
      ) : isUploading ? (
        <div className="flex flex-col items-center justify-center">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-2"></div>
          <p className="text-gray-600">Uploading file...</p>
        </div>
      ) : previewUrl ? (
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center w-full">
            <div className="text-left">
              <p className="font-medium text-gray-800 truncate max-w-xs">
                {file?.name}
              </p>
              {file && (
                <p className="text-xs text-gray-500">
                  {formatFileSize(file.size)}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemoveFile}
            className="mt-3 text-sm text-red-600 hover:text-red-800 hover:underline focus:outline-none"
          >
            Remove file
          </button>
        </div>
      ) : existingUrl ? (
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center w-full">
            <div className="text-left">
              <p className="font-medium text-gray-800 truncate max-w-xs">
                {getFileNameFromUrl(existingUrl)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemoveFile}
            className="mt-3 text-sm text-red-600 hover:text-red-800 hover:underline focus:outline-none"
          >
            Remove file
          </button>
        </div>
      ) : (
        <div>
          <p className="text-gray-600 mb-2">
            Drag and drop a file here, or click to select
          </p>
          <p className="text-xs text-gray-500">
            Supported file types: ZIP, RAR, PDF, DOC, DOCX (Max: {maxSizeMB}MB)
          </p>
        </div>
      )}

      {rejectedFiles.length > 0 && (
        <div className="mt-2 text-red-600 text-sm">
          <p>
            {rejectedFiles[0].errors[0].code === "file-too-large"
              ? `File is too large. Maximum size: ${maxSizeMB}MB`
              : "File type not supported"}
          </p>
        </div>
      )}
    </div>
  );
};
export default FileUpload;
