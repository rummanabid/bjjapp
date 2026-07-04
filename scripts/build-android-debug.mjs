import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const javaHome = "C:\\Program Files\\Android\\Android Studio\\jbr";
const androidHome = join(process.env.LOCALAPPDATA || "", "Android", "Sdk");

if (!existsSync(javaHome)) {
  throw new Error("Android Studio Java was not found. Install Android Studio first.");
}

if (!existsSync(androidHome)) {
  throw new Error("Android SDK was not found. Open Android Studio once or install the SDK command-line tools.");
}

const env = {
  ...process.env,
  ANDROID_HOME: androidHome,
  ANDROID_SDK_ROOT: androidHome,
  JAVA_HOME: javaHome,
  Path: `${join(javaHome, "bin")};${join(androidHome, "platform-tools")};${process.env.Path || ""}`
};

const child = spawn("cmd.exe", ["/c", "gradlew.bat", "assembleDebug"], {
  cwd: "android",
  env,
  stdio: "inherit"
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
