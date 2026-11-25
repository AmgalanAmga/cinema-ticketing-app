import "server-only";
import { del, get, put } from "@vercel/blob";

export const readJSON = async <T>(name: string) => {
  const file = await get(name, { access: "private", useCache: false });
  if (!file) return null;

  const data: T = await new Response(file.stream).json();
  const etag = file.blob.etag;
  if (!etag) throw new Error("Missing storage file version.");
  return { data, etag };
};

export const saveJSON = async <T>(name: string, data: T, etag?: string) => {
  // For an update, only replace the version we read. A missing file must still be new.
  await put(name, JSON.stringify(data), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: Boolean(etag),
    ifMatch: etag,
    cacheControlMaxAge: 0,
    contentType: "application/json",
  });
};

export const deleteJSON = (name: string) => del(name);
