/** Default role track for JobAlertsBar from URL path. */
export function jobAlertsForPath(pathname: string): { defaultTrack: string; source: string } {
  const source = pathname.replace(/^\//, "") || "home";

  if (pathname.includes("ui-ux") || pathname.includes("figma") || pathname.includes("design")) {
    return { defaultTrack: "UI/UX Design", source };
  }
  if (pathname.includes("react") || pathname.includes("frontend")) {
    return { defaultTrack: "React / Frontend", source };
  }
  if (pathname.includes("seo") || pathname.includes("internship")) {
    return { defaultTrack: "SEO", source };
  }
  if (pathname.includes("digital-marketing") || pathname.includes("marketing")) {
    return { defaultTrack: "Digital Marketing", source };
  }
  if (pathname.includes("data-entry") || pathname.includes("data entry")) {
    return { defaultTrack: "Data Entry", source };
  }
  if (pathname.includes("video") || pathname.includes("thumbnail") || pathname.includes("reels")) {
    return { defaultTrack: "Video / Creative", source };
  }
  if (pathname.includes("chatgpt") || pathname.includes("ai-") || pathname.includes("prompt")) {
    return { defaultTrack: "AI / Content", source };
  }
  if (pathname.includes("resume") || pathname.includes("career") || pathname.includes("job")) {
    return { defaultTrack: "Content Writing", source };
  }
  return { defaultTrack: "Digital Marketing", source };
}

export function shouldShowJobAlertsOnPath(pathname: string): boolean {
  if (!pathname.startsWith("/resources")) return false;
  // Career resource articles render an inline card CTA; avoid duplicate footer bars.
  if (/^\/resources\/career\/[^/]+/.test(pathname)) return false;
  return true;
}