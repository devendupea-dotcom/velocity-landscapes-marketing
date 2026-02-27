export const siteConfig = {
  name: "Velocity Landscapes",
  domain: "velocitylandscapes.com",
  phone: "(253) 555-0147",
  phoneE164: "+12535550147",
  email: "velocitylandscapesllc@gmail.com",
  instagramUrl: "https://instagram.com/velocitylandscapes",
  city: "Tacoma, WA",
  serviceAreas: ["Tacoma", "Lakewood", "Puyallup", "Spanaway", "Gig Harbor", "University Place", "Pierce County"],
  primaryServices: [
    { slug: "retaining-walls-tacoma", label: "Retaining Walls" },
    { slug: "paver-patios-tacoma", label: "Paver Patios & Walkways" },
    { slug: "concrete-driveways-tacoma", label: "Concrete Driveways" },
  ],
  colors: {
    forest: "#1F4D3C",
    charcoal: "#0F1A16",
    stone: "#F2EEE8",
    gold: "#C49A5A",
  },
} as const;

export const siteDescription =
  "Owner-led landscape construction in Tacoma and Pierce County, including retaining walls, concrete driveways, and full outdoor renovations.";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
