export function sanitizePortfolioSlug(username: string): string {
  return username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildPublicPortfolioUrl(username: string, origin = window.location.origin): string {
  const slug = sanitizePortfolioSlug(username) || "learner";
  return `${origin.replace(/\/$/, "")}/portfolio/${slug}`;
}
