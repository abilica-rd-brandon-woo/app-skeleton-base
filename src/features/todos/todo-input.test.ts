import { describe, expect, it } from "vitest";

import {
  parseTodoInput,
  TODO_TITLE_MAX_LENGTH,
  todoInputSchema,
} from "./todo-input";

describe("todo input", () => {
  it("trims and accepts a useful title", () => {
    expect(todoInputSchema.parse({ title: "  Ship the skeleton  " })).toEqual({
      title: "Ship the skeleton",
    });
  });

  it("rejects blank and overlong titles", () => {
    expect(parseTodoInput({ title: "   " })).toEqual({
      success: false,
      error: "required",
    });
    expect(
      parseTodoInput({ title: "x".repeat(TODO_TITLE_MAX_LENGTH + 1) }),
    ).toEqual({ success: false, error: "tooLong" });
  });
});
