const MovieLayout = ({ booking, children }: LayoutProps<"/movie/[id]">) => {
  return (
    <div className="pb-20 lg:pb-0">
      {children}

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">{booking}</div>
    </div>
  );
};

export default MovieLayout;
