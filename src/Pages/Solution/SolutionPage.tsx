import { SolutionExplanation } from "./SolutionExplanation";
import { Solutions } from "./Solutions";
import { VideonGallary } from "./VideoGallary";

export function SolutionPage() {
  return (
    <>
      <Solutions />
      <SolutionExplanation />
      <VideonGallary />
    </>
  );
}

export default SolutionPage;
