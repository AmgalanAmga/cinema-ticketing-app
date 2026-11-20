"use client";
type GlobalErrorType = { error: Error; reset: () => void };

const GlobalError = ({ reset }: GlobalErrorType) => {
  return (
    <html lang="en">
      <body className="bg-zinc-950 p-10 text-center text-white">
        <h1 className="text-3xl font-bold">A brief intermission</h1>
        <p className="my-5">CineSeat couldn’t load. Please try again.</p>
        <button onClick={reset} className="rounded-lg bg-primary px-6 py-3">
          Try again
        </button>
      </body>
    </html>
  );
};

export default GlobalError;
