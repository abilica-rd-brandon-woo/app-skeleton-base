"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { initialTodoActionState, type TodoActionError } from "./action-state";
import { createTodoAction } from "./actions";
import { parseTodoInput, todoInputSchema, type TodoInput } from "./todo-input";

type AddTodoFormProps = {
  labels: {
    label: string;
    placeholder: string;
    submit: string;
    submitting: string;
    required: string;
    tooLong: string;
    unknown: string;
  };
};

export function AddTodoForm({ labels }: AddTodoFormProps) {
  const [state, dispatch, pending] = useActionState(
    createTodoAction,
    initialTodoActionState,
  );
  const lastResetSubmission = useRef(0);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<TodoInput>({
    resolver: zodResolver(todoInputSchema),
    defaultValues: { title: "" },
  });

  useEffect(() => {
    if (
      state.status === "success" &&
      state.submissionId > lastResetSubmission.current
    ) {
      reset();
      lastResetSubmission.current = state.submissionId;
    }
  }, [reset, state]);

  const clientValidation = errors.title
    ? parseTodoInput({ title: getValues("title") })
    : undefined;
  const clientError: TodoActionError | undefined =
    clientValidation && !clientValidation.success
      ? clientValidation.error
      : undefined;
  const error =
    clientError ?? (state.status === "error" ? state.error : undefined);

  return (
    <form
      className="grid gap-3 sm:grid-cols-[1fr_auto]"
      onSubmit={handleSubmit((values) => {
        startTransition(() => dispatch(values));
      })}
    >
      <div className="space-y-2">
        <label className="sr-only" htmlFor="todo-title">
          {labels.label}
        </label>
        <Input
          id="todo-title"
          placeholder={labels.placeholder}
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "todo-title-error" : undefined}
          {...register("title")}
        />
        {error ? (
          <p id="todo-title-error" className="text-sm text-destructive">
            {labels[error]}
          </p>
        ) : null}
      </div>
      <Button className="h-10" type="submit" disabled={pending}>
        <Plus aria-hidden="true" />
        {pending ? labels.submitting : labels.submit}
      </Button>
    </form>
  );
}
