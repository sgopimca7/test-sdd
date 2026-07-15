import type { AddUserType } from "../types/Master/User-Managment/User/AddUser/AddUserInterface";
import api from "./base/BaseService";

export const FetchUser = async () => {
  const response = await api.get("/User");
  return response.data;
};

export const updateUserStatus = async (id: number, isActive: boolean) => {
  const response = await api.patch(`/user/${id}/status`, null, {
    params: { isActive },
  });
  return response.data;
};

export const CreateUser = async (data: AddUserType) => {
  const response = await api.post("/AddUser", data);
  return response.data;
};

export const Role = async () => {
  const response = await api.get("/Role");
  return response.data;
};
export const Branch = async () => {
  const response = await api.get("/Branch");
  return response.data;
};
