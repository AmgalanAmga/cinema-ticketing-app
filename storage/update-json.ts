import { readJSON, saveJSON } from "./files";

export const updateJSON = async <T>(name: string, fallback: T, change: (old: T) => T) => {
  const snapshot = await readJSON(name, fallback);

  const updatedData = change(snapshot.data);
  
  await saveJSON(name, updatedData, snapshot);
};
