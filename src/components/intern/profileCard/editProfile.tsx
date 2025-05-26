"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";

import React, { useState } from "react";
import {
  UserIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  CalendarIcon,
  EnvelopeIcon,
  TagIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { ProfileData } from "@/utils/type";
import { ProfileSchema } from "@/utils/schema";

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
  const [isLoading, setIsLoading] = useState(false);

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

  // Get initials for the avatar
  const getInitials = () => {
    if (!initialValues.full_name) return "?";
    return initialValues.full_name
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  // Generate random background color based on name
  const getAvatarBg = () => {
    const colors = [
      "bg-blue-500",
      "bg-emerald-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-amber-500",
      "bg-indigo-500",
    ];

    if (!initialValues.full_name) return colors[0];
    const nameSum = initialValues.full_name
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[nameSum % colors.length];
  };

  return (
    <div className="max-w-4xl mx-auto bg-gray-50 rounded-xl ">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Header Banner */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Form Content */}
        <div className="relative px-6 pt-16 pb-8">
          {/* Avatar */}
          <div className="absolute -top-16 left-6 flex justify-center">
            <div
              className={`h-32 w-32 rounded-full flex items-center justify-center text-3xl font-bold text-white ${getAvatarBg()} border-4 border-white shadow-lg`}
            >
              {getInitials()}
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-200">
            Edit Your Profile
          </h1>

          <Formik
            initialValues={initialValues}
            validationSchema={ProfileSchema}
            onSubmit={async (values, { setSubmitting, setStatus }) => {
              setIsLoading(true);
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
                setIsLoading(false);
              }
            }}
          >
            {({ isSubmitting, status, touched, errors }) => (
              <Form className="space-y-8">
                {status && (
                  <div className="mb-4 p-4 bg-red-50 text-red-800 rounded-lg border border-red-200 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-red-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {status}
                  </div>
                )}

                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">
                      Personal Information
                    </h2>
                  </div>

                  <div className="p-6">
                    {/* Grid layout for desktop view */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <FormField
                        label="Full Name"
                        name="full_name"
                        icon={<UserIcon className="h-5 w-5 text-gray-500" />}
                        touched={touched.full_name}
                        error={errors.full_name}
                        placeholder="Enter your full name"
                      />

                      {/* Position */}
                      <FormField
                        label="Position"
                        name="position"
                        icon={
                          <BriefcaseIcon className="h-5 w-5 text-gray-500" />
                        }
                        touched={touched.position}
                        error={errors.position}
                        placeholder="Enter your job position"
                      />

                      {/* Email - Hidden field to ensure it's always submitted */}
                      <FormField
                        label="Email (Default)"
                        name="email"
                        type="email"
                        icon={
                          <EnvelopeIcon className="h-5 w-5 text-gray-500" />
                        }
                        touched={touched.email}
                        error={errors.email}
                        placeholder="Your email address"
                        readonly={true}
                        helpText="Email is set from your account"
                      />

                      {/* Department */}
                      <FormField
                        label="Department"
                        name="department"
                        icon={
                          <BuildingOfficeIcon className="h-5 w-5 text-gray-500" />
                        }
                        touched={touched.department}
                        error={errors.department}
                        placeholder="Enter your department"
                      />

                      {/* Mentor */}
                      <FormField
                        label="Mentor"
                        name="mentor"
                        icon={
                          <AcademicCapIcon className="h-5 w-5 text-gray-500" />
                        }
                        touched={touched.mentor}
                        error={errors.mentor}
                        placeholder="Enter your mentor's name"
                      />

                      {/* Start Date */}
                      <FormField
                        label="Start Date"
                        name="start_date"
                        type="date"
                        icon={
                          <CalendarIcon className="h-5 w-5 text-gray-500" />
                        }
                        touched={touched.start_date}
                        error={errors.start_date}
                      />
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">
                      Skills & Expertise
                    </h2>
                  </div>

                  <div className="p-6">
                    <div className="mb-1 flex items-center">
                      <TagIcon className="h-5 w-5 text-gray-500 mr-2" />
                      <label
                        htmlFor="skills"
                        className="block font-medium text-gray-700"
                      >
                        Skills
                      </label>
                    </div>
                    <Field
                      type="text"
                      id="skills"
                      name="skills"
                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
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
                </div>

                {/* Biography */}
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800">
                      Biography
                    </h2>
                  </div>

                  <div className="p-6">
                    <div className="mb-1 flex items-center">
                      <DocumentTextIcon className="h-5 w-5 text-gray-500 mr-2" />
                      <label
                        htmlFor="biography"
                        className="block font-medium text-gray-700"
                      >
                        Biography
                      </label>
                    </div>
                    <Field
                      as="textarea"
                      id="biography"
                      name="biography"
                      rows={5}
                      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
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
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 order-2 sm:order-1 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed order-1 sm:order-2 font-medium flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin h-5 w-5 text-white"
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
                        <span>Saving Profile...</span>
                      </>
                    ) : (
                      <>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>Save Profile</span>
                      </>
                    )}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  icon?: React.ReactNode;
  touched?: boolean;
  error?: string;
  placeholder?: string;
  readonly?: boolean;
  helpText?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = "text",
  icon,
  touched,
  error,
  placeholder,
  readonly = false,
  helpText,
}) => (
  <div>
    <div className="mb-1 flex items-center">
      {icon && <span className="mr-2">{icon}</span>}
      <label htmlFor={name} className="block font-medium text-gray-700">
        {label}
      </label>
    </div>
    <Field
      type={type}
      id={name}
      name={name}
      readOnly={readonly}
      className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all ${
        touched && error
          ? "border-red-500 bg-red-50"
          : readonly
          ? "border-gray-200 bg-gray-50 text-gray-500"
          : "border-gray-300"
      }`}
      placeholder={placeholder}
    />
    <ErrorMessage
      name={name}
      component="div"
      className="text-red-500 text-sm mt-1"
    />
    {helpText && <p className="text-sm text-gray-500 mt-1">{helpText}</p>}
  </div>
);

export default EditProfileForm;
