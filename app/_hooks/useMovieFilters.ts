import { useState } from "react";

export const useMovieFilters = (items: MovieListItem[]) => {
  const [hall, setHall] = useState("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const matchesFilters = (item: MovieListItem) => {
    const matchesTitle = item.movie.title.toLowerCase().includes(query);
    const matchesHall = hall === "all" || item.hall === hall;
    return matchesTitle && matchesHall;
  };

  const filtered = items.filter(matchesFilters);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value);

  const clearFilters = () => {
    setHall("all");
    setSearch("");
  };

  return { hall, setHall, search, filtered, handleSearchChange, clearFilters };
};
