import { BlobPreconditionFailedError } from "@vercel/blob";
import { StorageBusyError } from "./errors";
import { readJSON, saveJSON } from "./files";

const retryable = (error: unknown) => {
  return error instanceof BlobPreconditionFailedError || (error instanceof Error && error.message.toLowerCase().includes("already exists"));
};

export const updateJSON = async <T>(name: string, fallback: T, change: (old: T) => T) => {
  for (let attempt = 0; attempt < 5; attempt++) {
    const old = await readJSON(name, fallback);
    try {
      await saveJSON(name, change(old.data), old);
      return;
    } catch (error) {
      if (!retryable(error)) throw error;
    }
  }
  throw new StorageBusyError();
};
