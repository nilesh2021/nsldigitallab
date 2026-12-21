import { PAGE_SEO } from "./pages";

export const CAREER_JOB_SEO_BY_SLUG: Record<string, (typeof PAGE_SEO)[keyof typeof PAGE_SEO]> = {
  "video-creator-freelancer-job": PAGE_SEO.videoCreatorFreelancerJob,
  "reels-shorts-video-editor-job": PAGE_SEO.reelsShortsVideoEditorJob,
  "youtube-thumbnail-designer-job": PAGE_SEO.youtubeThumbnailDesignerJob,
  "canva-social-media-designer-job": PAGE_SEO.canvaSocialMediaDesignerJob,
  "junior-react-developer-job": PAGE_SEO.juniorReactDeveloperJob,
  "ai-content-assistant-job": PAGE_SEO.aiContentAssistantJob,
};