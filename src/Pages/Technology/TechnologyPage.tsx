import { CoreTechnology } from "../Main/CoreTechnology";
import { SolutionExplanation } from "../Solution/SolutionExplanation";
import { TechnologyHistory } from "./TechnologyHistory";

export function TechnologyPage() {
  return (
    <>
      <CoreTechnology />

      <SolutionExplanation />
    </>
  );
}

export default TechnologyPage;
