import type { NavigateFunction } from "react-router-dom";

import type { CareerSubmitResult } from "../../../services/career";
import { trackJobApplication } from "../../../utils/analytics";

/** Fires GA4 when confirmed, then sends applicant to the shared thank-you page. */
export function finishCareerApplication(
  navigate: NavigateFunction,
  result: CareerSubmitResult,
  jobSlug: string,
  jobTitle: string,
): void {
  trackJobApplication(result, jobSlug, jobTitle);
  navigate("/thank-you?type=career");
}