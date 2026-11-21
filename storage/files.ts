import "server-only";
import { put, head, del, BlobNotFoundError } from "@vercel/blob";
import { mkdir, readFile, writeFile, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import { useLocalStorage } from "./config";

type Snapshot<T> = { data: T; etag?: string; exists: boolean };

const localPath = (name: string) => path.join(process.cwd(), "data", name);

export const readJSON = async <T>(name: string, fallback: T): Promise<Snapshot<T>> => {
  if (useLocalStorage) {
    try {
      return {
        data: JSON.parse(await readFile(localPath(name), "utf8")),
        exists: true,
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return { data: fallback, exists: false };
      throw error;
    }
  }
  try {
    // head = find the private file's URL. A missing file is normal before the first booking.
    const info = await head(name);
    // fetch = read JSON on the server. The private token never reaches a browser.
    // Read the body AND its ETag from one response, so conditional writes match that body.
    const readUrl = new URL(info.url);
    // cache=0 is Blob's private origin-read option; no-store alone only skips Next.js caching.
    readUrl.searchParams.set("cache", "0");
    const response = await fetch(readUrl, {
      headers: {
        Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
        "Cache-Control": "no-cache",
      },
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Could not read private booking storage.");
    const etag = response.headers.get("etag");
    if (!etag) throw new Error("Booking storage did not return an ETag; refusing an unsafe update.");
    return { data: await response.json(), etag, exists: true };
  } catch (error) {
    if (error instanceof BlobNotFoundError) return { data: fallback, exists: false };
    throw error;
  }
};

export const saveJSON = async <T>(name: string, data: T, snapshot?: Snapshot<unknown>) => {
  if (useLocalStorage) {
    const file = localPath(name);
    await mkdir(path.dirname(file), { recursive: true });
    const temp = `${file}.${randomUUID()}.tmp`;
    await writeFile(temp, JSON.stringify(data, null, 2));
    await rename(temp, file);
    return;
  }
  // put = save JSON. ifMatch prevents replacing somebody else's newer version.
  // The FIRST write uses allowOverwrite:false to atomically create a missing file.
  await put(name, JSON.stringify(data), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: snapshot ? snapshot.exists : true,
    ifMatch: snapshot?.etag,
    cacheControlMaxAge: 0,
    contentType: "application/json",
  });
};

export const deleteJSON = (name: string) => useLocalStorage ? unlink(localPath(name)) : del(name);
