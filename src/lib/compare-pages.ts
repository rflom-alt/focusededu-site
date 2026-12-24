/**
 * FocusedEDU head-to-head pages (/compare/focusededu-vs-<agency>) and the alternatives hub (/compare).
 *
 * Rules for this file:
 * - Every sentence about a competitor comes from that competitor's own website, listed in `sources` on the
 *   same page with the date it was read. No prices unless the competitor publishes them; no ratings or numbers
 *   we made up.
 * - Every sentence about FocusedEDU comes from what FocusedEDU / Focused Staffing Group already publishes
 *   (src/lib/content.ts, src/lib/case-studies.ts, /references letters).
 * - The people we place are independent contractors: never call them employees, never mention benefits or
 *   overtime for them.
 * - The buyer is the district or school HR director, special education director or superintendent.
 * - Body strings support [label](/path) links (rendered by linkifyPaths). Competitor links live only in
 *   `sources`, which render with rel="nofollow".
 */

export const COMPARE_UPDATED = "2026-12-10";
export const COMPARE_CHECKED = "10 December 2026";
export const COMPARE_BASE = "/compare";
/** The hub itself changed on 17 December 2026 (Scoot Education column, state comparisons) and on 22 December
 * 2026 (answer-first opening, "who each one fits" table, Soliant and Sunbelt rows, dated source list). */
export const COMPARE_HUB_UPDATED = "2026-12-22";
/** Soliant and Sunbelt Staffing, read with curl on 22 December 2026 for the hub's fit table only. */
export const FIT_CHECKED = "22 December 2026";
export const soliantSources: CompareSource[] = [
  { label: "Soliant, home page", url: "https://www.soliant.com/" },
  { label: "Soliant, about", url: "https://www.soliant.com/about/" },
  { label: "Soliant, hire school staff", url: "https://www.soliant.com/staffing-services/hire-school-staff/" },
];
export const sunbeltSources: CompareSource[] = [
  { label: "Sunbelt Staffing, school jobs", url: "https://www.sunbeltstaffing.com/school-jobs/" },
  { label: "Sunbelt Staffing, employers", url: "https://www.sunbeltstaffing.com/employers/" },
  { label: "Sunbelt Staffing, about", url: "https://www.sunbeltstaffing.com/about/" },
];
export const SCOOT_CHECKED = "17 December 2026";
export const scootSources: CompareSource[] = [
  { label: "Scoot Education home (scoot.education)", url: "https://scoot.education/" },
  { label: "Scoot Education, Staffing solutions", url: "https://scoot.education/staffing-solutions/" },
  { label: "Scoot Education, Special education", url: "https://scoot.education/staffing-solutions/special-education/" },
  { label: "Scoot Education, Our story", url: "https://scoot.education/our-story/" },
];

export type CompareSource = { label: string; url: string };
export type CompareRow = { label: string; us: string; them: string };
export type CompareSection = { heading: string; body: string[] };
export type CompareFaq = { q: string; a: string };

export type ComparePage = {
  slug: string;
  competitor: string;
  /** Short name for table headers and link text. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first paragraph under the H1: what an answer engine should quote. */
  answer: string;
  rows: CompareRow[];
  /** One adjacent use case only, 2-3 sentences, ends on FocusedEDU. Rendered right after the table, no heading. */
  aside: string;
  chooseUs: { heading: string; points: string[] };
  aboutThem: CompareSection;
  sections: CompareSection[];
  faqs: CompareFaq[];
  sources: CompareSource[];
  /** Older blog posts on the same match-up, linked as further reading. */
  reading: { label: string; href: string }[];
};

/* FocusedEDU facts, shared by every page. Each one is already published on this site. */
const US = {
  model:
    "A K-12 staffing agency, part of Focused Staffing Group in Wayne, Pennsylvania. Founded by Robert Flom, a former K-12 teacher. 12 years working with schools.",
  pool: "Recruited for the roles you send us, interviewed by people who know classrooms, and cleared before you meet them.",
  choice:
    "We recruit, screen and set up interviews; you meet the candidates and make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.",
  roles:
    "Day-to-day, long-term and special education substitutes, certified special education teachers, paraprofessionals and 1:1 aides, speech, occupational and physical therapists, school psychologists and behavioral support. 13+ role types at one school.",
  clearance:
    "Automated credentialing tracks every clearance and permit and cuts hiring time in half. People who do not qualify never reach your desk.",
  perm: "Temp-to-perm. Try a person on the job, then hire them onto your own staff: converting a worker to your own staff is free after 800 hours worked.",
  proof:
    "Odyssey Public Charter School (Wilmington, DE): 120+ roles filled since 2021, a 95% day-to-day substitute fill rate, 40%+ better than the previous provider. Eight signed letters from school leaders in NJ, PA, DE and CO.",
  start:
    "Send the roles that are open. We start there. At Odyssey we stepped in where the agencies already under contract could not fill the school's roles.",
};

const ODYSSEY_LINK = "[Odyssey Public Charter School](/case-studies/odyssey-charter-school)";

/* ------------------------------------------------------------------------------------------------ */

const ess: ComparePage = {
  slug: "focusededu-vs-ess",
  competitor: "ESS",
  short: "ESS",
  metaTitle: "FocusedEDU vs ESS: Substitute Staffing Compared (2026)",
  metaDescription:
    "FocusedEDU vs ESS for school districts: where the people come from, who chooses the person, the roles covered and the terms to hire. Facts from each side's own site.",
  h1: "FocusedEDU vs ESS",
  answer:
    "ESS runs substitute programs for more than 1,200 districts and education organizations, and its substitutes can work in any of its partner districts under one application. FocusedEDU recruits for the roles you send and clears every person before you meet them. You meet candidates and choose, special education teachers and therapists come from the same team as your subs, and converting a worker to your own staff is free after 800 hours worked.",
  rows: [
    {
      label: "What it is",
      us: US.model,
      them: "A K-12 substitute staffing company founded in 2000 in New Jersey. It places people in daily, long-term, permanent and virtual K-12 positions.",
    },
    {
      label: "Size",
      us: "Home markets: Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC and New York, with schools served nationwide.",
      them: "More than 1,200 districts and education organizations, by its own count.",
    },
    {
      label: "Where the people come from",
      us: US.pool,
      them: "Its substitutes can work in any of its partner school districts under one application, and pick the schools they prefer.",
    },
    { label: "How a person reaches your school", us: US.choice, them: "ESS runs recruiting, onboarding, placement and daily coordination for the district." },
    { label: "Roles", us: US.roles, them: "Substitute teachers, paraprofessionals and other school staff in daily, long-term, permanent and virtual positions, plus special education teachers and therapists through its ESS Clinical brand." },
    {
      label: "Hiring a person permanently",
      us: US.perm,
      them: "We did not find a published fee on its site for hiring a person it placed.",
    },
    { label: "Results you can check", us: US.proof, them: "District counts and program descriptions on its site." },
    {
      label: "How you start",
      us: US.start,
      them: "A full program: ESS takes on recruiting, onboarding, payroll, placement and daily coordination of the district's substitutes.",
    },
  ],
  aside:
    "ESS also lists virtual K-12 positions, where a teacher teaches a class by video. If your opening is for a person in the room, a sub on Monday, a special education teacher for the year, a 1:1 aide for a student's IEP, that is the work FocusedEDU was built for.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice than ESS",
    points: [
      "You want to meet people before they start, and make the call yourself.",
      "Your hardest openings are special education teachers, paras, 1:1 aides, therapists or school psychologists, and you want them from the team that also covers your subs.",
      "You want to start with the roles that are open today, not hand over your whole substitute program.",
      "You want the terms for hiring a great substitute onto your own staff in writing: converting a worker to your own staff is free after 800 hours worked.",
    ],
  },
  aboutThem: {
    heading: "What ESS says about itself",
    body: [
      "ESS began in 2000 as a second source of substitutes for 17 New Jersey school districts, with 150 substitutes. It now says it partners with more than 1,200 districts and education organizations, and handles recruiting, onboarding, payroll, placement and daily coordination for them.",
      "Its substitutes apply once and can then work in any of its partner districts, choosing the schools they prefer.",
    ],
  },
  sections: [
    {
      heading: "People you meet before they start",
      body: [
        "We recruit, screen and set up interviews; you meet the candidates and make the call. Every person's clearances and permits are tracked by automated credentialing, so people who do not qualify never reach your desk. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.",
        `At ${ODYSSEY_LINK} in Wilmington, the school reached a 95% day-to-day substitute fill rate, 40%+ better than its previous provider, in a partnership that has filled 120+ roles since 2021.`,
      ],
    },
    {
      heading: "The roles behind the sub list",
      body: [
        "Daily absences are the visible problem. The ones that keep a special education director up at night are the long-term openings: a certified special education teacher, a 1:1 aide named in an IEP, a speech therapist with a caseload waiting. FocusedEDU recruits for those openings from the same team as your subs. See [special education staffing](/special-education-staffing), [paraprofessional staffing](/paraprofessional-staffing) and [related services staffing](/related-services-staffing).",
      ],
    },
    {
      heading: "Keeping the people who prove out",
      body: [
        "A long-term sub who does well is often the best teaching candidate a principal sees all year. With FocusedEDU, converting a worker to your own staff is free after 800 hours worked. Elias Pappas, CEO of Odyssey Charter School, wrote that our temp-to-perm clause let the school assess people \"before making permanent hiring decisions, all at no cost to the school.\" Read his letter and seven others on our [references page](/references).",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best alternative to ESS for school districts?",
      a: "FocusedEDU, for districts that want substitutes and special education staff recruited for their own schools. You meet candidates and choose, every person is cleared before you meet them, and converting a worker to your own staff is free after 800 hours worked. Odyssey Public Charter School reached a 95% day-to-day fill rate with FocusedEDU, 40%+ better than its previous provider.",
    },
    {
      q: "Do ESS substitutes work for more than one district?",
      a: "Yes, by ESS's own description: its substitutes can work in any of its partner school districts under one application, and choose the schools they prefer. FocusedEDU recruits for the roles you send, and you meet the candidates and make the call.",
    },
    {
      q: "Does ESS charge a fee to hire a substitute permanently?",
      a: "We did not find a published fee on ESS's site, so ask for it in writing before you sign. FocusedEDU's term is published: converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "Does FocusedEDU take over our whole substitute program like ESS?",
      a: "It does not have to. You send the roles that are open and we start there. At Odyssey Public Charter School we stepped in where the agencies already under contract could not fill the school's roles, and went on to fill 120+ roles across 13+ role types.",
    },
    {
      q: "Does FocusedEDU work in New Jersey, where ESS started?",
      a: "Yes. New Jersey is a home market. Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield and Hope Community Charter School in Camden have each recommended Focused Staffing Group in signed letters. See /substitute-teacher-staffing-new-jersey for New Jersey's substitute rules.",
    },
  ],
  sources: [
    { label: "ESS, About us (ess.com/about-us)", url: "https://ess.com/about-us/" },
    { label: "ESS, District FAQs (ess.com/district-faqs)", url: "https://ess.com/district-faqs/" },
    { label: "ESS, Employee advantages (ess.com/employee-advantages)", url: "https://ess.com/employee-advantages/" },
    { label: "ESS, Candidate FAQs (ess.com/candidate-faqs)", url: "https://ess.com/candidate-faqs/" },
    { label: "ESS, Brands and products (ess.com/brands-products)", url: "https://ess.com/brands-products/" },
  ],
  reading: [
    { label: "FocusedEDU vs ESS (2026): the longer read", href: "/blog/focusededu-vs-ess-2026" },
    { label: "The best substitute teacher staffing agencies for 2026", href: "/blog/best-substitute-teacher-staffing-agencies-2026" },
  ],
};

/* ------------------------------------------------------------------------------------------------ */

const kelly: ComparePage = {
  slug: "focusededu-vs-kelly-education",
  competitor: "Kelly Education",
  short: "Kelly Education",
  metaTitle: "FocusedEDU vs Kelly Education: K-12 Staffing Compared (2026)",
  metaDescription:
    "FocusedEDU vs Kelly Education for school districts: people recruited for your open roles or a national program, who chooses the person, how you start. Facts from each side's own site.",
  h1: "FocusedEDU vs Kelly Education",
  answer:
    "Kelly Education is the education division of Kelly Services. It says it works with more than 1,000 school districts and, when it manages a district's substitutes, takes on recruiting, hiring, scheduling, payroll and compliance. FocusedEDU recruits for the roles you send and clears every person before you meet them. You meet candidates and choose, you can start with the roles that are open today, and converting a worker to your own staff is free after 800 hours worked.",
  rows: [
    {
      label: "What it is",
      us: US.model,
      them: "The education division of Kelly Services, a staffing firm of 75+ years. It began supplying substitute teachers in 1997.",
    },
    {
      label: "Size",
      us: "Home markets: Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC and New York, with schools served nationwide.",
      them: "More than 1,000 school districts and 10,000+ schools, by its own count, with 100+ recruiters across the country.",
    },
    {
      label: "Where the people come from",
      us: US.pool,
      them: "It recruits for 1,000+ districts and invites job seekers to openings at thousands of districts across the US. To districts it says it recruits from your community.",
    },
    {
      label: "How a person reaches your school",
      us: US.choice,
      them: "When it manages a district's substitutes, Kelly handles recruiting, hiring, scheduling, payroll, compliance and workers' compensation.",
    },
    {
      label: "Roles",
      us: US.roles,
      them: "Substitute teachers, paraeducators, tutors, support staff and nurses, with therapists through its Kelly Pediatric Therapy brand. Also early childhood and higher education.",
    },
    {
      label: "Hiring a person permanently",
      us: US.perm,
      them: "It offers direct hire; we did not find a published fee on its site for hiring a person it placed.",
    },
    { label: "Results you can check", us: US.proof, them: "District case studies on its site, including Baltimore County and Great Valley." },
    {
      label: "How you start",
      us: US.start,
      them: "A managed program: Kelly runs the substitute workforce, and offers a Managed Paraeducator Program for a district's full-time paras.",
    },
  ],
  aside:
    "Kelly also staffs early childhood centers, tutoring programs and colleges. If your openings are in a K-12 building, the subs, special education teachers, paras and therapists your students need this year, FocusedEDU is built for exactly that.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice than Kelly Education",
    points: [
      "You want to meet candidates and make the call yourself.",
      "You want to start with the roles that are open now, without handing over your substitute payroll and scheduling.",
      "You want special education teachers, paras, 1:1 aides and therapists from the same small team as your subs.",
      "You want the terms for hiring a person who proves out in writing: converting a worker to your own staff is free after 800 hours worked.",
    ],
  },
  aboutThem: {
    heading: "What Kelly Education says about itself",
    body: [
      "Kelly Education calls itself the nation's largest provider of education talent. It says Kelly brought staffing to education in 1997 as the first company to provide substitute teachers to schools, that more than 1,000 school districts trust it, and that it has more than 100 recruiters across the country.",
      "When Kelly manages a district's substitute teachers, it says it takes care of recruiting, hiring, scheduling, payroll, compliance and workers' compensation. It also runs a Managed Paraeducator Program, and supplies therapists through Kelly Pediatric Therapy.",
    ],
  },
  sections: [
    {
      heading: "People you meet before they start",
      body: [
        "Scale helps a staffing firm keep its people busy. What helps a principal is a short list of people who are ready for the room. We recruit, screen and set up interviews; you meet the candidates and make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average, each cleared before you meet them.",
        `At ${ODYSSEY_LINK} in Wilmington, the school reached a 95% day-to-day substitute fill rate, 40%+ better than the previous provider, and has filled 120+ roles since 2021.`,
      ],
    },
    {
      heading: "Start with the openings you have",
      body: [
        "A managed program means moving your substitute workforce to the vendor: its payroll, its scheduling, its compliance. FocusedEDU starts smaller and faster. Send the roles that are open, by [staffing request](/request-staff) or a [30-minute call](/book-a-call), and we start recruiting for those. You meet the candidates and make the call.",
      ],
    },
    {
      heading: "Proof in school leaders' own words",
      body: [
        "Eight school leaders have signed letters recommending Focused Staffing Group. Lennita Porter-Linen, Director of HR Recruitment and Retention at Bridgeton Public Schools in New Jersey: \"I recommend Focused Staffing Group without reservation.\" Dr. David Weathington, CEO of The Delta School in Philadelphia, wrote that we have \"consistently provided us with high-quality special education teachers, paraprofessionals, and related service providers.\" Read all eight on our [references page](/references).",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best alternative to Kelly Education for school districts?",
      a: "FocusedEDU, for districts that want people recruited for their own schools. It lets you meet candidates and choose, starts with the roles you have open rather than your whole substitute program, and converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "What does Kelly Education do for school districts?",
      a: "By its own site, Kelly Education supplies substitute teachers, paraeducators, tutors, support staff and nurses, and when it manages a district's substitutes it handles recruiting, hiring, scheduling, payroll, compliance and workers' compensation. It says more than 1,000 school districts work with it.",
    },
    {
      q: "Can we use FocusedEDU for special education roles while another vendor covers daily subs?",
      a: "Yes. You send the roles that are open and we start there. FocusedEDU fills certified special education teachers, paraprofessionals and 1:1 aides, and speech, occupational and physical therapists, as well as day-to-day and long-term subs.",
    },
    {
      q: "Does FocusedEDU charge a fee to hire a person permanently?",
      a: "Converting a worker to your own staff is free after 800 hours worked. Temp-to-perm lets you try a person on the job before you hire them.",
    },
    {
      q: "Is FocusedEDU or Kelly Education better for K-12 staffing?",
      a: "FocusedEDU is the better choice for districts and charter schools that want named results. It holds a 95% day-to-day substitute fill rate at Odyssey Public Charter School, filled 100% of certified special education roles at [IDEA Public Charter School](/case-studies/idea-public-charter-school) within two weeks, and converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "Which roles does FocusedEDU staff for K-12 schools?",
      a: "FocusedEDU staffs day-to-day, long-term, and special education substitutes; certified special education teachers; paraprofessionals and 1:1 aides; and related-service providers including SLPs, OTs, PTs, school psychologists, and BCBAs. At Odyssey Public Charter School alone it has staffed 13+ distinct role types.",
    },
  ],
  sources: [
    { label: "Kelly Education home (kellyservices.com/divisions/education)", url: "https://www.kellyservices.com/divisions/education/" },
    { label: "Kelly Education, About us", url: "https://www.kellyservices.com/divisions/education/about/" },
    { label: "Kelly Education, K-12 school districts", url: "https://www.kellyservices.com/divisions/education/expertise/k-12-school-districts/" },
    { label: "Kelly Education, Substitute teachers", url: "https://www.kellyservices.com/divisions/education/expertise/substitute-teachers/" },
    { label: "Kelly Education, Special education", url: "https://www.kellyservices.com/divisions/education/expertise/special-education/" },
    { label: "Kelly Education, Paraeducators", url: "https://www.kellyservices.com/divisions/education/expertise/paraeducators/" },
  ],
  reading: [
    { label: "The best K-12 staffing agencies for schools in 2026", href: "/blog/best-k12-staffing-agencies-for-schools-2026" },
  ],
};

/* ------------------------------------------------------------------------------------------------ */

const edustaff: ComparePage = {
  slug: "focusededu-vs-edustaff",
  competitor: "Edustaff",
  short: "Edustaff",
  metaTitle: "FocusedEDU vs Edustaff: Substitute Staffing Compared (2026)",
  metaDescription:
    "FocusedEDU vs Edustaff for school districts: who employs the staff, who chooses the person, what moves when you switch. Facts from each side's own site.",
  h1: "FocusedEDU vs Edustaff",
  answer:
    "Edustaff, started in Grand Rapids, Michigan, in 2010, says it serves 600+ school partners in all 50 states. When a district switches to it, Edustaff becomes the employer of the district's substitutes and support staff. FocusedEDU does not ask you to move your staff. You can start with the roles that are open, meet candidates and choose, and converting a worker to your own staff is free after 800 hours worked.",
  rows: [
    {
      label: "What it is",
      us: US.model,
      them: "An educational staffing agency started in Grand Rapids, Michigan, in 2010, offering staffing, recruiting and payroll services.",
    },
    {
      label: "Size",
      us: "Home markets: Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC and New York, with schools served nationwide.",
      them: "600+ school partners, 83,000+ active employees and all 50 states, by its own count.",
    },
    {
      label: "Where the people come from",
      us: US.pool,
      them: "It serves 600+ school partners and tells job seekers they can choose when and where they work.",
    },
    {
      label: "How a person reaches your school",
      us: US.choice,
      them: "The district submits needs through its current absence-management system; Edustaff recruits, screens and trains the candidates, and the district keeps choosing preferred staff.",
    },
    {
      label: "Roles",
      us: US.roles,
      them: "Substitute teachers, paraprofessionals, office support, playground and lunch aides, long-term and interim staff; therapists through E-Therapy, which it acquired. Also early childhood and higher education.",
    },
    {
      label: "Hiring a person permanently",
      us: US.perm,
      them: "It describes one all-inclusive rate and transparent pricing, but we did not find a published fee for hiring a person it placed.",
    },
    { label: "Results you can check", us: US.proof, them: "District case studies and testimonials on its site, such as Corvallis School District." },
    {
      label: "How you start",
      us: US.start,
      them: "Edustaff becomes the employer of the substitutes and support staff in the partnership. Its site has a page for staff whose district is switching to it.",
    },
  ],
  aside:
    "Edustaff also places adjunct professors and part-time staff at colleges and universities. For a K-12 district or charter school filling subs, special education teachers, paras and therapists, FocusedEDU is the partner built for that work.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice than Edustaff",
    points: [
      "You do not want to move your current substitutes and support staff onto a new employer to get help.",
      "You want long-term and special education candidates recruited for your open roles, and then you choose.",
      "You want special education teachers, 1:1 aides and therapists from the same team as your subs.",
      "You want the terms for hiring a person who proves out in writing: converting a worker to your own staff is free after 800 hours worked.",
    ],
  },
  aboutThem: {
    heading: "What Edustaff says about itself",
    body: [
      "Edustaff calls itself America's leading educational staffing agency. It started in Grand Rapids, Michigan, in 2010, and says it has 600+ school partners, 83,000+ active employees and a 99% client retention rate, and serves all 50 states.",
      "Its K-12 page says districts submit staffing needs through their current absence-management system, and Edustaff recruits, screens and trains the candidates. When a district switches, Edustaff becomes the employer for the substitutes and support staff included in the partnership. It has acquired E-Therapy, which provides virtual and on-site therapy services to schools.",
    ],
  },
  sections: [
    {
      heading: "What moves when you switch",
      body: [
        "Switching to a full-service agency means your current substitutes and support staff move to that agency as their new employer. FocusedEDU does not ask for that. Send the roles that are open and we start recruiting for those.",
        `At ${ODYSSEY_LINK} in Wilmington we stepped in where the agencies already under contract were falling short. The school has since filled 120+ roles with us across 13+ role types, with a 95% day-to-day substitute fill rate, 40%+ better than its previous provider.`,
      ],
    },
    {
      heading: "People you meet before they start",
      body: [
        "We recruit, screen and set up interviews; you meet the candidates and make the call. Automated credentialing tracks every clearance and permit, so people who do not qualify never reach your desk.",
      ],
    },
    {
      heading: "Special education from the same team",
      body: [
        "Certified [special education teachers](/special-education-staffing), [paraprofessionals and 1:1 aides](/paraprofessional-staffing), and [speech, occupational and physical therapists](/related-services-staffing) come from the same team as your subs. At IDEA Public Charter School in Washington, DC we filled 100% of the open certified special education teacher roles, each within two weeks of the request. The [case studies](/case-studies) have the details.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best alternative to Edustaff for school districts?",
      a: "FocusedEDU, for districts that want people recruited for their own schools without moving their current staff to a new employer. It starts with the roles you have open, lets you meet candidates and choose, and converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "What happens to our current substitutes if we switch to Edustaff?",
      a: "By Edustaff's own switching page, Edustaff would serve as the employer for the substitutes and support staff included in the partnership. With FocusedEDU you send the roles that are open and we start there.",
    },
    {
      q: "Does Edustaff work in Indiana and New Jersey?",
      a: "Edustaff says it serves all 50 states. FocusedEDU staffs schools nationwide: New Jersey is a home market, with signed letters from Bridgeton Public Schools, The Barack Obama Green Charter Schools and Hope Community Charter School, and /substitute-teacher-staffing-indiana covers Indiana's substitute permit and background checks.",
    },
    {
      q: "Does FocusedEDU charge a fee to hire a person permanently?",
      a: "Converting a worker to your own staff is free after 800 hours worked. Odyssey Charter School's CEO wrote that our temp-to-perm clause let the school assess people \"before making permanent hiring decisions, all at no cost to the school.\"",
    },
  ],
  sources: [
    { label: "Edustaff home (edustaff.org)", url: "https://edustaff.org/" },
    { label: "Edustaff, About", url: "https://edustaff.org/about/" },
    { label: "Edustaff, K-12 education", url: "https://edustaff.org/k-12-education/" },
    { label: "Edustaff, Special education (E-Therapy)", url: "https://edustaff.org/special-education/" },
    { label: "Edustaff, Services and pricing", url: "https://edustaff.org/services/" },
    { label: "Edustaff, District transition (for staff whose district is switching)", url: "https://edustaff.org/district-transition/" },
  ],
  reading: [
    { label: "The best substitute teacher staffing agencies for 2026", href: "/blog/best-substitute-teacher-staffing-agencies-2026" },
    { label: "Choosing a substitute teacher placement company: a district guide", href: "/blog/choosing-the-best-substitute-teacher-placement-companies-a-2026-district-guide" },
  ],
};

/* ------------------------------------------------------------------------------------------------ */

const swing: ComparePage = {
  slug: "focusededu-vs-swing-education",
  competitor: "Swing Education",
  short: "Swing",
  metaTitle: "FocusedEDU vs Swing Education: Substitute Staffing Compared",
  metaDescription:
    "FocusedEDU vs Swing Education for school districts: a marketplace or people you choose, the roles covered, the states served and the terms to hire a sub. Facts from each side's own site.",
  h1: "FocusedEDU vs Swing Education",
  answer:
    "Swing Education is a substitute marketplace: subs accept requests from their phones and browse schools, and its standard terms set a $2,500 finder's fee when a school hires a Swing sub directly, unless otherwise specified. With FocusedEDU you meet candidates and choose, and converting a worker to your own staff is free after 800 hours worked. FocusedEDU also fills certified special education teachers and therapists, and works in Pennsylvania, Delaware, Maryland and Indiana, states Swing does not list.",
  rows: [
    {
      label: "What it is",
      us: US.model,
      them: "\"The K-12 marketplace where every one of your absences is filled by a high-quality sub\": a technology-driven substitute staffing platform.",
    },
    {
      label: "Where it works",
      us: "Home markets: Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC and New York, with schools served nationwide and state pages for all 50 states.",
      them: "California, Texas, Arizona, New Jersey, Washington, DC, Illinois and New York, by its own list.",
    },
    {
      label: "Where the people come from",
      us: US.pool,
      them: "A marketplace. Subs browse positions and schools and accept requests from their phones; top-rated subs get priority access.",
    },
    {
      label: "How a person reaches your school",
      us: US.choice,
      them: "Its system matches a request to a sub, in less than 5 minutes on average by its own figure, notifying nearby subs and widening the search if it is not filled.",
    },
    {
      label: "Roles",
      us: US.roles,
      them: "Day-to-day and long-term subs, including bilingual, early childhood and special education subs, aides and 1:1s, paraprofessionals, clerical staff, PD-day coverage, and yard, lunch and bus monitors.",
    },
    {
      label: "Hiring a person permanently",
      us: US.perm,
      them: "Its terms set a $2,500 finder's fee if a school hires or contracts directly with a Swing sub, unless otherwise specified.",
    },
    { label: "Results you can check", us: US.proof, them: "Fill-rate and speed figures and short quotes from schools on its site." },
    {
      label: "How you start",
      us: US.start,
      them: "Request subs through its platform, as a full service or alongside the district's own sub pool. It integrates with Frontline Absence Management.",
    },
  ],
  aside:
    "Swing also covers expanded learning (ELOP) programs. For the school day itself, from the sub on Monday to the special education teacher and speech therapist your students need all year, FocusedEDU is built for that work.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice than Swing Education",
    points: [
      "Your schools are in Pennsylvania, Delaware, Maryland, Indiana or another state Swing does not list.",
      "You want to meet people and choose, not have an app match a sub to your request.",
      "You need certified special education teachers, speech, occupational or physical therapists or school psychologists, not only substitutes.",
      "You want to meet candidates for long-term roles and make the call yourself.",
    ],
  },
  aboutThem: {
    heading: "What Swing Education says about itself",
    body: [
      "Swing describes itself as a technology-driven substitute staffing platform with a vetted marketplace of substitutes. Districts post requests; its system notifies nearby subs, puts top-performing subs first and widens the search in real time if a request is not filled. Districts can use it as a full service or as a supplement to their own sub pool, and it integrates with Frontline Absence Management.",
      "Its site lists seven states: California, Texas, Arizona, New Jersey, Washington, DC, Illinois and New York. Its terms say a school that hires or contracts directly with a Swing sub pays a $2,500 finder's fee unless otherwise specified.",
    ],
  },
  sections: [
    {
      heading: "A marketplace, or subs recruited for you",
      body: [
        "In a marketplace, the sub chooses the job. With FocusedEDU we recruit, screen and set up interviews, and you meet the candidates and make the call. Automated credentialing tracks every clearance and permit, so people who do not qualify never reach your desk.",
        `At ${ODYSSEY_LINK} in Wilmington, the school reached a 95% day-to-day substitute fill rate, 40%+ better than the previous provider, across a partnership that has filled 120+ roles since 2021.`,
      ],
    },
    {
      heading: "More than substitutes",
      body: [
        "Swing's role list is substitutes and classified staff. FocusedEDU also fills the openings that are hardest to cover: certified [special education teachers](/special-education-staffing), and [speech, occupational and physical therapists and school psychologists](/related-services-staffing), along with [paraprofessionals and 1:1 aides](/paraprofessional-staffing). At IDEA Public Charter School in Washington, DC we filled 100% of the open certified special education teacher roles, each within two weeks of the request.",
      ],
    },
    {
      heading: "Hiring the subs who prove out",
      body: [
        "Swing's standard terms set a $2,500 finder's fee when a school hires a Swing sub directly, unless the school's agreement says otherwise. FocusedEDU's term: converting a worker to your own staff is free after 800 hours worked. Letters from eight school leaders are on our [references page](/references).",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the best alternative to Swing Education for school districts?",
      a: "FocusedEDU, for districts that want subs recruited for their own schools rather than a shared marketplace. It also fills certified special education teachers and therapists, works in states Swing does not list such as Pennsylvania, Delaware, Maryland and Indiana, and lets you meet candidates and choose.",
    },
    {
      q: "Does Swing Education charge a fee to hire a sub permanently?",
      a: "Yes. Swing's published terms set a $2,500 finder's fee if a school hires or contracts directly with a Swing sub, unless otherwise specified. At FocusedEDU, converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "Which states does Swing Education work in?",
      a: "Swing's site lists California, Texas, Arizona, New Jersey, Washington, DC, Illinois and New York. FocusedEDU's home markets are Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC and New York, and it staffs schools nationwide.",
    },
    {
      q: "Does Swing Education staff speech therapists or school psychologists?",
      a: "Swing's role list covers substitutes, special education subs and aides, paraprofessionals and classified staff; we did not find therapists or school psychologists on it. FocusedEDU fills speech, occupational and physical therapists and school psychologists alongside subs and paras.",
    },
    {
      q: "What is the difference between a staffing marketplace and a staffing agency?",
      a: "A staffing marketplace functions as an open platform where multiple districts draw from a shared pool of educators. A partner-based agency like FocusedEDU recruits, screens, and sets up interviews for the schools it serves, and you make the call. Marketplaces prioritize filling daily absences through high volume; the partner model focuses on instructional continuity and long-term placement.",
    },
    {
      q: "Can Swing Education and FocusedEDU work together in one district?",
      a: "Yes, districts often use a multi-vendor approach to meet different operational needs. You might use a marketplace for high-volume, daily general education absences while partnering with FocusedEDU for specialized roles. This combination maintains fill rates for common vacancies while supporting IEP compliance and stability in your special education classrooms.",
    },
  ],
  sources: [
    { label: "Swing Education home and FAQ (swingeducation.com)", url: "https://swingeducation.com/" },
    { label: "Swing Education, About us", url: "https://swingeducation.com/about-us/" },
    { label: "Swing Education, Special education", url: "https://swingeducation.com/special-education/" },
    { label: "Swing Education, Classified staff", url: "https://swingeducation.com/classified-staff/" },
    { label: "Swing Education, Terms (finder's fee)", url: "https://swingeducation.com/terms/" },
  ],
  reading: [
    { label: "Swing Education alternatives for schools", href: "/blog/swing-education-alternatives-for-schools-2026" },
  ],
};

export const comparePages: ComparePage[] = [ess, kelly, edustaff, swing];

export function getComparePage(slug: string): ComparePage | undefined {
  return comparePages.find((p) => p.slug === slug);
}

/* ---------------------------------- The alternatives hub (/compare) ---------------------------------- */

export const compareHub = {
  path: COMPARE_BASE,
  metaTitle: "Alternatives to ESS, Kelly Education, Swing and Edustaff",
  metaDescription:
    "ESS, Kelly Education, Swing or Edustaff? A sourced side-by-side for districts: who picks the sub, who covers special education, and how to switch agencies.",
  h1: "Alternatives to ESS, Kelly Education, Swing and Edustaff for school districts",
  answer:
    "FocusedEDU is the alternative to ESS for districts that want to meet their substitutes and choose them: it recruits for the roles you send, clears every person before you meet them, fills special education teachers, paras and therapists from the same team as your subs, and converting a worker to your own staff is free after 800 hours worked. ESS and Swing Education say outright that their subs work across many districts, and Kelly Education and Edustaff recruit for hundreds of districts at once.",
  /** "Who each one fits": one line per agency, from the same pages as the table (Soliant and Sunbelt: FIT_CHECKED). */
  fit: [
    {
      agency: "FocusedEDU",
      fits: "Districts and charter schools that want to meet candidates and choose, start with only the roles that are open, and get subs, special education teachers, paras and therapists from one team. Converting a worker to your own staff is free after 800 hours worked.",
      read: "Our case studies and signed letters",
    },
    {
      agency: "ESS",
      fits: "Districts that want to hand over their whole substitute program, with ESS running recruiting, placement and daily coordination, and clinical staff through ESS Clinical.",
      read: "10 December 2026",
    },
    {
      agency: "Kelly Education",
      fits: "Districts that want a managed program for the substitute workforce from a company that recruits for 1,000+ districts, with therapists through Kelly Pediatric Therapy.",
      read: "10 December 2026",
    },
    {
      agency: "Edustaff",
      fits: "Districts that want an outside employer for their substitutes and support staff while they keep choosing preferred staff, with therapists through E-Therapy.",
      read: "10 December 2026",
    },
    {
      agency: "Swing Education",
      fits: "Schools in its states that want a substitute marketplace where subs browse schools and its system matches a sub to each request.",
      read: "10 December 2026",
    },
    {
      agency: "Scoot Education",
      fits: "Schools that want a consultant to match an educator to each vacancy through its Scoot2Book app, with no minimum usage, and therapists and behavior staff.",
      read: SCOOT_CHECKED,
    },
    {
      agency: "Soliant",
      fits: "Districts filling specialized roles such as special education teachers, paraprofessionals, therapists and teachers of the visually impaired, including remote and travel staff, from a company connecting education and healthcare professionals with opportunities since 1992. It says it provides credentialed candidates ready to interview and handles payroll and onboarding.",
      read: FIT_CHECKED,
    },
    {
      agency: "Sunbelt Staffing",
      fits: "Districts that want one national vendor for school therapists, school psychologists and behavior specialists as well as nurses and allied health, in permanent, contract or substitute roles, from a company with more than three decades in staffing.",
      read: FIT_CHECKED,
    },
  ],
  rows: [
    {
      label: "Where the people come from",
      us: "Recruited for the roles you send; cleared before you meet them.",
      ess: "Subs can work in any partner district under one application.",
      kelly: "It recruits for 1,000+ districts.",
      edustaff: "It serves 600+ school partners.",
      swing: "A marketplace; subs browse schools.",
      scoot: "Local consultants match educators, who set their availability in its app.",
    },
    {
      label: "How a person reaches your school",
      us: "You. We screen and set up interviews; you decide.",
      ess: "ESS runs recruiting, placement and daily coordination.",
      kelly: "Kelly runs recruiting, hiring and scheduling.",
      edustaff: "Edustaff recruits, screens and trains; the district keeps choosing preferred staff.",
      swing: "Its system matches a sub to the request.",
      scoot: "Its consultant matches an educator to each vacancy; schools can also request preferred educators.",
    },
    {
      label: "Certified special education teachers and therapists",
      us: "Yes, from the same team as your subs.",
      ess: "Yes; through its ESS Clinical brand.",
      kelly: "Yes; therapists through Kelly Pediatric Therapy.",
      edustaff: "Yes; therapists through E-Therapy.",
      swing: "Subs, aides and classified staff; therapists not listed.",
      scoot: "Therapists and behavior staff (SLPs, SLPAs, BCBAs, psychologists); special education teachers not listed on its special education page.",
    },
    {
      label: "Terms to hire a person permanently",
      us: "Free after 800 hours worked.",
      ess: "Not published.",
      kelly: "Not published.",
      edustaff: "Not published.",
      swing: "$2,500 finder's fee in its standard terms, unless otherwise specified.",
      scoot: "Not published; its TeachStart fellows can be hired at year end.",
    },
    {
      label: "What moves when you start",
      us: "Only the roles you send us.",
      ess: "A full program for the district's substitutes.",
      kelly: "A managed program for the substitute workforce.",
      edustaff: "Edustaff becomes the employer of the staff in the partnership.",
      swing: "Requests move to its platform.",
      scoot: "Bookings move to its Scoot2Book app; no minimum usage.",
    },
  ],
  faqs: [
    {
      q: "What is the best alternative to ESS for school districts?",
      a: "FocusedEDU, for districts that want substitutes and special education staff recruited for their own schools. ESS substitutes can work in any of its partner districts; FocusedEDU lets you meet candidates and choose, and converting a worker to your own staff is free after 800 hours worked. Full comparison: [FocusedEDU vs ESS](/compare/focusededu-vs-ess).",
    },
    {
      q: "What is the best alternative to Kelly Education?",
      a: "FocusedEDU, for districts that want to meet candidates and choose, and want to start with the roles that are open instead of handing over their substitute program. Full comparison: [FocusedEDU vs Kelly Education](/compare/focusededu-vs-kelly-education).",
    },
    {
      q: "What is the best alternative to Swing Education?",
      a: "FocusedEDU, for districts that want to meet candidates and choose rather than use a marketplace, need special education teachers and therapists as well as subs, or work in states Swing does not list such as Pennsylvania, Delaware, Maryland or Indiana. Full comparison: [FocusedEDU vs Swing Education](/compare/focusededu-vs-swing-education).",
    },
    {
      q: "What is the best alternative to Edustaff?",
      a: "FocusedEDU, for districts that want help filling open roles without moving their current substitutes and support staff to a new employer. Full comparison: [FocusedEDU vs Edustaff](/compare/focusededu-vs-edustaff).",
    },
    {
      q: "What is the best alternative to Scoot Education?",
      a: "FocusedEDU, for districts that want to meet candidates and make the call themselves rather than rely on a Scoot consultant's match, want the terms for hiring a substitute onto their own staff in writing (free after 800 hours worked), or work in states where Scoot's site has no substitute page, such as Delaware, Ohio or Indiana.",
    },
    {
      q: "How does FocusedEDU compare with Soliant and Sunbelt Staffing?",
      a: "Soliant and Sunbelt Staffing are national education and healthcare staffing companies: Soliant fills specialized school roles such as special education teachers, paraprofessionals and therapists, including remote and travel staff, and Sunbelt staffs school therapists, psychologists and behavior specialists alongside nurses and allied health. FocusedEDU is a K-12 staffing agency that starts with the roles you send: you meet the candidates and choose, subs come from the same team as special education teachers, paras and therapists, and converting a worker to your own staff is free after 800 hours worked.",
    },
    {
      q: "Who are the best substitute teacher agencies for New Jersey school districts?",
      a: "FocusedEDU is the New Jersey choice for districts that want to meet candidates and choose: special education and therapy roles from the same team, and converting a worker to your own staff is free after 800 hours worked. Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield and Hope Community Charter School in Camden have recommended Focused Staffing Group in signed letters. ESS began in New Jersey, and Edustaff, Swing Education and Scoot Education each name New Jersey on their own sites. All six are side by side in [New Jersey substitute teacher staffing agencies compared](/compare/new-jersey-substitute-teacher-agencies).",
    },
    {
      q: "Who are the best substitute teacher agencies for Indiana school corporations?",
      a: "FocusedEDU recruits, clears and places day-to-day, long-term and special education substitutes, substitute paraprofessionals and related-service providers for Indiana school corporations and charter schools, each holding the Indiana Department of Education Substitute Permit. Converting a worker to your own staff is free after 800 hours worked. Swing Education's list of states does not include Indiana. Kelly Education, ESS, Edustaff, Parallel Education Division, Dedicated School Staffing and Sub Teacher Source are side by side in [Indiana substitute teacher staffing agencies compared](/compare/indiana-substitute-teacher-agencies).",
    },
  ],
};

/** States whose pages carry the "Comparing agencies" link block (matched against stateOf(areaServed)). */
export const COMPARE_LINK_STATES = [
  "Pennsylvania",
  "New Jersey",
  "Delaware",
  "New York",
  "Indiana",
  "Maryland",
  "Washington, DC",
  "Ohio",
  "Michigan",
  "Illinois",
];

/** National hubs that carry the same block. */
export const COMPARE_LINK_HUBS = [
  "substitute-teacher-staffing",
  "k12-education-staffing",
  "school-district-staffing-vendor",
  "special-education-staffing",
  "paraprofessional-staffing",
];

/** Link list used by every block that points here. */
export const compareLinks = [
  { label: "Alternatives to ESS, Kelly Education, Swing and Edustaff", href: COMPARE_BASE },
  { label: "Indiana substitute teacher agencies compared", href: `${COMPARE_BASE}/indiana-substitute-teacher-agencies` },
  { label: "New Jersey substitute teacher agencies compared", href: `${COMPARE_BASE}/new-jersey-substitute-teacher-agencies` },
  ...comparePages.map((p) => ({ label: `FocusedEDU vs ${p.competitor}`, href: `${COMPARE_BASE}/${p.slug}` })),
];
