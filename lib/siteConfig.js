export const siteConfig = {
  name: "Airmake",
  legalName: "Airmake",
  tagline: "Precision Air Compressors & Industrial Solutions",
  description:
    "Airmake manufactures and supplies industrial air compressors, dryers, filters, and spare parts from Ahmedabad, Gujarat — serving India with ISO-focused engineering since 2023.",
  foundedYear: 2023,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.airmake.in",
  contact: {
    addressLines: [
      "310 Sahitya Icon, Above Croma",
      "Opp. Kush Society",
      "Naroda–Dehgam Road, Naroda",
      "Ahmedabad–382330, Gujarat, India",
    ],
    addressShort: "310 Sahitya Icon, Naroda–Dehgam Road, Naroda, Ahmedabad–382330",
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    pincode: "382330",
    phones: [
      { label: "82000 08502", href: "tel:+918200008502", raw: "8200008502" },
      { label: "76002 08502", href: "tel:+917600208502", raw: "7600208502" },
    ],
    whatsapp: "918200008502",
    emails: [
      { label: "info@airmake.in", href: "mailto:info@airmake.in" },
      { label: "sales@airmake.in", href: "mailto:sales@airmake.in" },
    ],
    workingHours: "Mon–Sat: 9:30 AM – 6:30 PM IST",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/airmake",
    facebook: "https://www.facebook.com/airmake",
    instagram: "https://www.instagram.com/airmake",
    youtube: "https://www.youtube.com/@airmake",
  },
  milestones: [
    {
      year: "2023",
      title: "Founded in Ahmedabad",
      description:
        "Airmake established operations at Naroda, Ahmedabad to deliver precision industrial compressed air solutions across Gujarat and India.",
    },
    {
      year: "2023",
      title: "Product Line Launch",
      description:
        "Launched rotary screw, reciprocating, and oil-free compressor ranges with dryers, filters, and genuine spares support.",
    },
    {
      year: "2024",
      title: "Service & AMC Network",
      description:
        "Expanded authorized dealer reach and introduced structured AMC / breakdown response for industrial customers.",
    },
  ],
  certifications: ["ISO 9001:2015", "CE Compliant", "ISO 8573-1 Air Quality Focus"],
  nav: [
    { label: "HOME", href: "/" },
    { label: "PRODUCTS", href: "/products", mega: true },
    {
      label: "COMPANY",
      href: "/about",
      dropdown: true,
      children: [
        { label: "About Us", href: "/about", description: "Our story since 2023" },
        { label: "Dealers", href: "/dealers", description: "Authorized network" },
        { label: "Service & AMC", href: "/service", description: "Maintenance & support" },
        { label: "Careers", href: "/careers", description: "Join the team" },
      ],
    },
    { label: "CONTACT US", href: "/contact" },
  ],
};

export default siteConfig;
