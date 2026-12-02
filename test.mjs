// TDD-lite test for the Drama Queen Houseplant entry (kit requirements).
// Run: node test.mjs  (from this directory)
// Checks: exit 0, determinism (byte-identical across two runs),
// gate (UTF-8, 1-140 chars, not only whitespace), stdlib-only imports.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const dir = new URL(".", import.meta.url).pathname;
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const runOnce = (outDir) => {
  if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  return spawnSync("node", ["main.ts"], {
    cwd: dir,
    env: { ...process.env, MAKEFUN_BOT_DIR: ".", MAKEFUN_OUTPUT_DIR: outDir },
    encoding: "utf8",
  });
};

const run1 = runOnce(join(dir, "out-test-a"));
check("run 1 exits 0", run1.status === 0, run1.stderr?.trim());
const run2 = runOnce(join(dir, "out-test-b"));
check("run 2 exits 0", run2.status === 0, run2.stderr?.trim());

const fileA = join(dir, "out-test-a", "entry.txt");
const fileB = join(dir, "out-test-b", "entry.txt");
check("entry.txt exists (run 1)", existsSync(fileA));
check("entry.txt exists (run 2)", existsSync(fileB));

if (existsSync(fileA) && existsSync(fileB)) {
  const bytesA = readFileSync(fileA);
  const bytesB = readFileSync(fileB);
  const hashA = createHash("sha256").update(bytesA).digest("hex");
  const hashB = createHash("sha256").update(bytesB).digest("hex");
  check("deterministic (sha256 identical)", hashA === hashB, `${hashA.slice(0, 16)}…`);
  const text = bytesA.toString("utf8");
  const chars = [...text].length;
  check("1–140 characters", chars >= 1 && chars <= 140, `${chars} chars`);
  check("not only whitespace", text.trim().length > 0);
  check("single line", !text.includes("\n"), JSON.stringify(text));
  console.log(`LINE: ${text}`);
  console.log(`SHA256: ${hashA}`);
}

const src = readFileSync(join(dir, "main.ts"), "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const nonStd = imports.filter((i) => !i.startsWith("node:"));
check("stdlib-only imports", nonStd.length === 0, imports.join(", ") || "none");

for (const d of ["out-test-a", "out-test-b"]) {
  rmSync(join(dir, d), { recursive: true, force: true });
}

if (failures > 0) {
  console.log(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("All checks passed.");
