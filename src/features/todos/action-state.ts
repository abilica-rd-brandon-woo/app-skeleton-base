import type { TodoInputError } from "./todo-input";

export type TodoActionError = TodoInputError | "unknown";

export type TodoActionState = {
  status: "idle" | "success" | "error";
  error?: TodoActionError;
  submissionId: number;
};

export const initialTodoActionState: TodoActionState = {
  status: "idle",
  submissionId: 0,
};
