import { CoreTechnology } from "../Main/CoreTechnology";
import { SolutionExplanation } from "../Solution/SolutionExplanation";
import { TechnologyHistory } from "./TechnologyHistory";

export function TechNologyPage() {
  return (
    <>
      <CoreTechnology />
      <SolutionExplanation />
      <TechnologyHistory />
    </>
  );
}

export default TechNologyPage;
