import { notFound } from "next/navigation";
import { getStateComparePage } from "@/lib/compare-state-pages";
import { StateCompare, stateCompareMetadata } from "@/components/compare/StateCompare";

const SLUG = "new-jersey-substitute-teacher-agencies";
const page = getStateComparePage(SLUG);

export const metadata = page ? stateCompareMetadata(page) : {};

export default function Page() {
  if (!page) notFound();
  return <StateCompare page={page} />;
}
