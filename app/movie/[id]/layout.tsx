import type { ReactNode } from "react";

type MovieLayoutType = {
  booking: ReactNode;
  children: ReactNode;
};

const MovieLayout = ({ children, booking }: MovieLayoutType) => {
  return (
    <div className="pb-20 lg:pb-0">
      {children}

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">{booking}</div>
    </div>
  );
};

export default MovieLayout;
