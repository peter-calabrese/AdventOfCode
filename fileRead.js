import { readFile } from "node:fs/promises";

export default async function fileRead(path) {
  const data = await readFile(path, "utf-8");
  console.log(data);
  return data.trim().split(/\r?\n/).filter(Boolean);
}
