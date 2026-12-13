
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageSEO = {
  "/": {
    title: "MUKI SACCO | Savings, Loans & Financial Services in Kenya",
    description:
      "MUKI SACCO provides affordable loans, savings accounts, mobile banking and financial services across Kenya. Pamoja Twajenga."
  },

  "/about": {
    title: "About MUKI SACCO | Our History and Mission",
    description:
      "Discover MUKI SACCO, our history, mission, vision and commitment to empowering members through financial services in Kenya."
  },

  "/team": {
    title: "MUKI SACCO Leadership | Management and Directors",
    description:
      "Meet the leadership, management team and directors responsible for guiding MUKI SACCO."
  },

  "/gallery": {
    title: "MUKI SACCO Gallery | Our Community and Activities",
    description:
      "Explore photos of MUKI SACCO activities, community engagement, events, members and achievements."
  },

  "/loans": {
    title: "Affordable Loans in Kenya | MUKI SACCO",
    description:
      "Explore MUKI SACCO loan products, including development, business, school fees, agricultural and other financing solutions."
  },

  "/savings": {
    title: "Savings Accounts in Kenya | MUKI SACCO",
    description:
      "Discover MUKI SACCO savings products and build your financial future through convenient savings solutions."
  },

  "/membership": {
    title: "Join MUKI SACCO | Membership Registration",
    description:
      "Become a member of MUKI SACCO and access savings products, affordable loans and financial services."
  },

  "/digital-banking": {
    title: "MUKI SACCO Digital Banking | Mobile and USSD Services",
    description:
      "Access MUKI SACCO digital banking services through mobile banking and USSD. Enjoy convenient financial services."
  },

  "/contact": {
    title: "Contact MUKI SACCO | Branches and Customer Support",
    description:
      "Contact MUKI SACCO for enquiries and assistance. Find our branches, telephone number and customer support information."
  },

  "/insurance": {
    title: "Insurance Services in Kenya | MUKI SACCO",
    description:
      "Explore insurance solutions available through MUKI SACCO and learn more about protecting yourself, your family and assets."
  },

  "/app-self-registration": {
    title: "MUKI SACCO App Self Registration | Get Started",
    description:
      "Learn how to register for MUKI SACCO mobile banking and access convenient digital financial services."
  }
};

function updateMeta(attribute, key, content) {
  let element = document.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export default function SEO() {
  const location = useLocation();

  useEffect(() => {
    let path = location.pathname.toLowerCase();

    // Normalize old self-registration URL
    if (path === "/appselfregistration") {
      path = "/app-self-registration";
    }

    // Remove trailing slash except for homepage
    if (path.length > 1) {
      path = path.replace(/\/+$/, "");
    }

    const page = pageSEO[path];

    // Handle unknown pages
    if (!page) {
      document.title = "Page Not Found | MUKI SACCO";

      updateMeta(
        "name",
        "robots",
        "noindex, nofollow"
      );

      return;
    }

    const canonicalURL =
      `https://www.mukisacco.co.ke${path === "/" ? "/" : path}`;

    // Page title
    document.title = page.title;

    // Standard SEO
    updateMeta("name", "description", page.description);
    updateMeta("name", "robots", "index, follow");

    // Open Graph
    updateMeta("property", "og:title", page.title);
    updateMeta("property", "og:description", page.description);
    updateMeta("property", "og:url", canonicalURL);
    updateMeta("property", "og:type", "website");
    updateMeta("property", "og:site_name", "MUKI SACCO");

    // Twitter
    updateMeta("name", "twitter:title", page.title);
    updateMeta("name", "twitter:description", page.description);

    // Canonical URL
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalURL;

  }, [location.pathname]);

  return null;
}
