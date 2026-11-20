import { notFound } from "next/navigation";

// Unmatched URLs must not silently display a partial movie page.
const Default = () => {
  notFound();
};

export default Default;
