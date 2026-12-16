import { siteConfig } from "@/lib/siteConfig";
import { absoluteUrl } from "@/lib/utils";
import { defaultKeywords } from "@/lib/seoKeywords";

export function organizationJsonLd() {
  const phone = siteConfig.contact.phones[0]?.href?.replace("tel:", "") || "";
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.jpg"),
    foundingDate: String(siteConfig.foundedYear),
    email: siteConfig.contact.emails.map((e) => e.label),
    telephone: siteConfig.contact.phones.map((p) => p.href.replace("tel:", "")),
    address: {
      "@type": "PostalAddress",
      streetAddress: "310 Sahitya Icon, Above Croma, Opp. Kush Society, Naroda–Dehgam Road, Naroda",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "382330",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: Object.values(siteConfig.social),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Gujarati"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqJsonLd(faqs = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListJsonLd(name, items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(item.href),
        name: item.name,
      })),
    },
  };
}

export function productJsonLd(product, categoryPath) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.short_description || product.full_description,
    image: product.image_url ? [product.image_url] : undefined,
    brand: { "@type": "Brand", name: siteConfig.name },
    category: categoryPath,
    sku: product.slug,
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: siteConfig.name },
    },
    areaServed: ["Ahmedabad", "Gujarat", "India"],
  };
}

export function jobPostingJsonLd(job) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.created_at,
    employmentType: job.employment_type || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
    },
  };
}

export const rootMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Air Compressor Manufacturer Ahmedabad`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: defaultKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Air Compressors in Ahmedabad`,
    description: siteConfig.description,
    images: [{ url: "/logo.jpg", alt: "Airmake — Compress your worries with us" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Air Compressors Ahmedabad`,
    description: siteConfig.description,
    images: ["/logo.jpg"],
  },
  icons: {
    icon: [{ url: "/logo-dark.png", type: "image/png" }],
    shortcut: "/logo-dark.png",
    apple: "/logo-dark.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};
