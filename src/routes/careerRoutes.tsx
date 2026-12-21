import { Navigate, Route } from "react-router-dom";

import CareersPage from "../app/careers/page";

import DataEntryRemoteJob from "../app/careers/data-entry-remote-job/page";
import DataEntryJobsRemote from "../app/careers/data-entry-jobs-remote/page";
import DigitalMarketingExecutiveJob from "../app/careers/digital-marketing-executive-job/page";
import ContentWriterJob from "../app/careers/content-writer-job/page";
import SeoExecutiveJob from "../app/careers/seo-executive-job/page";
import UiuxDesignerJob from "../app/careers/ui-ux-designer-job/page";
import VideoCreatorFreelancerJob from "../app/careers/video-creator-freelancer-job/page";
import ReelsShortsVideoEditorJob from "../app/careers/reels-shorts-video-editor-job/page";
import YoutubeThumbnailDesignerJob from "../app/careers/youtube-thumbnail-designer-job/page";
import CanvaSocialMediaDesignerJob from "../app/careers/canva-social-media-designer-job/page";
import JuniorReactDeveloperJob from "../app/careers/junior-react-developer-job/page";
import AiContentAssistantJob from "../app/careers/ai-content-assistant-job/page";

const careerRoutes = (
  <>
    <Route
      path="/careers"
      element={<CareersPage />}
    />

    <Route
      path="/careers/data-entry-remote-job"
      element={<DataEntryRemoteJob />}
    />

    <Route
      path="/careers/data-entry-jobs-remote"
      element={<DataEntryJobsRemote />}
    />

    <Route
      path="/careers/digital-marketing-executive-job"
      element={<DigitalMarketingExecutiveJob />}
    />

    <Route
      path="/careers/video-creator-freelancer-job"
      element={<VideoCreatorFreelancerJob />}
    />

    <Route
      path="/careers/content-writer-job"
      element={<ContentWriterJob />}
    />

    <Route
      path="/careers/seo-executive-job"
      element={<SeoExecutiveJob />}
    />

    <Route
      path="/careers/ui-ux-designer-job"
      element={<UiuxDesignerJob />}
    />

    <Route path="/careers/reels-shorts-video-editor-job" element={<ReelsShortsVideoEditorJob />} />
    <Route path="/careers/youtube-thumbnail-designer-job" element={<YoutubeThumbnailDesignerJob />} />
    <Route path="/careers/canva-social-media-designer-job" element={<CanvaSocialMediaDesignerJob />} />
    <Route path="/careers/junior-react-developer-job" element={<JuniorReactDeveloperJob />} />
    <Route path="/careers/ai-content-assistant-job" element={<AiContentAssistantJob />} />

    <Route
      path="/careers/ui-ux-designer-remote-job"
      element={<Navigate to="/careers/ui-ux-designer-job" replace />}
    />
  </>
);

export default careerRoutes;