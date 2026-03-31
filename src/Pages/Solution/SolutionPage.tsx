import { SolutionExplanation } from "./SolutionExplanation";
import { Solutions } from "./Solutions";
import { VideoGallary } from "./VideoGallary";

export function SolutionPage() {
  return (
    <>
      <Solutions />
      <SolutionExplanation />
      <VideoGallary />
    </>
  );
}

export default SolutionPage;
