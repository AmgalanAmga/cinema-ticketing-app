import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="px-6 py-28 text-center">
      <p className="text-7xl font-black text-primary dark:text-stone-200">404</p>
      <h1 className="mt-5 text-3xl font-bold">This scene is missing.</h1>
      <p className="mb-8 mt-3 text-muted-foreground">The movie or ticket you’re looking for couldn’t be found.</p>
      <Button asChild>
        <Link href="/">Back to now showing</Link>
      </Button>
    </div>
  );
};

export default NotFound;
