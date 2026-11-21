import { useLocalStorage } from "./config";

// Queue local writes: fs has no multi-file transaction. This is NOT a multi-server lock.
let queue: Promise<unknown> = Promise.resolve();
export const serialized = <T>(task: () => Promise<T>): Promise<T> => {
  if (!useLocalStorage) return task();
  const result = queue.then(task);
  queue = result.catch(() => undefined);
  return result;
};
