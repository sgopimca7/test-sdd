import * as Yup from "yup";
import { AddUserSchema } from "../../../../../helpers/validation/Master/UserManagment/User/AddUserValidation";

export type AddUserType = Yup.InferType<ReturnType<typeof AddUserSchema>>;
