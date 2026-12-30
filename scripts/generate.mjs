import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { site } from "../src/data/site.js";
import { modules } from "../src/data/modules.js";
import { renderLayout } from "./layout.mjs";
import {
  renderHomePage,
  renderPlatformPage,
  renderModulesIndexPage,
  renderModuleDetailPage,
  renderRoadmapPage,
  renderSolutionsPage,
  renderImplementationPage,
  renderSecurityPage,
  renderPricingPage,
  renderAboutPage,
  renderFaqPage,
  renderDemoPage,
  renderContactPage,
  renderLegalPage,
  render404Page
} from "./pages.mjs";

const root = process.cwd();

function writeRoute(route, html) {
  const relFile =
    route === "/"
      ? "index.html"
      : route.endsWith(".html")
        ? route.replace(/^\/+/, "")
        : `${route.replace(/^\/+|\/+$/g, "")}/index.html`;
  const target = join(root, relFile);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html, "utf8");
}

const staticRoutes = [
  {
    route: "/",
    title: "College ERP & Digital Campus Management System",
    description: `${site.productName} by ${site.company}: college ERP software, university management software, student management ERP, academic management software, and fee management software connecting every department.`,
    activeNav: "",
    body: renderHomePage
  },
  {
    route: "/platform/",
    title: "Platform Overview",
    description: `How ${site.productName} connects every college department around one verified student record.`,
    activeNav: "platform",
    body: renderPlatformPage
  },
  {
    route: "/modules/",
    title: "All ERP Modules",
    description: `Explore all ${site.productName} modules across reporting, student records, academics, hostel management software, fees, placement, and reports.`,
    activeNav: "modules",
    body: renderModulesIndexPage
  },
  {
    route: "/roadmap/",
    title: "Product Roadmap",
    description: `Planned modules for ${site.productName} across academics, hostel, night roll call, mess, gate security, fees, and placement.`,
    activeNav: "modules",
    body: renderRoadmapPage
  },
  {
    route: "/solutions/",
    title: "Solutions by Role",
    description: `Role-based university ERP workflows for principals, registrars, accounts, wardens, faculty, placement cells, and students.`,
    activeNav: "solutions",
    body: renderSolutionsPage
  },
  {
    route: "/implementation/",
    title: "Campus Implementation",
    description: `Eight-step onboarding from data check and migration to pilot and campus go-live.`,
    activeNav: "implementation",
    body: renderImplementationPage
  },
  {
    route: "/security/",
    title: "Security & Data Ownership",
    description: `Role-based access controls and institutional data ownership in ${site.productName}.`,
    activeNav: "",
    body: renderSecurityPage
  },
  {
    route: "/pricing/",
    title: "Institutional Pricing",
    description: `How ${site.productName} pricing is tailored by student count, campuses, modules, and migration scope.`,
    activeNav: "pricing",
    body: renderPricingPage
  },
  {
    route: "/about/",
    title: `About ${site.company}`,
    description: `Learn why ${site.company} built ${site.productName} for colleges and universities.`,
    activeNav: "",
    body: renderAboutPage
  },
  {
    route: "/faq/",
    title: "Frequently Asked Questions",
    description: `Answers on data migration, rollout timeline, training, customization, and support.`,
    activeNav: "",
    body: renderFaqPage
  },
  {
    route: "/demo/",
    title: "Request a Demo",
    description: `Schedule a walkthrough of ${site.productName} by ${site.company} for your college or university.`,
    activeNav: "",
    body: renderDemoPage
  },
  {
    route: "/contact/",
    title: "Contact Us",
    description: `Get in touch with ${site.company} about ${site.productName}.`,
    activeNav: "",
    body: renderContactPage
  },
  {
    route: "/privacy/",
    title: "Privacy Policy (Draft)",
    description: `Draft privacy policy for ${site.productName} by ${site.company}.`,
    activeNav: "",
    body: () => renderLegalPage("privacy")
  },
  {
    route: "/terms/",
    title: "Terms of Service (Draft)",
    description: `Draft terms of service for ${site.productName} by ${site.company}.`,
    activeNav: "",
    body: () => renderLegalPage("terms")
  },
  {
    route: "/404.html",
    title: "Page Not Found",
    description: "The requested page could not be found.",
    activeNav: "",
    body: render404Page
  }
];

const allUrls = [];

for (const page of staticRoutes) {
  const html = renderLayout({
    route: page.route,
    title: page.title,
    description: page.description,
    activeNav: page.activeNav,
    bodyHtml: page.body()
  });
  writeRoute(page.route, html);
  if (page.route !== "/404.html") allUrls.push(page.route);
}

const activeModules = modules.filter((m) => m.status === "live" || m.status === "rolling-out");
for (const mod of activeModules) {
  const route = `/modules/${mod.slug}/`;
  const html = renderLayout({
    route,
    title: `${mod.name} Module`,
    description: `${mod.name} in ${site.productName}: ${mod.shortOutcome}`,
    activeNav: "modules",
    bodyHtml: renderModuleDetailPage(mod)
  });
  writeRoute(route, html);
  allUrls.push(route);
}

const baseDomain = (site.domain || "https://campuslive.ayushtechnologies.in").replace(/\/$/, "");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${baseDomain}${u}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(root, "public", "sitemap.xml"), sitemap, "utf8");

const robots = `User-agent: *
Allow: /

Sitemap: ${baseDomain}/sitemap.xml
`;
writeFileSync(join(root, "public", "robots.txt"), robots, "utf8");

console.log(`Generated ${allUrls.length + 1} HTML pages, sitemap.xml, and robots.txt.`);
