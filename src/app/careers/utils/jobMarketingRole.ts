/** Segment label stored with marketing opt-in (sheet / CRM). */
const ROLE_BY_SLUG: Record<string, string> = {
  "video-creator-freelancer-job": "Video / Creative",
  "ui-ux-designer-job": "UI/UX Design",
  "data-entry-remote-job": "Data Entry",
  "data-entry-jobs-remote": "Data Entry",
  "digital-marketing-executive-job": "Digital Marketing",
  "seo-executive-job": "SEO",
  "content-writer-job": "Content Writing",
};

export function marketingRoleForJobSlug(slug: string): string {
  return ROLE_BY_SLUG[slug] ?? "General";
}