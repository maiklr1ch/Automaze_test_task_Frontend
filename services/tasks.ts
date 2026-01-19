import { axiosInstance } from "./instance"
import { ApiRoutes } from "./constants";
import { Task } from "../@types/task";

export const add = async (body: Omit<Task, "id">): Promise<Task[]> => {
  await axiosInstance.post<Task[]>(ApiRoutes.TASKS, body);
  return fetchAll();
}

export const update = async (id: string, body: Omit<Task, "id">): Promise<Task[]> => {
  await axiosInstance.put<void>(ApiRoutes.MANAGE_TASK + id, body);
  return fetchAll();
}

export const remove = async (id: string): Promise<Task[]> => {
  await axiosInstance.delete<Task[]>(ApiRoutes.MANAGE_TASK + id);
  return fetchAll();
}

export const fetchAll = async (): Promise<Task[]> => {
  const data = (await axiosInstance.get<Task[]>(ApiRoutes.TASKS)).data
  data.map(task => task.dueDate = new Date(task.dueDate))
  return data;
}