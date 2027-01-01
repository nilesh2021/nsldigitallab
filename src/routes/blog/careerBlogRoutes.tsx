import { Route } from "react-router-dom";

import HowToGetRemoteDataEntryJobsInIndiaPage from "../../app/blog/career/how-to-get-remote-data-entry-jobs-in-india/page";
import DataEntrySkillsForBeginnersPage from "../../app/blog/career/data-entry-skills-for-beginners/page";
import HowToCheckRemoteDataEntryJobLegitPage from "../../app/blog/career/how-to-check-if-remote-data-entry-job-is-legit/page";
import WorkFromHomeJobsForFreshersIndiaPage from "../../app/blog/work-from-home-jobs-for-freshers-india/page";
import HowToGetRemoteDigitalMarketingJobFresherPage from "../../app/blog/how-to-get-remote-digital-marketing-job-fresher/page";
import AtsResumeFormatForRemoteFresherJobsPage from "../../app/blog/ats-resume-format-for-remote-fresher-jobs/page";
import FrontendWebDeveloperInterviewQuestionsFreshersPage from "../../app/blog/frontend-web-developer-interview-questions-freshers/page";
import RemoteInternshipsIndiaHowToGetShortlistedPage from "../../app/blog/remote-internships-india-how-to-get-shortlisted/page";
import HighDemandRemoteSkills30DaysPage from "../../app/blog/high-demand-remote-skills-30-days/page";
import OfficeEnglishPhrasesPage from "../../app/blog/office-english-phrases-that-sound-professional/page";
import HowToAnswerWhyShouldWeHireYouPage from "../../app/blog/how-to-answer-why-should-we-hire-you/page";
import TellMeAboutYourselfItInterviewPage from "../../app/blog/tell-me-about-yourself-it-interview/page";

const careerBlogRoutes = (
  <>
    <Route
      path="/blog/career/how-to-get-remote-data-entry-jobs-in-india"
      element={<HowToGetRemoteDataEntryJobsInIndiaPage />}
    />

    <Route
      path="/blog/career/data-entry-skills-for-beginners"
      element={<DataEntrySkillsForBeginnersPage />}
    />

    <Route
      path="/blog/career/how-to-check-if-remote-data-entry-job-is-legit"
      element={<HowToCheckRemoteDataEntryJobLegitPage />}
    />

    <Route
      path="/blog/work-from-home-jobs-for-freshers-india"
      element={<WorkFromHomeJobsForFreshersIndiaPage />}
    />

    <Route
      path="/blog/how-to-get-remote-digital-marketing-job-fresher"
      element={<HowToGetRemoteDigitalMarketingJobFresherPage />}
    />

    <Route
      path="/blog/ats-resume-format-for-remote-fresher-jobs"
      element={<AtsResumeFormatForRemoteFresherJobsPage />}
    />

    <Route
      path="/blog/frontend-web-developer-interview-questions-freshers"
      element={<FrontendWebDeveloperInterviewQuestionsFreshersPage />}
    />

    <Route
      path="/blog/remote-internships-india-how-to-get-shortlisted"
      element={<RemoteInternshipsIndiaHowToGetShortlistedPage />}
    />

    <Route
      path="/blog/high-demand-remote-skills-30-days"
      element={<HighDemandRemoteSkills30DaysPage />}
    />

    <Route
      path="/blog/office-english-phrases-that-sound-professional"
      element={<OfficeEnglishPhrasesPage />}
    />

    <Route
      path="/blog/how-to-answer-why-should-we-hire-you"
      element={<HowToAnswerWhyShouldWeHireYouPage />}
    />

    <Route
      path="/blog/tell-me-about-yourself-it-interview"
      element={<TellMeAboutYourselfItInterviewPage />}
    />
  </>
);

export default careerBlogRoutes;
