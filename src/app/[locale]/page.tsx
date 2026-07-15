import { ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AddTodoForm } from "@/features/todos/add-todo-form";
import { listTodos } from "@/features/todos/todo-repository";
import { TodoList } from "@/features/todos/todo-list";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

type TodoPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export default async function TodoPage({ params }: TodoPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, todos] = await Promise.all([getTranslations("Todo"), listTodos()]);
  const otherLocale = locale === "en" ? "ja" : "en";

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col justify-center px-5 py-12 sm:px-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold tracking-[0.24em] text-primary">
          {t("eyebrow")}
        </p>
        <Link
          href="/"
          locale={otherLocale}
          aria-label={t("languageLabel")}
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
        >
          {t("language")}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>

      <section className="mb-8 max-w-2xl">
        <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-xl text-pretty leading-7 text-muted-foreground">
          {t("description")}
        </p>
      </section>

      <Card className="border-white/60 bg-card/85 shadow-xl shadow-foreground/5 backdrop-blur">
        <CardHeader>
          <CardTitle>{t("list.heading")}</CardTitle>
          <CardDescription>
            {t("list.count", { count: todos.length })}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-7">
          <AddTodoForm
            labels={{
              label: t("form.label"),
              placeholder: t("form.placeholder"),
              submit: t("form.submit"),
              submitting: t("form.submitting"),
              required: t("form.required"),
              tooLong: t("form.tooLong"),
              unknown: t("form.unknown"),
            }}
          />
          <TodoList
            todos={todos}
            labels={{
              emptyTitle: t("list.emptyTitle"),
              emptyDescription: t("list.emptyDescription"),
              complete: (title) => t("list.complete", { title }),
              reopen: (title) => t("list.reopen", { title }),
              delete: (title) => t("list.delete", { title }),
            }}
          />
        </CardContent>
      </Card>
    </main>
  );
}
