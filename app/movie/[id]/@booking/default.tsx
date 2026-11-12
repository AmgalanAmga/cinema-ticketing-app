import { notFound } from "next/navigation";

// Unmatched URLs must not silently display a partial movie page.
export default function Default() {
  notFound();
}
