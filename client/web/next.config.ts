import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

/** โฟลเดอร์ที่มีไฟล์ config นี้ (client/web) */
const configDir = path.dirname(fileURLToPath(import.meta.url));
/** root ของ repo LITA — กัน Next ไปเลือก lockfile ที่อื่น เช่น C:\Users\<name>\ */
const repoRoot = path.join(configDir, "..", "..");

const nextConfig: NextConfig = {
  outputFileTracingRoot: repoRoot,
};

export default nextConfig;
