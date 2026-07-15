"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { TodoActionState } from "./action-state";
import { parseTodoInput } from "./todo-input";
import { createTodo, deleteTodo, setTodoCompleted } from "./todo-repository";

const todoIdSchema = z.uuid();

export async function createTodoAction(
  previousState: TodoActionState,
  input: unknown,
): Promise<TodoActionState> {
  const parsed = parseTodoInput(input);
  const submissionId = previousState.submissionId + 1;

  if (!parsed.success) {
    return {
      status: "error",
      error: parsed.error,
      submissionId,
    };
  }

  try {
    await createTodo(parsed.data.title);
    revalidatePath("/", "layout");

    return { status: "success", submissionId };
  } catch (error) {
    console.error("Failed to create todo", error);
    return { status: "error", error: "unknown", submissionId };
  }
}

export async function toggleTodoAction(
  id: string,
  completed: boolean,
): Promise<void> {
  const parsedId = todoIdSchema.parse(id);
  await setTodoCompleted(parsedId, completed);
  revalidatePath("/", "layout");
}

export async function deleteTodoAction(id: string): Promise<void> {
  const parsedId = todoIdSchema.parse(id);
  await deleteTodo(parsedId);
  revalidatePath("/", "layout");
}
