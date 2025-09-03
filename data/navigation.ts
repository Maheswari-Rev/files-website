import { NavigationType } from "@/types/navigation";

const navigation: NavigationType[] = [
  {
    label: "Solutions",
    dropdown: [
      {
        label: "AI & Data Analytics",
        href: "/solutions/ai-and-data-analytics",
      },
      { label: "Cloud Solutions", href: "/solutions/cloud-solutions" },
      { label: "Cyber Security", href: "/solutions/cyber-security" },
      {
        label: "Marketing & Experience",
        href: "/solutions/marketing-and-experience",
      },
      {
        label: "Web & Mobile Applications",
        href: "/solutions/web-and-mobile-applications",
      },
      {
        label: "Technology Consulting",
        href: "/solutions/technology-consulting",
      },
      {
        label: "VFX & Production",
        href: "/solutions/vfx-and-production",
      },
      {
        label: "All Services",
        href: "/solutions/all-services",
      },
    ],
  },
  {
    label: "What's Latest",
  },
  {
    label: "Case Studies",
  },
  {
    label: "Behind Revolynk",
    dropdown: [
      { label: "About Company", href: "/behind-revolynk/about-company" },
      { label: "The Voyagers", href: "/behind-revolynk/the-voyagers" },
      { label: "Culture", href: "/behind-revolynk/culture" },
      
    ],
  },
  {
    label: "Careers",
    dropdown: [
      { label: "Current Openings" },
      { label: "Work Policy", href: "/careers/work-policy" },
      
    ],
  },
  { label: "Contact", href: "/contact-us" },
];

export default navigation;
