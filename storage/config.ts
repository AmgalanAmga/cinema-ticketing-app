export const useLocalStorage = !process.env.BLOB_READ_WRITE_TOKEN;
if (useLocalStorage) console.warn("CineSeat: no Blob token; using local data/ JSON files. Local storage is for one development server only.");
