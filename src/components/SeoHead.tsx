import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://framekatha-api-studio.netlify.app";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

interface RouteMeta {
  title: string;
  description: string;
  robots?: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: 'FrameKatha — "Every Frame Tells a Story." | Creative Studio by Paras Aware',
    description:
      "FrameKatha is a creative visual storytelling studio by Paras Aware specializing in cinematic photography, digital art, before/after color grading, poster design, high-CTR thumbnails, and 4K video editing.",
  },
  "/portfolio": {
    title: "Portfolio & Gallery | FrameKatha Creative Studio",
    description:
      "Explore FrameKatha's curated portfolio across Photography, Digital Art, Color Grading, Poster Design, Thumbnail Design, and 4K Video Editing by Paras Aware.",
  },
  "/services": {
    title: "Services & Starting Rates | FrameKatha Creative Studio",
    description:
      "Transparent starting rates at FrameKatha for photography, digital art, photo retouching, color grading, poster design, YouTube thumbnails, and 4K video editing.",
  },
  "/pricing": {
    title: "Pricing & Creative Packages | FrameKatha Creative Studio",
    description:
      "View FrameKatha starting pricing for photography, photo editing, thumbnails, posters, digital art, and 4K video production.",
  },
  "/about": {
    title: "About FrameKatha & Paras Aware | Creative Visual Storytelling Studio",
    description:
      "Learn about FrameKatha and founder Paras Aware — our creative workflow, tools including DaVinci Resolve, Lightroom, Photoshop, and visual storytelling philosophy.",
  },
  "/contact": {
    title: "Contact & Book a Project | FrameKatha Creative Studio",
    description:
      "Get in touch with Paras Aware at FrameKatha for photography, video editing, color grading, thumbnail design, and creative media commissions.",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function applyPageSeo({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  robots?: string;
}) {
  const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const absoluteImage = image.startsWith("http") ? image : `${SITE_URL}${image.startsWith("/") ? "" : "/"}${image}`;

  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", robots);
  upsertCanonical(canonicalUrl);

  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:image", absoluteImage);

  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", absoluteImage);
}

/**
 * Automatically updates title, meta description, canonical link, Open Graph tags,
 * and robots directives when navigating across FrameKatha routes.
 */
export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const isPrivate =
      cleanPath.startsWith("/admin") ||
      cleanPath.startsWith("/client-portal") ||
      cleanPath.startsWith("/proof");

    if (isPrivate) {
      applyPageSeo({
        title: cleanPath.startsWith("/admin")
          ? "Admin CMS | FrameKatha"
          : "Private Client Gallery | FrameKatha",
        description: "Private portal for FrameKatha Studio.",
        path: cleanPath,
        robots: "noindex, nofollow",
      });
      return;
    }

    const meta = ROUTE_META[cleanPath];
    if (meta) {
      applyPageSeo({
        title: meta.title,
        description: meta.description,
        path: cleanPath,
        robots: meta.robots,
      });
    } else if (!cleanPath.startsWith("/portfolio/")) {
      applyPageSeo({
        title: ROUTE_META["/"].title,
        description: ROUTE_META["/"].description,
        path: cleanPath,
      });
    }
  }, [pathname]);

  return null;
}
