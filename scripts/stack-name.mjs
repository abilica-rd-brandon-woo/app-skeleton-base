import { createHash } from "node:crypto";
import { basename, resolve } from "node:path";

export function projectNameForPath(checkoutPath) {
  const absolutePath = resolve(checkoutPath);
  const slug =
    basename(absolutePath)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "") || "app";
  const pathHash = createHash("sha256")
    .update(absolutePath)
    .digest("hex")
    .slice(0, 12);

  return `${slug.slice(0, 50)}-${pathHash}`;
}
