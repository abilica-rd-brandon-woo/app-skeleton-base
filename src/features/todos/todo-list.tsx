import type { Todo } from "@/db/schema";
import { cn } from "@/lib/utils";

import { deleteTodoAction, toggleTodoAction } from "./actions";
import { TodoSubmitButton } from "./todo-submit-button";

type TodoListProps = {
  todos: Todo[];
  labels: {
    emptyTitle: string;
    emptyDescription: string;
    complete: (title: string) => string;
    reopen: (title: string) => string;
    delete: (title: string) => string;
  };
};

export function TodoList({ todos, labels }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed bg-muted/40 px-6 py-12 text-center">
        <p className="font-medium">{labels.emptyTitle}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {labels.emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
        >
          <form action={toggleTodoAction.bind(null, todo.id, !todo.completed)}>
            <TodoSubmitButton
              action={todo.completed ? "reopen" : "complete"}
              label={
                todo.completed
                  ? labels.reopen(todo.title)
                  : labels.complete(todo.title)
              }
            />
          </form>
          <span
            className={cn(
              "min-w-0 flex-1 break-words text-sm font-medium",
              todo.completed && "text-muted-foreground line-through",
            )}
          >
            {todo.title}
          </span>
          <form action={deleteTodoAction.bind(null, todo.id)}>
            <TodoSubmitButton
              action="delete"
              label={labels.delete(todo.title)}
            />
          </form>
        </li>
      ))}
    </ul>
  );
}
