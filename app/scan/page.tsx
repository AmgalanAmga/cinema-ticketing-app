import { ScannerLoader } from "@/components/check-in/ScannerLoader";
export const metadata = { title: "Scan a ticket" };
const ScanPage = () => {
  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <p className="text-[10px] uppercase tracking-[.2em] text-accent-ink">Cinema entrance</p>
      <h1 className="mb-3 mt-2 text-4xl font-bold">Scan. Check. Enjoy.</h1>
      <p className="mb-8 text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>
      <ScannerLoader />
    </div>
  );
};

export default ScanPage;
