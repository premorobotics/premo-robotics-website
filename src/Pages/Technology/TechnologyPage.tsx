import { CoreTechnology } from "../Main/CoreTechnology";
import { SolutionExplanation } from "../Solution/SolutionExplanation";
import { TechnologyHistory } from "./TechnologyHistory";
import { CoreTechnologyPage } from "../Main/CoreTechnology/CoreTechnologySection";

export function TechnologyPage() {
  return (
    <>
      <CoreTechnology />

      <CoreTechnologyPage />
    </>
  );
}

export default TechnologyPage;
