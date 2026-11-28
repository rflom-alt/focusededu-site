/**
 * Brand content model. The Behavioral sibling site implements the same
 * `SiteContent` shape with its own copy, so every component below is reused
 * verbatim across both brands.
 *
 * Copy is the client's real content (pulled from the live site) wherever it is
 * their own words; framing/headlines are elevated per the rebuild brief.
 *
 * STATS marked `provisional` need client validation before launch (do not invent numbers).
 */

export type NavItem = { label: string; href: string };
export type CtaItem = { label: string; href: string };
export type Differentiator = {
  icon: string; // lucide icon name
  title: string;
  body: string;
};
export type Step = { n: string; title: string; body: string };
export type Stat = { value: string; label: string; provisional?: boolean };
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  org: string;
};
export type Client = { name: string; file: string };

export interface SiteContent {
  brand: { name: string; parent: string; tagline: string; logoWhite: string };
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    scheduler: string; // CRM round-robin booking page (embedded on /book-a-call)
    address: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    tiktok: string;
  };
  jobBoard: string;
  submitResume: string;
  nav: NavItem[];
  cta: { primary: CtaItem; secondary: CtaItem };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    photo: string;
    photoAlt: string;
    /** One short line beside the main action. */
    ctaNote: string;
    /** "Start here": one link per kind of reader, chosen by the reader. */
    paths: { id: string; who: string; label: string; href: string }[];
    /** A named, signed letter, quoted word for word. */
    proof: { quote: string; name: string; role: string; org: string; letter: string };
  };
  differentiators: Differentiator[];
  stats: Stat[];
  steps: Step[];
  clients: Client[];
  testimonials: Testimonial[];
  community: {
    eyebrow: string;
    title: string;
    body: string;
    photo: string;
    photoAlt: string;
    points: string[];
  };
  finalCta: { title: string; body: string };
}

export const edu: SiteContent = {
  brand: {
    name: "FocusedEDU",
    parent: "Focused Staffing Group",
    tagline: "Our focus begins with you.",
    logoWhite: "/logos/focusededu-white.png",
  },
  contact: {
    phone: "(484) 482-8223",
    phoneHref: "tel:+14844828223",
    email: "hello@focused-staffing.com",
    scheduler: "https://crm.focused-staffing.com/book/school-staffing-call",
    address: "175 Strafford Avenue, Suite One #208, Wayne, PA 19087",
  },
  social: {
    facebook: "https://www.facebook.com/FocusedStaffing",
    instagram: "https://www.instagram.com/focusededustaffing.group/",
    linkedin: "https://www.linkedin.com/company/focusededu-staffing-group/",
    tiktok: "https://www.tiktok.com/@focusedstaffinggroup",
  },
  jobBoard: "https://apply.focused-staffing.com/jobs",
  submitResume: "https://apply.focused-staffing.com/talent-network",
  nav: [
    { label: "For Schools", href: "/for-schools" },
    { label: "Services", href: "/services" },
    { label: "Platform", href: "/platform" },
    { label: "For Job Seekers", href: "/candidates" },
    { label: "About", href: "/about" },
    { label: "Our Impact", href: "/our-impact" },
    { label: "Resources", href: "/resources" },
  ],
  cta: {
    primary: { label: "Book a staffing call", href: "/book-a-call" },
    secondary: { label: "Send a staffing request", href: "/request-staff" },
  },
  hero: {
    eyebrow: "FocusedEDU Staffing Group · K-12 education staffing",
    // The H1 carries the words schools search ("K-12 staffing", "substitute
    // teachers"); the brand voice lives in the subtitle.
    // Buyer's words from the call library: "the principal and office staff end up covering classrooms" (10-20).
    title:
      "K-12 staffing and substitute teachers, so your principal stops covering classes.",
    subtitle:
      "We find, screen and clear subs, special ed teachers, paras and therapists. You meet them and choose. Your people are never shared with a school that competes with yours. Built by a former teacher.",
    photo: "/photography/classroom-lesson.jpg",
    photoAlt:
      "A teacher leading an engaged lesson in a bright, modern classroom of diverse students",
    ctaNote: "30 minutes. Bring your open roles.",
    paths: [
      { id: "leader-roles", who: "I lead a school", label: "Fill a role at my school", href: "/for-schools" },
      { id: "educator", who: "I teach or support students", label: "Find school work near me", href: "/candidates" },
      { id: "not-school", who: "I run a care program", label: "Staffing outside schools", href: "https://www.focused-staffing.com/for-organizations" },
    ],
    proof: {
      quote: "I recommend Focused Staffing Group without reservation.",
      name: "Lennita Porter-Linen",
      role: "Director of HR Recruitment and Retention",
      org: "Bridgeton Public Schools, NJ",
      letter: "/letters/bridgeton-public-schools.pdf",
    },
  },
  differentiators: [
    {
      icon: "ShieldCheck",
      title: "One partner per market",
      body: "The people we find for you stay yours. We will not staff a school or district that competes with you nearby. Your staff are never shared with the school down the road.",
    },
    {
      icon: "GraduationCap",
      title: "Built by a teacher",
      body: "Our founder taught K-12. He has stood at the front of the room. So we hire the way you would.",
    },
    {
      icon: "BadgeCheck",
      title: "Credentialing, automated",
      body: "Our checks run on their own. That cuts hiring time in half. People who do not qualify are out before they reach your desk.",
    },
    {
      icon: "Handshake",
      title: "Temp-to-perm, at no cost",
      body: "Try a person on the job first. Then hire them for good. It costs your school nothing extra.",
    },
  ] as Differentiator[],
  stats: [
    { value: "12 yrs", label: "Working with K-12 schools." },
    { value: "0", label: "Schools we staff that compete with yours." },
    { value: "<10%", label: "Vacancy rate at one partner, down from 35%." },
    { value: "+25%", label: "Higher sub fill rate at a partner school." },
  ] as Stat[],
  steps: [
    {
      n: "01",
      title: "Tell us what is open",
      body: "Share the role, school, schedule, caseload, and qualifications you need.",
    },
    {
      n: "02",
      title: "Review the right fit",
      body: "We recruit and screen for your requirements, coordinate interviews, and share candidates for your decision.",
    },
    {
      n: "03",
      title: "Coordinate an approved start",
      body: "We track required documentation and coordinate onboarding with your team. You retain the hiring decision.",
    },
  ],
  clients: [
    {
      name: "Christina School District",
      file: "/clients/Christina-School-District.png",
    },
    {
      name: "Leadership Public Schools",
      file: "/clients/Leadership-Public-School.png",
    },
    {
      name: "Charlotte-Mecklenburg Schools",
      file: "/clients/Charlotte-Mecklenburg-Schools.png",
    },
    {
      name: "Chester Community Charter School",
      file: "/clients/Chester-Community-Charter-School.png",
    },
    {
      name: "Brandywine School District",
      file: "/clients/Brandywine-School-District.png",
    },
    {
      name: "Odyssey Charter School",
      file: "/clients/Odyssey-Charter-School.png",
    },
    {
      name: "Breakthrough Public Schools",
      file: "/clients/Breakthrough-Public-School.png",
    },
    { name: "First PA", file: "/clients/First-PA.png" },
    { name: "TRECA", file: "/clients/Treca.png" },
    {
      name: "Bridgeton Public Schools",
      file: "/clients/Bridgeton-Public-Schools.png",
    },
    {
      name: "Frederick County Public Schools",
      file: "/clients/Frederick-County-Public-Schools.png",
    },
  ] as Client[],
  testimonials: [
    {
      quote:
        "Focused Staffing Group has consistently matched us with exceptional talent who have made a significant impact on our student learning experience. The quality of the candidates they have sourced for us has been nothing short of exceptional.",
      name: "Erin D. Murphy-Richardson",
      role: "Superintendent",
      org: "The Barack Obama Green Charter Schools",
    },
    {
      quote:
        "Their innovative temp-to-perm clause has allowed us to assess the suitability of referred professionals before making permanent hiring decisions, all at no cost to the school. This flexibility has been instrumental in ensuring our staffing needs are met with the highest level of quality.",
      name: "Elias Pappas",
      role: "CEO",
      org: "Odyssey Charter School",
    },
    {
      quote:
        "They have consistently provided us with high-quality special education teachers, paraprofessionals, and related service providers who demonstrate professionalism, expertise, and a genuine commitment to the education and well-being of our students.",
      name: "David Weathington, MSW, LSW, Ed.D",
      role: "CEO",
      org: "Buttonwood Farms / Delta School",
    },
    {
      quote:
        "One of the key strengths of Focused Staffing Group is their responsiveness and flexibility. They have always been quick to respond to our staffing needs, often providing suitable candidates at short notice.",
      name: "Zavia Herring",
      role: "Director of HR",
      org: "Renaissance Academy Charter School",
    },
  ] as Testimonial[],
  community: {
    eyebrow: "Focused on Community",
    title: "Staffing is our work. Communities are our why.",
    body: "Filling a role is only part of the work. We run school-supply and backpack drives for the schools we serve. More kids start the year with what they need.",
    photo: "/photography/community-backpacks.jpg",
    photoAlt:
      "Diverse students wearing backpacks heading up the steps into school",
    points: [
      "Backpack and school-supply drives for partner districts.",
      "Giving back where our educators teach and live.",
      "Work our candidates are proud to join.",
    ],
  },
  finalCta: {
    title: "Let's build the team your students deserve.",
    body: "Book a 30-minute call. See how staff that are yours alone change the way your school hires.",
  },
};
