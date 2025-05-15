"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import { ProfileSchema } from "../schema";
import { ProfileData } from "../type";
import React from "react";

interface EditProfileFormProps {
  profileData: ProfileData;
  onSubmit: (values: ProfileData) => Promise<void>;
  onCancel: () => void;
}

const EditProfileForm: React.FC<EditProfileFormProps> = ({
  onSubmit,
  onCancel,
  profileData,
}) => {
  // Ensure profileData is properly initialized
  const initialValues = {
    full_name: profileData.full_name || "",
    position: profileData.position || "",
    email: profileData.email || "",
    department: profileData.department || "",
    mentor: profileData.mentor || "",
    start_date: profileData.start_date || "",
    skills: Array.isArray(profileData.skills)
      ? profileData.skills.join(", ")
      : profileData.skills || "",
    biography: profileData.biography || "",
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200">
        Edit Your Profile
      </h1>

      <Formik
        initialValues={initialValues}
        validationSchema={ProfileSchema}
        onSubmit={async (values, { setSubmitting, setStatus }) => {
          try {
            // Make sure to include the email in the submission
            const formattedValues = {
              ...values,
              // Ensure email is included
              email: values.email || profileData.email,
              // Format skills array
              skills: values.skills
                ? values.skills
                    .split(",")
                    .map((skill: string): string => skill.trim())
                    .filter((skill: string) => skill !== "")
                : [],
            };

            await onSubmit(formattedValues);
            setStatus(null);
          } catch (err: any) {
            setStatus(err.message || "Failed to update profile");
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting, status, touched, errors }) => (
          <Form className="space-y-5">
            {status && (
              <div className="mb-4 p-4 bg-red-100 text-red-800 rounded-md border border-red-200">
                {status}
              </div>
            )}

            {/* Grid layout for desktop view */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="col-span-1">
                <label
                  htmlFor="full_name"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Full Name
                </label>
                <Field
                  type="text"
                  id="full_name"
                  name="full_name"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.full_name && errors.full_name
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter your full name"
                />
                <ErrorMessage
                  name="full_name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Position */}
              <div className="col-span-1">
                <label
                  htmlFor="position"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Position
                </label>
                <Field
                  type="text"
                  id="position"
                  name="position"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.position && errors.position
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter your job position"
                />
                <ErrorMessage
                  name="position"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Email - Hidden field to ensure it's always submitted */}
              <div className="col-span-1">
                <label
                  htmlFor="email"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Email (Default)
                </label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  className={`w-full p-3 border rounded-md bg-gray-50 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.email && errors.email
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Your email address"
                  readOnly
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Email is set from your account
                </p>
              </div>

              {/* Department */}
              <div className="col-span-1">
                <label
                  htmlFor="department"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Department
                </label>
                <Field
                  type="text"
                  id="department"
                  name="department"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.department && errors.department
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter your department"
                />
                <ErrorMessage
                  name="department"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Mentor */}
              <div className="col-span-1">
                <label
                  htmlFor="mentor"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Mentor
                </label>
                <Field
                  type="text"
                  id="mentor"
                  name="mentor"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.mentor && errors.mentor
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter your mentor's name"
                />
                <ErrorMessage
                  name="mentor"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Start Date */}
              <div className="col-span-1">
                <label
                  htmlFor="start_date"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Start Date
                </label>
                <Field
                  type="date"
                  id="start_date"
                  name="start_date"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.start_date && errors.start_date
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                />
                <ErrorMessage
                  name="start_date"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            </div>

            {/* Full width items */}
            <div className="mt-6">
              {/* Skills */}
              <div className="mb-5">
                <label
                  htmlFor="skills"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Skills
                </label>
                <Field
                  type="text"
                  id="skills"
                  name="skills"
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.skills && errors.skills
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Enter skills, separated by commas"
                />
                <ErrorMessage
                  name="skills"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Example: JavaScript, React, Node.js
                </p>
              </div>

              {/* Biography */}
              <div className="mb-5">
                <label
                  htmlFor="biography"
                  className="block mb-2 font-medium text-gray-700"
                >
                  Biography
                </label>
                <Field
                  as="textarea"
                  id="biography"
                  name="biography"
                  rows={5}
                  className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
                    touched.biography && errors.biography
                      ? "border-red-500 bg-red-50"
                      : "border-gray-300"
                  }`}
                  placeholder="Tell us about yourself..."
                />
                <ErrorMessage
                  name="biography"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 order-2 sm:order-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed order-1 sm:order-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Saving...
                  </span>
                ) : (
                  "Save Profile"
                )}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditProfileForm;
