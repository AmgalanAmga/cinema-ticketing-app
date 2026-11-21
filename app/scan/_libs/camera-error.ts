export const getCameraError = (error: unknown) => {
  if (/permission|notallowed|denied/i.test(String(error))) {
    return "Camera permission denied. Allow camera access in your browser settings and try again.";
  }

  return error instanceof Error ? error.message : "Unable to start the camera. Check permissions and try again.";
};
