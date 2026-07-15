import { describe, expect, it } from "vitest";

import { projectNameForPath } from "./stack-name.mjs";

describe("Compose project naming", () => {
  it("isolates checkouts even when their directory names match", () => {
    const first = projectNameForPath("/work/agent-a/app-skeleton-base");
    const second = projectNameForPath("/work/agent-b/app-skeleton-base");

    expect(first).not.toBe(second);
    expect(projectNameForPath("/work/agent-a/app-skeleton-base")).toBe(first);
  });

  it("produces a portable Compose project name", () => {
    const name = projectNameForPath("/Work/My Feature/@Todo App");

    expect(name).toMatch(/^[a-z0-9][a-z0-9_-]*$/);
    expect(name.length).toBeLessThanOrEqual(63);
  });
});
