import * as Yup from "yup";
import { ValidationMessages } from "../ValidationMessages";

const userDetailsSchema = Yup.object({
  firstName: Yup.string().required(ValidationMessages.required),
  lastName: Yup.string().notRequired(),
  emailAddress: Yup.string()
    .required(ValidationMessages.required)
    .email(ValidationMessages.invalidEmail),
  userRole: Yup.string().required(ValidationMessages.required),
  homeBranch: Yup.string().required(ValidationMessages.required),
  manager: Yup.string().notRequired(),
});

export const AddUserSchema = () =>
  Yup.lazy(() =>
    Yup.object({
      userDetails: userDetailsSchema,
    }),
  );
