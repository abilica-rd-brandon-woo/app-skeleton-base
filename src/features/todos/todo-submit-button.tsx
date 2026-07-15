"use client";

import { Check, RotateCcw, Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

type TodoSubmitButtonProps = {
  action: "complete" | "reopen" | "delete";
  label: string;
};

const actionPresentation = {
  complete: { Icon: Check, variant: "outline" as const, className: "" },
  reopen: { Icon: RotateCcw, variant: "outline" as const, className: "" },
  delete: {
    Icon: Trash2,
    variant: "ghost" as const,
    className: "text-muted-foreground hover:text-destructive",
  },
};

export function TodoSubmitButton({ action, label }: TodoSubmitButtonProps) {
  const { pending } = useFormStatus();
  const { Icon, variant, className } = actionPresentation[action];

  return (
    <Button
      type="submit"
      variant={variant}
      size="icon"
      aria-label={label}
      title={label}
      disabled={pending}
      className={className}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
