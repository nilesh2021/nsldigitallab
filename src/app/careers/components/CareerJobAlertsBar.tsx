import JobAlertsBar from "../../../components/JobAlertsBar";

type Props = {
  defaultTrack?: string;
  source?: string;
  variant?: "bar" | "card";
  belowHeader?: boolean;
};

/** @deprecated Use `JobAlertsBar` from `src/components/JobAlertsBar.tsx`. */
export default function CareerJobAlertsBar(props: Props) {
  return <JobAlertsBar {...props} youtubeLocation="career_alerts_bar" />;
}
