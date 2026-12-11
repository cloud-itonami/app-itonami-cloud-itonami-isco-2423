import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDir = import.meta.dirname;
const defaultRepoRoot = resolve(scriptsDir, "..");

const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  ".agent-output",
  ".cpcache",
  "dist",
  "target",
]);

const SKIP_REL_PREFIXES = ["osdk/sdk/dist/", "app/dist/", "app/src-tauri/target/"];

const FORBIDDEN_LEGACY_PM_RE = new RegExp(`\\b(?:${"np"}m|${"np"}x|${"ya"}rn)\\s+`, "i");

export const REQUIRED_OSDK_FILES = [
  "osdk/constants.mts",
  "osdk/ontology.mts",
  "osdk/generate-sdk.mts",
  "osdk/runtime.mts",
  "osdk/cli.mts",
  "osdk/runtime.test.mts",
  "osdk/ontology.json",
  "osdk/ontology-metadata.json",
  "osdk/sdk-manifest.json",
  "osdk/sdk/index.ts",
] as const;

export const REQUIRED_APP_FILES = [
  "app/package.json",
  "app/scripts/android-apk.mts",
  "app/scripts/android-manifest.mts",
  "app/scripts/build.mts",
  "app/scripts/console.mts",
  "app/scripts/edn.mts",
  "app/scripts/icon.mts",
  "app/scripts/identity.mts",
  "app/scripts/scaffold.mts",
  "app/test/android-manifest.test.mts",
  "app/test/attribution.test.mts",
  "app/test/build.test.mts",
  "app/test/cargo-lock.test.mts",
  "app/test/console.test.mts",
  "app/test/identity.test.mts",
  "app/test/layout.test.mts",
  "app/test/profile.test.mts",
  "app/test/release-source.test.mts",
  "app/test/scaffold.test.mts",
  "app/test/view.test.mts",
] as const;

export interface HygieneReport {
  readonly ok: boolean;
  readonly repoRoot: string;
  readonly checkedViaGitLsFiles: boolean;
  readonly trackedFileCount: number;
  readonly shellScripts: string[];
  readonly mjsFiles: string[];
  readonly forbiddenLockfiles: string[];
  readonly legacyPmCommandHits: string[];
  readonly missingRequiredFiles: string[];
  readonly packageManager: string;
  readonly nodeEngine: string;
  readonly errors: string[];
}

export interface HygieneOptions {
  readonly repoRoot?: string;
}

function listTrackedFiles(repoRoot: string): string[] | null {
  try {
    const out = execFileSync("git", ["-C", repoRoot, "ls-files", "-z"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return out
      .split("\0")
      .map((entry) => entry.replaceAll("\\", "/"))
      .filter((entry) => entry.length > 0);
  } catch {
    return null;
  }
}

export async function runHygieneCheck(options: HygieneOptions = {}): Promise<HygieneReport> {
  const repoRoot = options.repoRoot ?? defaultRepoRoot;
  const shellScripts = new Set<string>();
  const mjsFiles = new Set<string>();
  const forbiddenLockfiles = new Set<string>();
  const legacyPmCommandHits: string[] = [];

  const trackedFiles = listTrackedFiles(repoRoot);
  if (trackedFiles) {
    for (const rel of trackedFiles) {
      if (rel.endsWith(".sh")) shellScripts.add(rel);
      if (rel.endsWith(`.${"m"}js`)) mjsFiles.add(rel);
      const base = rel.split("/").pop() ?? rel;
      if (base === "package-lock.json" || base === "yarn.lock") {
        forbiddenLockfiles.add(rel);
      }
    }
  }

  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = join(dir, entry.name);
      const rel = full.slice(repoRoot.length + 1).replaceAll("\\", "/");
      if (
        SKIP_REL_PREFIXES.some(
          (prefix) => rel === prefix.slice(0, -1) || rel.startsWith(prefix),
        )
      ) {
        continue;
      }
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile()) {
        if (entry.name.endsWith(".sh")) shellScripts.add(rel);
        if (entry.name.endsWith(`.${"m"}js`)) mjsFiles.add(rel);
        if (entry.name === "package-lock.json" || entry.name === "yarn.lock") {
          forbiddenLockfiles.add(rel);
        }

        const isCheckedSurface =
          rel === "package.json" ||
          rel === "app/package.json" ||
          rel === ".github/workflows/app.yml" ||
          rel === ".github/workflows/app-host.yml" ||
          rel === "scripts/check-hygiene.mts" ||
          (rel.startsWith("osdk/") && rel.endsWith(".mts")) ||
          (rel.startsWith("app/scripts/") && rel.endsWith(".mts"));
        if (isCheckedSurface) {
          const text = await readFile(full, "utf8");
          if (FORBIDDEN_LEGACY_PM_RE.test(text)) {
            legacyPmCommandHits.push(rel);
          }
        }
      }
    }
  }

  await walk(repoRoot);

  const missingRequiredFiles: string[] = [];
  for (const rel of [...REQUIRED_OSDK_FILES, ...REQUIRED_APP_FILES]) {
    if (!existsSync(join(repoRoot, rel))) {
      missingRequiredFiles.push(rel);
    }
  }

  const rootPkg = JSON.parse(await readFile(join(repoRoot, "package.json"), "utf8")) as {
    packageManager?: string;
    engines?: { node?: string };
  };
  const packageManager = String(rootPkg.packageManager ?? "");
  const nodeEngine = String(rootPkg.engines?.node ?? "");

  const shellList = [...shellScripts].sort();
  const mjsList = [...mjsFiles].sort();
  const lockList = [...forbiddenLockfiles].sort();
  legacyPmCommandHits.sort();
  missingRequiredFiles.sort();

  const errors: string[] = [];
  if (shellList.length > 0) {
    errors.push(`Forbidden .sh files found: ${shellList.join(", ")}`);
  }
  if (mjsList.length > 0) {
    errors.push(`Forbidden .mjs files found: ${mjsList.join(", ")}`);
  }
  if (lockList.length > 0) {
    errors.push(`Forbidden lockfiles found: ${lockList.join(", ")}`);
  }
  if (legacyPmCommandHits.length > 0) {
    errors.push(
      `Forbidden legacy-pm command references found in: ${legacyPmCommandHits.join(", ")}`,
    );
  }
  if (missingRequiredFiles.length > 0) {
    errors.push(`Missing required OSDK/app files: ${missingRequiredFiles.join(", ")}`);
  }
  if (packageManager !== "pnpm@10.17.1") {
    errors.push(
      `Root package.json packageManager must be "pnpm@10.17.1" (got "${packageManager}")`,
    );
  }
  if (!nodeEngine.includes(">=24")) {
    errors.push(`Root package.json engines.node must enforce >=24.0.0 (got "${nodeEngine}")`);
  }

  return {
    ok: errors.length === 0,
    repoRoot,
    checkedViaGitLsFiles: trackedFiles !== null,
    trackedFileCount: trackedFiles?.length ?? 0,
    shellScripts: shellList,
    mjsFiles: mjsList,
    forbiddenLockfiles: lockList,
    legacyPmCommandHits,
    missingRequiredFiles,
    packageManager,
    nodeEngine,
    errors,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await runHygieneCheck();
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) {
    process.exit(1);
  }
}
