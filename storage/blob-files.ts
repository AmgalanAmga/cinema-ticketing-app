import "server-only";
import type { Snapshot } from "./snapshot";
import { put, head, del, BlobNotFoundError } from "@vercel/blob";

export const readJSON = async <T>(name: string, fallback: T): Promise<Snapshot<T>> => {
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

export const deleteJSON = (name: string) => del(name);

export const serialized = <T>(task: () => Promise<T>) => task();
