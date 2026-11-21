import "server-only";
import * as localFiles from "./local-files";
import * as blobFiles from "./blob-files";

const useLocalStorage = !process.env.BLOB_READ_WRITE_TOKEN;
const storage = useLocalStorage ? localFiles : blobFiles;

export const { readJSON, saveJSON, deleteJSON, serialized } = storage;
