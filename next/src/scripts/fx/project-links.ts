type AnalyticsWindow = Window & {
  gtag?: (
    command: "event",
    event: "project_link_click",
    parameters: { link_url: string; link_type: string },
  ) => void;
};

function trackProjectLink(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>("a[data-project-link]");
  const linkType = link?.dataset.projectLink;
  if (!link || !linkType) return;

  const url = new URL(link.href);
  (window as AnalyticsWindow).gtag?.("event", "project_link_click", {
    link_url: url.origin + url.pathname,
    link_type: linkType,
  });
}

document.addEventListener("click", trackProjectLink);
document.addEventListener("auxclick", (event) => {
  if (event.button === 1) trackProjectLink(event);
});
