import * as yup from "yup";

export const SignupYupValidation = yup.object({
  name: yup.string().required("name is required"),

  email: yup.string().email("invalid email").required("Email is required"),

  password: yup.string().required("Password is required"),
});

export const SigninYupValidation = yup.object({
  email: yup.string().email("invalid email").required("Email is required"),

  password: yup.string().required("Password is required"),
});


export const NewsYupValidation = yup.object({
  title: yup.string().required("title is required"),
  content: yup.string().required("content is required"),
  category: yup.string().required("category is required"),
  isPublished: yup.boolean().required(),
});