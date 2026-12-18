export const routes = {
  home: "/",
  terms: "/terms",
  privacy: "/privacy",
} as const;

export function getRouterBasename(): string {
  const configured = import.meta.env.BASE_URL;

  if (configured && configured !== "./" && configured !== "/") {
    return configured.replace(/\/$/, "");
  }

  const path = window.location.pathname.replace(/\/+$/, "");
  const withoutRoute = path.replace(/\/(terms|privacy|privacy-policy)$/, "");
  return withoutRoute || "/";
}
