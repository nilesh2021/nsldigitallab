import JobAlertsBar from "../../../components/JobAlertsBar";
import { marketingRoleForJobSlug } from "../utils/jobMarketingRole";

export default function CareerJobAlertsStrip({ slug }: { slug: string }) {
  return (
    <JobAlertsBar
      defaultTrack={marketingRoleForJobSlug(slug)}
      source={`careers/${slug}`}
      youtubeLocation="career_alerts_strip"
    />
  );
}
