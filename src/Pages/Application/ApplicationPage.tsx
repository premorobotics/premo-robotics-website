import { Applications } from "../Main/Applications";
import { SolutionExplanation } from "../Solution/SolutionExplanation";
import { Solutions } from "../Solution/Solutions";
import { VideoGallary } from "../Solution/VideoGallary";

export function ApplicationPage() {
  return (
    <>
      <Applications />
      <Solutions />

      <VideoGallary />
    </>
  );
}

export default ApplicationPage;
