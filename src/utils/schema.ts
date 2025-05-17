import * as Yup from "yup";

export const ProfileSchema = Yup.object().shape({
  full_name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long")
    .nullable(),
  position: Yup.string().max(100, "Position is too long").nullable(),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  department: Yup.string().max(100, "Department name is too long").nullable(),
  mentor: Yup.string().max(100, "Mentor name is too long").nullable(),
  start_date: Yup.date().nullable().typeError("Please enter a valid date"),
  skills: Yup.string().nullable(),
  biography: Yup.string()
    .max(1000, "Biography must be less than 1000 characters")
    .nullable(),
});
