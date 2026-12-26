// All the copy on the site lives here, so it can be edited in one place.

export const site = {
  name: "Juveg",
  fullName: "Ikesinachi Martins",
  role: "Full-stack developer",
  intro: "I build complete web products, from the database to the last pixel.",
  email: "hello.developwithwavy@gmail.com",
  phone: { display: "+234 913 016 3037", href: "tel:+2349130163037" },
  // Add profile links here; entries without an href are hidden.
  socials: [
    { label: "GitHub", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "X", href: "" },
  ],
};

export type Project = {
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  href: string;
  /** Desktop screenshot shown in the hover preview (16:10). */
  image?: string;
  /** Phone screenshot used in the mobile project cards (3:5). */
  mobileImage?: string;
};

export const projects: Project[] = [
  {
    title: "AllChow",
    kind: "Food marketplace",
    summary:
      "Food ordering for campuses and towns in Abia State, Nigeria. Students order from local kitchens, pay online and get it delivered, while vendors run their menu, orders and earnings from their phones.",
    stack: ["Next.js", "Supabase", "Paystack"],
    href: "https://allchow.com/",
    image: "/work/allchow.webp",
    mobileImage: "/work/allchow-mobile.webp",
  },
  {
    title: "Esther Nnakire",
    kind: "Data analyst portfolio",
    summary:
      "A portfolio for a data analyst, built around interactive 3D charts you can turn and explore. Each project walks through the problem, the approach and the result, with dashboards that open full size.",
    stack: ["Next.js", "Three.js", "Vercel"],
    href: "https://esther-nnakire.vercel.app/",
    image: "/work/esther.webp",
    mobileImage: "/work/esther-mobile.webp",
  },
  {
    title: "Envia",
    kind: "Logistics platform",
    summary:
      "Shipment tracking for parcels and cargo moving between Africa, Europe and the world. Customers follow a tracking number from pickup to doorstep, request quotes and pick a service, while staff run deliveries from an admin portal.",
    stack: ["Next.js", "Admin portal", "Vercel"],
    href: "https://enviatracking-5p5c.vercel.app/",
    image: "/work/envia.webp",
    mobileImage: "/work/envia-mobile.webp",
  },
  {
    title: "West Finance Trust",
    kind: "Online banking",
    summary:
      "A bank's public site and online-banking entry point: checking, savings and cards for personal and business customers, with secure log-in and two-step verification.",
    stack: ["Next.js", "Auth", "Vercel"],
    href: "https://westfinacetrust.com/",
    image: "/work/westfinance.webp",
    mobileImage: "/work/westfinance-mobile.webp",
  },
  {
    title: "Saglev",
    kind: "Electric mobility",
    summary:
      "A rebuild of an electric-vehicle company's website: model line-up and brochures, news and events, FAQs and a reserve-now flow for drivers and fleet operators.",
    stack: ["React", "Vite", "Netlify"],
    href: "https://saglevrebuild.netlify.app/",
    image: "/work/saglev.webp",
    mobileImage: "/work/saglev-mobile.webp",
  },
];

export const about = {
  // Personal copy: edit freely so it sounds like you.
  statement:
    "I'm Ikesinachi Martins, a full-stack developer who goes by Juveg. I like owning a product from end to end, from the first sketch to the server it runs on. I write code the next developer can read, and I don't call anything finished until it's fast, secure and works on every screen.",
  howIWork: [
    "Clear updates, so you always know where things stand",
    "Clean, readable code that's easy to hand over",
    "Security and performance built in from day one",
    "Tested on real phones, not just a desktop browser",
  ],
};

// TODO: name the specific databases and back-end tools you use (e.g. PostgreSQL,
// MongoDB, Prisma, Express) so the back-end list is as concrete as the front-end one.
export const skills = [
  {
    area: "Front end",
    note: "Interfaces that load fast and feel right on any screen.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Vite"],
  },
  {
    area: "Back end",
    note: "The logic, data and security that keep a product running.",
    items: ["Node.js", "REST APIs", "Authentication", "Databases", "Admin dashboards", "Server rendering"],
  },
  {
    area: "Shipping",
    note: "Getting it live and keeping it healthy.",
    items: ["Git and GitHub", "Vercel", "Netlify", "Responsive design", "Performance", "SEO basics"],
  },
];
