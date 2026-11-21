/** A single source of truth for the navigation on the home and inner pages. */
export const siteNavigation = [
  { label: "خانه", homeHref: "#home", innerHref: "/" },
  { label: "درباره من", homeHref: "#about", innerHref: "/#about" },
  { label: "نمونه‌کارها", homeHref: "/projects", innerHref: "/projects" },
  { label: "تخصص‌های من", homeHref: "#services", innerHref: "/#services" },
  { label: "تماس با من", homeHref: "/contact", innerHref: "/contact" },
] as const;
