// Build the debug Android APK (aarch64) for this classification-series app.
// Requires: Android SDK + NDK 27, JDK 21, Rust target aarch64-linux-android.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { accessSync, constants, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const APP_ROOT = fileURLToPath(new URL("../", import.meta.url));
const JAVA_PACKAGE_RE = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;

function isExecutable(filePath: string): boolean {
  try {
    accessSync(filePath, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function compareVersionSegments(a: string, b: string): number {
  const aParts = a.split(/[^0-9]+/).map((p) => Number(p || 0));
  const bParts = b.split(/[^0-9]+/).map((p) => Number(p || 0));
  const len = Math.max(aParts.length, bParts.length);
  for (let i = 0; i < len; i++) {
    const diff = (aParts[i] ?? 0) - (bParts[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return a.localeCompare(b);
}

function latestSubdir(parentDir: string, versionSort = false): string | null {
  if (!existsSync(parentDir)) return null;
  const entries = readdirSync(parentDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(versionSort ? compareVersionSegments : (a, b) => a.localeCompare(b));
  return entries.length > 0 ? join(parentDir, entries[entries.length - 1]) : null;
}

function hasCommand(cmd: string, env: NodeJS.ProcessEnv): boolean {
  const pathEnv = env.PATH ?? "";
  for (const dir of pathEnv.split(":")) {
    if (!dir) continue;
    if (isExecutable(join(dir, cmd))) return true;
  }
  return false;
}

export function buildAndroidApk(appRoot = APP_ROOT, baseEnv: NodeJS.ProcessEnv = process.env): {
  apkPath: string;
  sha256: string;
} {
  const androidHome = baseEnv.ANDROID_HOME || join(homedir(), "Library/Android/sdk");
  const ndkHome = baseEnv.NDK_HOME || latestSubdir(join(androidHome, "ndk"), false) || "";
  const env: NodeJS.ProcessEnv = {
    ...baseEnv,
    ANDROID_HOME: androidHome,
    NDK_HOME: ndkHome,
  };

  const buildToolsDir = latestSubdir(join(androidHome, "build-tools"), true);
  const aapt2 = buildToolsDir ? join(buildToolsDir, "aapt2") : "";
  if (!aapt2 || !isExecutable(aapt2)) {
    throw new Error(
      `no aapt2 under ${androidHome}/build-tools; it checks the built APK's permissions`,
    );
  }

  for (const tool of ["cargo", "rustc"]) {
    if (!hasCommand(tool, env)) {
      throw new Error(
        `${tool} is not on PATH; install a Rust toolchain (rustup) and put its cargo/rustc on PATH`,
      );
    }
  }

  const runPnpm = (args: string[]): void => {
    execFileSync("pnpm", args, { cwd: appRoot, env, stdio: "inherit" });
  };

  if (!isExecutable(join(appRoot, "node_modules/.bin/tauri"))) {
    runPnpm(["install", "--frozen-lockfile"]);
  }
  runPnpm(["run", "build"]);

  // Every tauri call goes through `pnpm run tauri --`: tauri records the command it
  // was started with in gen/android (buildSrc BuildTask.kt), and Gradle runs that
  // command again from src-tauri, where a bare node_modules/.bin path is not found.
  // gen/android is generated, never edited: start from a fresh init each build so
  // no earlier init (or a local patch) carries into the APK.
  rmSync(join(appRoot, "src-tauri/gen/android"), { recursive: true, force: true });
  runPnpm(["run", "tauri", "--", "android", "init", "--ci"]);

  // gen/android is not in git (app/.gitignore). The activity that makes the APK
  // is the committed android/MainActivity.kt, with the package taken from
  // tauri.conf.json's identifier, so the APK comes from the commit and not from
  // a local edit under gen/.
  const conf = JSON.parse(
    readFileSync(join(appRoot, "src-tauri/tauri.conf.json"), "utf8"),
  ) as { identifier?: string };
  const pkg = conf.identifier ?? "";
  if (!JAVA_PACKAGE_RE.test(pkg)) {
    throw new Error(`tauri.conf.json identifier '${pkg}' is not a Java package name`);
  }

  const gen = join(appRoot, "src-tauri/gen/android/app/src/main");
  const activity = join(gen, "java", ...pkg.split("."), "MainActivity.kt");
  if (!existsSync(activity)) {
    throw new Error(`tauri android init wrote no ${activity}`);
  }

  // uiMode must be in configChanges, and INTERNET is removed (the app makes no
  // network request): see scripts/android-manifest.mts.
  execFileSync(
    process.execPath,
    [join(appRoot, "scripts/android-manifest.mts"), join(gen, "AndroidManifest.xml")],
    { cwd: appRoot, env, stdio: "inherit" },
  );

  const templateActivity = readFileSync(join(appRoot, "android/MainActivity.kt"), "utf8");
  const packageMatches = templateActivity.match(/^package __PACKAGE__$/gm) ?? [];
  if (packageMatches.length !== 1) {
    throw new Error("android/MainActivity.kt has no single 'package __PACKAGE__' line");
  }
  writeFileSync(
    activity,
    templateActivity.replace(/^package __PACKAGE__$/m, `package ${pkg}`),
    "utf8",
  );

  // AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
  for (const rel of [
    "src-tauri/gen/android/app/build/outputs/apk",
    "src-tauri/gen/android/app/build/intermediates/apk",
    "src-tauri/gen/android/app/build/intermediates/incremental",
  ]) {
    rmSync(join(appRoot, rel), { recursive: true, force: true });
  }

  runPnpm(["run", "tauri", "--", "android", "build", "--debug", "--apk", "--target", "aarch64", "--ci"]);

  const apkPath = join(
    appRoot,
    "src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk",
  );
  if (!existsSync(apkPath)) {
    throw new Error(`expected APK not found at ${apkPath}`);
  }

  // The merged manifest in the APK must not ask for INTERNET.
  const perms = execFileSync(aapt2, ["dump", "permissions", apkPath], {
    cwd: appRoot,
    env,
    encoding: "utf8",
  });
  if (/android\.permission\.INTERNET/.test(perms)) {
    throw new Error(`the APK still asks for android.permission.INTERNET:\n${perms}`);
  }

  const sha256 = createHash("sha256").update(readFileSync(apkPath)).digest("hex");
  console.log(`${sha256}  ${apkPath}`);
  return { apkPath, sha256 };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    buildAndroidApk();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
