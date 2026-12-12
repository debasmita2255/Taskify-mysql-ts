import type { Dispatch, SetStateAction } from "react";

export type TaskPriority = "low" | "medium" | "high";

export type TaskStatus = "yetToStart" | "inProgress" | "completed";

export interface User {
  id: number;
  username: string;
  email: string;
  created_at?: string;
}

export interface Task {
  id: number;
  user_id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  created_at?: string;
  updated_at?: string;
}

export interface GroupedTasks {
  yetToStart: Task[];
  inProgress: Task[];
  completed: Task[];
}

export interface TaskFormValues {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
}

export interface ApiSuccessResponse {
  success: string;
}

export interface ApiErrorResponse {
  error?: string;
  message?: string;
}

export interface UserDetailsResponse {
  success: string;
  tasks: GroupedTasks;
}

export interface TaskDetailsResponse {
  taskDetails: Task;
}

export interface TaskColumnProps {
  setShowEditModal: Dispatch<SetStateAction<boolean>>;
  setEditTaskData: Dispatch<SetStateAction<Task | undefined>>;
  tasks: Task[];
}
