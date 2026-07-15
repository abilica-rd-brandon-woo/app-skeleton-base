import { z } from "zod";

export const TODO_TITLE_MAX_LENGTH = 200;

export const todoInputSchema = z.object({
  title: z.string().trim().min(1).max(TODO_TITLE_MAX_LENGTH),
});

export type TodoInput = z.infer<typeof todoInputSchema>;
export type TodoInputError = "required" | "tooLong";

export type TodoInputResult =
  | { success: true; data: TodoInput }
  | { success: false; error: TodoInputError };

export function parseTodoInput(input: unknown): TodoInputResult {
  const parsed = todoInputSchema.safeParse(input);

  if (parsed.success) {
    return parsed;
  }

  return {
    success: false,
    error: parsed.error.issues.some((issue) => issue.code === "too_big")
      ? "tooLong"
      : "required",
  };
}
