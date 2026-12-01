import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = join(root, "assets-b64");
const dest = join(root, "public");

async function walk(dir, rel = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path, nextRel);
      continue;
    }
    if (!entry.name.endsWith(".b64")) {
      continue;
    }
    const outRel = nextRel.slice(0, -".b64".length);
    const outPath = join(dest, outRel);
    await mkdir(dirname(outPath), { recursive: true });
    const encoded = await readFile(path, "utf8");
    await writeFile(outPath, Buffer.from(encoded, "base64"));
  }
}

await walk(src);
