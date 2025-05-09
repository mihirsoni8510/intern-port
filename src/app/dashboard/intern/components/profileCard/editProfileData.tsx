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
    email: profileData.email || "", // Ensure email is properly initialized
    department: profileData.department || "",
    mentor: profileData.mentor || "",
    start_date: profileData.start_date || "",
    skills: Array.isArray(profileData.skills)
      ? profileData.skills.join(", ")
      : profileData.skills || "",
    biography: profileData.biography || "",
  };

  return (
    <div>
      <h1>Edit Your Profile</h1>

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
          <Form className="space-y-6">
            {status && (
              <div className="mb-4 p-4 bg-red-100 text-red-800 rounded">
                {status}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label htmlFor="full_name" className="block mb-2 font-medium">
                Full Name
              </label>
              <Field
                type="text"
                id="full_name"
                name="full_name"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.full_name && errors.full_name ? "border-red-500" : ""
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
            <div>
              <label htmlFor="position" className="block mb-2 font-medium">
                Position
              </label>
              <Field
                type="text"
                id="position"
                name="position"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.position && errors.position ? "border-red-500" : ""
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
            <div>
              <label htmlFor="email" className="block mb-2 font-medium">
                Email (Default)
              </label>
              <Field
                type="email"
                id="email"
                name="email"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 bg-gray-100 ${
                  touched.email && errors.email ? "border-red-500" : ""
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
            <div>
              <label htmlFor="department" className="block mb-2 font-medium">
                Department
              </label>
              <Field
                type="text"
                id="department"
                name="department"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.department && errors.department
                    ? "border-red-500"
                    : ""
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
            <div>
              <label htmlFor="mentor" className="block mb-2 font-medium">
                Mentor
              </label>
              <Field
                type="text"
                id="mentor"
                name="mentor"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.mentor && errors.mentor ? "border-red-500" : ""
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
            <div>
              <label htmlFor="start_date" className="block mb-2 font-medium">
                Start Date
              </label>
              <Field
                type="date"
                id="start_date"
                name="start_date"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.start_date && errors.start_date
                    ? "border-red-500"
                    : ""
                }`}
              />
              <ErrorMessage
                name="start_date"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Skills */}
            <div>
              <label htmlFor="skills" className="block mb-2 font-medium">
                Skills
              </label>
              <Field
                type="text"
                id="skills"
                name="skills"
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.skills && errors.skills ? "border-red-500" : ""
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
            <div>
              <label htmlFor="biography" className="block mb-2 font-medium">
                Biography
              </label>
              <Field
                as="textarea"
                id="biography"
                name="biography"
                rows={5}
                className={`w-full p-3 border rounded focus:ring focus:ring-blue-300 ${
                  touched.biography && errors.biography ? "border-red-500" : ""
                }`}
                placeholder="Tell us about yourself..."
              />
              <ErrorMessage
                name="biography"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2 mr-4 border border-gray-300 rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-400"
              >
                {isSubmitting ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditProfileForm;