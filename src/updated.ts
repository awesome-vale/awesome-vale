import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

// The date of the last commit that changed one of the files, or their newest change on disk before the first commit.
export function lastUpdated(...files: [string, ...string[]]): Date {
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (date) return new Date(date);
  } catch {
    // Not a git checkout, or no commits yet.
  }
  return new Date(Math.max(...files.map((file) => statSync(file).mtimeMs)));
}
