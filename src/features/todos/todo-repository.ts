import { desc, eq } from "drizzle-orm";

import { getDatabase } from "@/db/client";
import { todos, type Todo } from "@/db/schema";

export async function listTodos(): Promise<Todo[]> {
  return getDatabase().select().from(todos).orderBy(desc(todos.createdAt));
}

export async function createTodo(title: string): Promise<void> {
  await getDatabase().insert(todos).values({ title });
}

export async function setTodoCompleted(
  id: string,
  completed: boolean,
): Promise<void> {
  await getDatabase()
    .update(todos)
    .set({ completed, updatedAt: new Date() })
    .where(eq(todos.id, id));
}

export async function deleteTodo(id: string): Promise<void> {
  await getDatabase().delete(todos).where(eq(todos.id, id));
}
