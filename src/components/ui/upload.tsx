// "use client";

// import supabase from "@/lib/supabaseClient";
// import useUser from "@/utils/hooks/useUser";

// import { useCallback, useEffect, useState } from "react";
// import { useDropzone, FileRejection } from "react-dropzone";
// import { uploadFile } from "./uploadFile";


// interface Props {
//   onFileSelect?: (url: string | null) => void;
//   url?:string;
// }

// const FileUpload: React.FC<Props> = ({ onFileSelect, url }) => {
//   const [existingUrl, setExistingUrl] = useState<string | null>(url || null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [rejectedFiles, setRejectedFiles] = useState<FileRejection[]>([]);
//   const [previewUrl, setPreviewUrl] = useState<string | null>(null);
//   const [file, setFile] = useState<File | null>(null);
//   const { user } = useUser();
//   useEffect(() => {
//     setExistingUrl(url || null);
//   }, [url]);

//   const handleUpload = async (selectedFile: File) => {
//     setIsUploading(true);
//     try {
//       const { error, url } = await uploadFile(selectedFile);
//       if (error) {
//         handleRemoveFile();
//       } else {
//         setExistingUrl(null); 
//         onFileSelect?.(url as string);
//       }
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const onDrop = useCallback(
//     (acceptedFiles: File[], rejections: FileRejection[]) => {
//        if (acceptedFiles.length) {
//         const selectedFile = acceptedFiles[0];
//         setFile(selectedFile);
//         setPreviewUrl(URL.createObjectURL(selectedFile));
//         handleUpload(selectedFile);
//        } 

//        if (rejections.length) {
//         setRejectedFiles(rejections);
//        }
//     },
//     [handleUpload]
//   );

//     const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: { "file/*": [] },
//     maxSize: 10 * 1024 ,
//     maxFiles: 1,
//   });

//     useEffect(() => {
//     return () => {
//       if (previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [previewUrl]);

//   const handleRemoveFile = () => {
//     if (file) {
//       setFile(null);
//       setPreviewUrl(null);

//       if (user?.id) {
//         const fileName = `${user.id}/-${file.name}`;
//         supabase.storage.from("document").remove([`${fileName}`]);
//       }
//     }

//     if (existingUrl) {
//         setExistingUrl(null);
//     }

//     onFileSelect?.(null);
//   };
// };

// export default FileUpload;
