import API from "../api/axios";

export const loginUser = async (data: any) => {
  return await API.post("/auth/login", data);
};

export const registerUser = async (data: any) => {
  return await API.post("/auth/register", data);
};