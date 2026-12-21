import { ReactNode } from "react";
import { useLocation } from "react-router-dom";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import JobAlertsBar from "../../components/JobAlertsBar";
import { jobAlertsForPath, shouldShowJobAlertsOnPath } from "../../utils/jobAlertsDefaults";

type Props = {
  children: ReactNode;
};

export default function MainLayout({
  children,
}: Props) {
  const { pathname } = useLocation();
  const showAlerts = shouldShowJobAlertsOnPath(pathname);
  const alerts = jobAlertsForPath(pathname);

  return (
    <>
      <Navigation />

      <main className="min-h-screen text-base">

        {children}

      </main>

      {showAlerts ? (
        <JobAlertsBar defaultTrack={alerts.defaultTrack} source={alerts.source} />
      ) : null}

      <Footer />
    </>
  );
}