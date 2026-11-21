import "server-only";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, rename, unlink } from "node:fs/promises";
import type { Snapshot } from "./snapshot";

const localPath = (name: string) => path.join(process.cwd(), "data", name);

export const readJSON = async <T>(name: string, fallback: T): Promise<Snapshot<T>> => {
  try {
    return {
      data: JSON.parse(await readFile(localPath(name), "utf8")),
      exists: true,
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { data: fallback, exists: false };
    throw error;
  }
};

export const saveJSON = async <T>(name: string, data: T) => {
  const file = localPath(name);
  await mkdir(path.dirname(file), { recursive: true });
  const temp = `${file}.${randomUUID()}.tmp`;
  await writeFile(temp, JSON.stringify(data, null, 2));
  await rename(temp, file);
};

export const deleteJSON = (name: string) => unlink(localPath(name));

// Queue local writes: fs has no multi-file transaction. This is NOT a multi-server lock.
let queue: Promise<unknown> = Promise.resolve();
export const serialized = <T>(task: () => Promise<T>): Promise<T> => {
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
};
