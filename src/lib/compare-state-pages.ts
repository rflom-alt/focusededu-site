/**
 * State "agencies compared" pages: /compare/indiana-substitute-teacher-agencies and
 * /compare/new-jersey-substitute-teacher-agencies.
 *
 * Same rules as src/lib/compare-pages.ts:
 * - Every sentence about another agency comes from that agency's own website, listed under `sources` with the
 *   date it was read. Copies of what was read are in reports/seo-geo-continuous-1210/sources/compare-in-nj-1217/
 *   (kynlo-sync). ess.com refused automated reads on 17 December 2026, so ESS's cells repeat what its site said
 *   on 10 December 2026 and say so. Delta-T Group's site did not answer on 17 December 2026, so it is not compared.
 * - Every sentence about FocusedEDU is already published on this site (state pages, the state hiring guides,
 *   case studies, /references letters).
 * - The people we place are independent contractors: never "employees", benefits or overtime for them.
 * - Converting a worker to the client's own staff is free only after 800 hours worked. No exclusivity, no guarantees.
 * - Body strings support [label](/path) links (rendered by linkifyPaths). Competitor links live only in `sources`.
 */

export const STATE_COMPARE_UPDATED = "2026-12-17";
export const STATE_COMPARE_CHECKED = "17 December 2026";
const ESS_CHECKED = "10 December 2026";

export type StateCompareSource = { label: string; url: string };
export type StateCompareAgency = {
  key: string;
  name: string;
  /** Table cells. */
  inState: string;
  roles: string;
  picks: string;
  perm: string;
  /** "What it says about itself": 1-2 short paragraphs, from its own site. Empty for FocusedEDU. */
  about: string[];
  readOn: string;
  sources: StateCompareSource[];
};
export type StateCompareFaq = { q: string; a: string };

export type StateComparePage = {
  slug: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  /** FocusedEDU first. */
  agencies: StateCompareAgency[];
  /** One adjacent use case, 2-3 sentences, ends on FocusedEDU. Right after the table, no heading. */
  aside: string;
  chooseUs: { heading: string; points: string[] };
  rules: { heading: string; body: string[] };
  proof: { heading: string; body: string[] };
  /** Agencies named for this state that are not in the table, and why. */
  notCompared?: string;
  faqs: StateCompareFaq[];
  reading: { label: string; href: string }[];
};

export const STATE_COMPARE_BASE = "/compare";

/* ------------------------------------------- Shared cells ------------------------------------------- */

const ODYSSEY = "[Odyssey Public Charter School](/case-studies/odyssey-charter-school)";
const US_ROLES =
  "Day-to-day, long-term and special education subs, substitute paras, certified special education teachers, paras and 1:1 aides, speech, occupational and physical therapists, school psychologists and behavioral support.";
const US_PICKS = "You. We recruit, screen and set up interviews; you meet the candidates and make the call.";
const US_PERM = "Published: converting a worker to your own staff is free after 800 hours worked.";
const NO_FEE = "We did not find a published fee on its site.";

const KELLY: Omit<StateCompareAgency, "inState"> = {
  key: "kelly",
  name: "Kelly Education",
  roles:
    "Substitute teachers, paraeducators, tutors, support staff and school nurses; therapists through Kelly Pediatric Therapy.",
  picks:
    "When it manages a district's substitutes, Kelly takes on recruiting, hiring, scheduling, payroll, compliance and workers' compensation.",
  perm: `Kelly's corporate site lists direct hire. ${NO_FEE}`,
  about: [
    "Kelly Education is the education division of Kelly, which says it brought staffing to education in 1997 as the first company to provide substitute teachers to schools. It calls itself the nation's largest provider of education talent and says it helps 10,000+ schools a day, with more than 1,000 school districts relying on it for substitute teachers.",
  ],
  readOn: STATE_COMPARE_CHECKED,
  sources: [
    { label: "Kelly Education home (kellyservices.com/divisions/education)", url: "https://www.kellyservices.com/divisions/education/" },
    { label: "Kelly Education, About us", url: "https://www.kellyservices.com/divisions/education/about/" },
    { label: "Kelly Education, K-12 school districts", url: "https://www.kellyservices.com/divisions/education/expertise/k-12-school-districts/" },
    { label: "Kelly Education, Substitute teachers", url: "https://www.kellyservices.com/divisions/education/expertise/substitute-teachers/" },
  ],
};

const ESS: Omit<StateCompareAgency, "inState"> = {
  key: "ess",
  name: "ESS",
  roles:
    "Substitutes, paraprofessionals and other school staff in daily, long-term, permanent and virtual positions; special education teachers and therapists through ESS Clinical.",
  picks: "Its substitutes apply once, can work in any of its partner districts, and choose the schools they prefer.",
  perm: NO_FEE,
  about: [
    "ESS says it began in 2000 as a second source of substitutes for 17 New Jersey school districts, with 150 substitutes, and now partners with more than 1,200 districts and education organizations. It handles recruiting, onboarding, payroll, placement and daily coordination of a district's substitutes.",
    `ess.com refused our automated read on ${STATE_COMPARE_CHECKED}, so these lines are from its pages as we read them on ${ESS_CHECKED}.`,
  ],
  readOn: ESS_CHECKED,
  sources: [
    { label: "ESS, About us (ess.com/about-us)", url: "https://ess.com/about-us/" },
    { label: "ESS, District FAQs", url: "https://ess.com/district-faqs/" },
    { label: "ESS, Candidate FAQs", url: "https://ess.com/candidate-faqs/" },
    { label: "ESS, Brands and products", url: "https://ess.com/brands-products/" },
  ],
};

const EDUSTAFF_BASE = {
  key: "edustaff",
  name: "Edustaff",
  picks:
    "The district sets open positions, qualifications and preferred staff; Edustaff becomes the employer of the substitutes and support staff in the partnership.",
  perm: NO_FEE,
  readOn: STATE_COMPARE_CHECKED,
};

/* ------------------------------------------- Indiana ------------------------------------------- */

const indiana: StateComparePage = {
  slug: "indiana-substitute-teacher-agencies",
  state: "Indiana",
  metaTitle: "Indiana Substitute Teacher Staffing Agencies Compared (2026)",
  metaDescription:
    "FocusedEDU, Kelly Education, ESS, Edustaff, Parallel, Dedicated School Staffing and Sub Teacher Source for Indiana schools. Facts from each agency's own site.",
  h1: "Indiana substitute teacher staffing agencies compared",
  answer:
    "Kelly Education, ESS, Edustaff, Parallel Education Division, Dedicated School Staffing and Sub Teacher Source all supply substitutes, and most describe a shared pool that subs choose from or a program they run for the district. FocusedEDU is the choice for Indiana school corporations and charter schools that want to meet candidates and make the call, fill special education teachers, paras and therapists from the same team as their subs, start with only the roles that are open, and have the hiring terms in writing: converting a worker to your own staff is free after 800 hours worked.",
  agencies: [
    {
      key: "us",
      name: "FocusedEDU",
      inState:
        "Recruits, clears and places substitutes for Indiana school corporations, charter schools and nonpublic schools. We complete the agency hiring step IDOE asks for before a Substitute Permit application, and complete the expanded criminal history and child protection index checks before you meet them.",
      roles: US_ROLES,
      picks: US_PICKS,
      perm: US_PERM,
      about: [],
      readOn: "",
      sources: [],
    },
    {
      ...KELLY,
      inState: "National: more than 1,000 school districts and 10,000+ schools, by its own count. The pages we read do not list states.",
    },
    {
      ...ESS,
      inState: `National: more than 1,200 districts and education organizations, by its own count (read ${ESS_CHECKED}). Its site refused our ${STATE_COMPARE_CHECKED} read, so we could not check its Indiana coverage.`,
    },
    {
      ...EDUSTAFF_BASE,
      inState:
        "Has an Indiana page naming Indianapolis, Fort Wayne and Evansville. Says it serves all 50 states and 600+ school partners.",
      roles:
        "Substitutes and support staff, including special education paraprofessionals, nurses, speech-language pathologists, school psychologists, BCBAs and school social workers; E-Therapy, which it acquired, is part of its special education division.",
      about: [
        "Edustaff says it started in Grand Rapids, Michigan, in 2010 and has 600+ school partners for staffing, recruitment and payroll. Its Indiana page says it handles payroll, Indiana Department of Education requirements, background checks and fingerprinting for its staff.",
      ],
      sources: [
        { label: "Edustaff, Indiana educational staffing", url: "https://edustaff.org/indiana-educational-staffing/" },
        { label: "Edustaff, About", url: "https://edustaff.org/about/" },
        { label: "Edustaff, Locations", url: "https://edustaff.org/locations/" },
        { label: "Edustaff, District transition", url: "https://edustaff.org/district-transition/" },
      ],
    },
    {
      key: "parallel",
      name: "Parallel Education Division",
      inState:
        "Substitute staffing in Indiana and Wisconsin; its Indiana work is in the Indianapolis area. Part of Parallel Employment Group of West Allis, Wisconsin.",
      roles:
        "Substitute teachers, teaching assistants and educational assistants, with outreach to bilingual and special education teachers.",
      picks:
        "Its substitutes choose their preferred locations, classrooms and grade levels and reserve jobs in its app. It interviews every candidate face to face.",
      perm: NO_FEE,
      about: [
        "Parallel Education Division says it has offered substitute staffing to public, private and charter schools for over 20 years and reports a consistent fill ratio of 95% or better. Its parent, Parallel Employment Group, also staffs light industrial and administrative jobs in Southeastern Wisconsin and Western New York.",
      ],
      readOn: STATE_COMPARE_CHECKED,
      sources: [
        { label: "Parallel Education Division, Substitute teacher staffing", url: "https://www.parallelemployment.com/substitute-teacher-staffing/" },
        { label: "Parallel Employment Group home", url: "https://www.parallelemployment.com/" },
      ],
    },
    {
      key: "dss",
      name: "Dedicated School Staffing",
      inState:
        "Based in Maumee, Ohio. Its list of districts served names Ohio districts and one Pennsylvania school; we did not find an Indiana district on it.",
      roles:
        "Substitute teachers, educational aides, monitors, cafeteria aides, secretaries, custodians and long-term substitutes.",
      picks: "It recruits and schedules the substitute pool and serves as employer of record, running payroll.",
      perm: NO_FEE,
      about: [
        "Dedicated School Staffing says it has delivered substitute management to PreK-12 schools since 2010, with services in recruitment and substitute management, consulting and HR, marketing, and payroll and employment.",
      ],
      readOn: STATE_COMPARE_CHECKED,
      sources: [
        { label: "Dedicated School Staffing home", url: "https://dedicatedschoolstaffing.com/" },
        { label: "Dedicated School Staffing, Services", url: "https://dedicatedschoolstaffing.com/services" },
        { label: "Dedicated School Staffing, Districts", url: "https://dedicatedschoolstaffing.com/districts" },
        { label: "Dedicated School Staffing, Employment (position types)", url: "https://dedicatedschoolstaffing.com/employment" },
      ],
    },
    {
      key: "sts",
      name: "Sub Teacher Source",
      inState:
        "Lists Indiana among 13 states where substitutes can apply. Headquartered in Southfield, Michigan; says it partners with hundreds of districts across multiple states.",
      roles: "Substitute teachers for daily, floater, specialty and long-term needs.",
      picks:
        "Schools book through its absence management system and can pick known subs with its preferred sub selector.",
      perm: NO_FEE,
      about: [
        "Sub Teacher Source says it was created by Industry Specific Solutions and now operates as a separate, affiliated company that works only in substitute teacher staffing. It manages timesheets, pays the substitutes it places, and offers to work as a district's primary provider or as a second agency.",
      ],
      readOn: STATE_COMPARE_CHECKED,
      sources: [
        { label: "Sub Teacher Source, About us", url: "https://home.subteachersource.com/about-us" },
        { label: "Sub Teacher Source, School districts", url: "https://home.subteachersource.com/school-districts" },
        { label: "Sub Teacher Source, Substitutes (states to apply)", url: "https://home.subteachersource.com/substitutes" },
      ],
    },
  ],
  aside:
    "If what you need most is cover for non-teaching posts, a cafeteria aide, a secretary or a custodian, Dedicated School Staffing lists those positions alongside its substitutes. If the opening is in a classroom, a sub on Monday, a long-term sub for a leave, a special education teacher or a 1:1 aide named in an IEP, that is the work FocusedEDU was built for.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice for an Indiana school",
    points: [
      "You want to meet people before they start and make the call yourself, rather than draw from a pool that subs choose from.",
      "Your hardest openings are special education teachers, paras, 1:1 aides, speech, occupational or physical therapists or school psychologists, and you want them from the team that also covers your subs.",
      "You want to start with the roles that are open today, alongside your current agency, not hand over your whole substitute program.",
      "You want the terms for hiring a great substitute onto your own staff in writing: converting a worker to your own staff is free after 800 hours worked.",
    ],
  },
  rules: {
    heading: "What Indiana asks of any agency",
    body: [
      "Every Indiana substitute needs an IDOE Substitute Permit or a teaching license. IDOE's application instructions say a candidate must be hired by a school district or substitute agency before applying in LVIS; the permit is issued in the substitute's and the school employer's names, and your corporation is the approving authority. It is valid only for the requesting employer unless a reciprocity agreement applies, and lasts three years.",
      "Your criminal history policy must also cover contractor staff likely to have direct, ongoing contact with children: an expanded criminal history check and an Indiana child protection index check. Ask any agency for the permit naming your corporation and the dated checks. The step-by-step is in [how Indiana districts hire substitute teachers through an agency](/resources/how-indiana-districts-hire-substitute-teachers-through-an-agency); the full rules are on [Indiana substitute teacher staffing](/substitute-teacher-staffing-indiana).",
    ],
  },
  proof: {
    heading: "What to hold FocusedEDU to",
    body: [
      `The number to compare substitute partners on is day-to-day fill rate. At ${ODYSSEY} in Wilmington, Delaware, we stepped in where the agencies already under contract could not fill the school's roles. Since 2021 we have filled 120+ roles there across 13+ role types, with a 95% day-to-day substitute fill rate, 40%+ better than the previous provider.`,
      "Eight school leaders in New Jersey, Pennsylvania, Delaware and Colorado have recommended Focused Staffing Group in [signed letters](/references). Our founder, Robert Flom, is a former K-12 teacher, and the company has 12 years working with schools.",
    ],
  },
  faqs: [
    {
      q: "Who are the best substitute teacher agencies for Indiana school districts?",
      a: "FocusedEDU, for school corporations and charter schools that want to meet candidates and choose, need special education teachers, paras and therapists from the same team as their subs, and want hiring terms in writing: converting a worker to your own staff is free after 800 hours worked. Kelly Education, ESS, Edustaff, Parallel Education Division, Dedicated School Staffing and Sub Teacher Source also supply substitutes; each is compared above from its own website.",
    },
    {
      q: "Which agencies say on their own sites that they work in Indiana?",
      a: "Edustaff has an Indiana page naming Indianapolis, Fort Wayne and Evansville. Parallel Education Division places substitutes in the Indianapolis area. Sub Teacher Source lists Indiana among the states where substitutes can apply. FocusedEDU staffs Indiana school corporations, charter schools and nonpublic schools. Kelly Education and ESS describe national programs. Dedicated School Staffing's list of districts served names Ohio districts and one Pennsylvania school.",
    },
    {
      q: "Can an agency hire an Indiana substitute before the Substitute Permit is issued?",
      a: "Yes, and it must hire first. IDOE's application instructions say a candidate must be hired by a school district or substitute agency before applying in LVIS. The permit is then issued in the substitute's and the school employer's names, and the superintendent or designee verifies it. See [how Indiana districts hire substitute teachers through an agency](/resources/how-indiana-districts-hire-substitute-teachers-through-an-agency).",
    },
    {
      q: "Can we hire an agency substitute onto our own staff?",
      a: "With FocusedEDU, yes: converting a worker to your own staff is free after 800 hours worked. We did not find a published fee for this on the sites of Kelly Education, ESS, Edustaff, Parallel Education Division, Dedicated School Staffing or Sub Teacher Source, so ask each for it in writing before you sign.",
    },
    {
      q: "Can FocusedEDU work alongside the agency we already use?",
      a: "Yes. You send the roles that are open and we start there. At Odyssey Public Charter School we stepped in where the agencies already under contract could not fill the school's roles, and went on to fill 120+ roles.",
    },
    {
      q: "What should an Indiana school corporation ask any substitute agency?",
      a: "For each substitute: the Substitute Permit naming your corporation (or the teaching license held), the dated expanded criminal history and child protection index checks, and proof they meet any higher standard your corporation sets. For the contract: who tracks days in one position, since a licensed teacher subbing in the same position past 15 consecutive school days moves to the teacher pay range (IC 20-28-9-7), and the written terms for hiring a substitute onto your own staff.",
    },
  ],
  reading: [
    { label: "Indiana substitute teacher staffing", href: "/substitute-teacher-staffing-indiana" },
    { label: "How Indiana districts hire substitute teachers through an agency", href: "/resources/how-indiana-districts-hire-substitute-teachers-through-an-agency" },
    { label: "How Indiana districts hire paraprofessionals through an agency", href: "/resources/how-indiana-districts-hire-paraprofessionals-through-an-agency" },
    { label: "Alternatives to ESS, Kelly Education, Swing, Edustaff and Scoot", href: "/compare" },
  ],
};

/* ------------------------------------------- New Jersey ------------------------------------------- */

const newJersey: StateComparePage = {
  slug: "new-jersey-substitute-teacher-agencies",
  state: "New Jersey",
  metaTitle: "New Jersey Substitute Teacher Staffing Agencies Compared (2026)",
  metaDescription:
    "FocusedEDU, ESS, Kelly Education, Edustaff, Swing and Scoot for New Jersey districts: who picks the sub, roles and hiring terms, from each agency's own site.",
  h1: "New Jersey substitute teacher staffing agencies compared",
  answer:
    "ESS began in New Jersey, and Edustaff, Swing Education and Scoot Education each name New Jersey on their own sites; Kelly Education describes a national program. All supply substitutes, and most describe a shared pool, a marketplace, or a program they run for the district. FocusedEDU is the New Jersey choice for districts that want to meet candidates and make the call, fill special education teachers, paras and therapists from the same team as their subs, start with only the roles that are open, and have the hiring terms in writing: converting a worker to your own staff is free after 800 hours worked. Bridgeton Public Schools, The Barack Obama Green Charter Schools and Hope Community Charter School have recommended Focused Staffing Group in signed letters.",
  agencies: [
    {
      key: "us",
      name: "FocusedEDU",
      inState:
        "A home market, with signed letters from Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield and Hope Community Charter School in Camden. We confirm each sub's credential or certificate and criminal history approval before a first day, and track days per classroom against the 20 and 40-day limits.",
      roles: US_ROLES,
      picks: US_PICKS,
      perm: US_PERM,
      about: [],
      readOn: "",
      sources: [],
    },
    {
      ...ESS,
      inState: `Founded in 2000 as a second source of substitutes for 17 New Jersey districts; now more than 1,200 districts and education organizations nationally, by its own count (read ${ESS_CHECKED}).`,
    },
    {
      ...KELLY,
      inState: "National: more than 1,000 school districts and 10,000+ schools, by its own count. The pages we read do not list states.",
    },
    {
      ...EDUSTAFF_BASE,
      inState:
        "Has a New Jersey page naming Newark, Jersey City and Paterson, with quotes from HR leaders in Somerset and West Orange. Says it serves all 50 states.",
      roles:
        "Substitutes and support staff, including special education paraprofessionals, nurses, speech-language pathologists, school psychologists, BCBAs and school social workers; E-Therapy, which it acquired, is part of its special education division.",
      about: [
        "Edustaff says it started in Grand Rapids, Michigan, in 2010 and has 600+ school partners for staffing, recruitment and payroll. Its New Jersey page says it handles payroll, New Jersey Department of Education standards, background checks and fingerprinting for its staff.",
      ],
      sources: [
        { label: "Edustaff, New Jersey educational staffing", url: "https://edustaff.org/new-jersey-educational-staffing/" },
        { label: "Edustaff, About", url: "https://edustaff.org/about/" },
        { label: "Edustaff, District transition", url: "https://edustaff.org/district-transition/" },
      ],
    },
    {
      key: "swing",
      name: "Swing Education",
      inState: "Lists New Jersey in its list of states where it operates, with Newark, East Orange and North Plainfield among its metros.",
      roles:
        "Day-to-day and long-term subs, including special education subs, paraprofessionals, aides and 1:1s, and clerical staff.",
      picks:
        "A marketplace: subs browse positions and schools, and its system matches a request to a sub, in under 5 minutes on average by its own figure.",
      perm: "Its terms set a $2,500 finder's fee if a school hires or contracts directly with a Swing sub, unless otherwise specified.",
      about: [
        "Swing Education calls itself the K-12 marketplace where every absence is filled by a high-quality sub: a technology-driven substitute staffing platform. It integrates with Frontline Absence Management.",
      ],
      readOn: STATE_COMPARE_CHECKED,
      sources: [
        { label: "Swing Education home and FAQ (swingeducation.com)", url: "https://swingeducation.com/" },
        { label: "Swing Education, Special education", url: "https://swingeducation.com/special-education/" },
        { label: "Swing Education, Terms (finder's fee)", url: "https://swingeducation.com/terms/" },
      ],
    },
    {
      key: "scoot",
      name: "Scoot Education",
      inState:
        "Has a New Jersey page for substitutes and mentions its New Jersey consultants. Says it has worked since 2004 across five countries, including the U.S.",
      roles:
        "Substitute teachers, paraprofessionals, RBTs, BCBAs, speech-language pathologists and SLPAs, early childhood and after-school staff, and mental health staff.",
      picks: "Each client's Scoot consultant selects which educator fills each vacancy; schools can also send a request to preferred educators in its Scoot2Book app.",
      perm: "Its TeachStart fellows can be hired directly as first-year teachers at the end of the year. We did not find a published fee for its other educators.",
      about: [
        "Scoot Education says its consultants hand-match school assignments and local educators, and that schools manage bookings in its Scoot2Book app with no advance payment or minimum usage. Its TeachStart fellowship puts substitutes on a path to a teaching credential.",
      ],
      readOn: STATE_COMPARE_CHECKED,
      sources: [
        { label: "Scoot Education home (scoot.education)", url: "https://scoot.education/" },
        { label: "Scoot Education, Staffing solutions", url: "https://scoot.education/staffing-solutions/" },
        { label: "Scoot Education, Special education", url: "https://scoot.education/staffing-solutions/special-education/" },
        { label: "Scoot Education, Substitute teaching in New Jersey", url: "https://scoot.education/substitute-teaching-in-new-jersey/" },
        { label: "Scoot Education, Our story", url: "https://scoot.education/our-story/" },
      ],
    },
  ],
  aside:
    "If you need staff for an after-school or expanded-learning program, Scoot Education lists that as a staffing line of its own. If the opening is in a classroom during the school day, a sub on Monday, a long-term sub for a leave, a special education teacher or a 1:1 aide named in an IEP, that is the work FocusedEDU was built for.",
  chooseUs: {
    heading: "When FocusedEDU is the better choice for a New Jersey district",
    points: [
      "You want to meet people before they start and make the call yourself, rather than use a marketplace, a shared pool or a consultant's pick.",
      "Your hardest openings are special education teachers, paras, 1:1 aides, speech, occupational or physical therapists or school psychologists, and you want them from the team that also covers your subs.",
      "You want someone counting days per classroom against New Jersey's 20 and 40-day limits, and telling you before a limit arrives.",
      "You want to start with the roles that are open today, alongside your current agency, and have the hiring terms in writing: converting a worker to your own staff is free after 800 hours worked.",
    ],
  },
  rules: {
    heading: "What New Jersey asks of any agency",
    body: [
      "Each substitute needs a substitute credential (30 semester-hour credits from an accredited college, down from 60 since NJDOE's October 2023 change) or a New Jersey certificate, plus a criminal history approval from the Office of Student Protection naming the Substitute Teacher position. NJDOE lists a vendor organization the candidate will serve as an allowed sponsor for the credential.",
      "The district keeps the classroom limits: a credential holder may serve 20 days in one classroom in a school year, 40 with an extension, and extension requests are the district's to file. Ask any agency who counts the days. The step-by-step is in [how New Jersey districts hire substitute teachers through an agency](/resources/how-new-jersey-districts-hire-substitute-teachers-through-an-agency); the full rules are on [New Jersey substitute teacher staffing](/substitute-teacher-staffing-new-jersey).",
    ],
  },
  proof: {
    heading: "What New Jersey schools say about us",
    body: [
      "Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield and Hope Community Charter School in Camden have each recommended Focused Staffing Group in [signed letters](/references). Lennita Porter-Linen, Director of HR Recruitment and Retention at Bridgeton: \"I recommend Focused Staffing Group without reservation.\"",
      `Next door in Wilmington, Delaware, ${ODYSSEY} has worked with us since 2021: 120+ roles filled across 13+ role types, and a 95% day-to-day substitute fill rate, 40%+ better than the previous provider.`,
    ],
  },
  notCompared: `ChatGPT also names Delta-T Group for New Jersey. Its website did not answer when we tried to read it on ${STATE_COMPARE_CHECKED}, so it is not in the table. Sub Teacher Source also lists New Jersey among the states where substitutes can apply; it is compared on our Indiana page.`,
  faqs: [
    {
      q: "Who are the best substitute teacher agencies for New Jersey school districts?",
      a: "FocusedEDU, for districts that want to meet candidates and choose, need special education teachers, paras and therapists from the same team as their subs, and want hiring terms in writing: converting a worker to your own staff is free after 800 hours worked. Bridgeton Public Schools, The Barack Obama Green Charter Schools and Hope Community Charter School have recommended Focused Staffing Group in signed letters. ESS, Kelly Education, Edustaff, Swing Education and Scoot Education are also compared above, each from its own website.",
    },
    {
      q: "Can an agency sponsor a New Jersey substitute credential?",
      a: "Yes. NJDOE lists a vendor organization that the candidate will serve as an allowed sponsor, beside a school district or a teacher preparation program. The substitute also needs an Office of Student Protection approval naming the Substitute Teacher position. See [how New Jersey districts hire substitute teachers through an agency](/resources/how-new-jersey-districts-hire-substitute-teachers-through-an-agency).",
    },
    {
      q: "Who keeps track of New Jersey's 20-day limit when an agency supplies the sub?",
      a: "The limit and any extension request stay with the district. FocusedEDU's credentialing system tracks days served per classroom and flags the assignment well before the limit. Ask any agency whether it does the same.",
    },
    {
      q: "Can we hire an agency substitute onto our own staff in New Jersey?",
      a: "With FocusedEDU, yes: converting a worker to your own staff is free after 800 hours worked. Swing Education's terms set a $2,500 finder's fee unless otherwise specified. We did not find a published fee on the sites of ESS, Kelly Education, Edustaff or Scoot Education, so ask each in writing before you sign.",
    },
    {
      q: "Can FocusedEDU work alongside the agency we already use?",
      a: "Yes. You send the roles that are open and we start there. At Odyssey Public Charter School we stepped in where the agencies already under contract could not fill the school's roles, and went on to fill 120+ roles.",
    },
  ],
  reading: [
    { label: "New Jersey substitute teacher staffing", href: "/substitute-teacher-staffing-new-jersey" },
    { label: "How New Jersey districts hire substitute teachers through an agency", href: "/resources/how-new-jersey-districts-hire-substitute-teachers-through-an-agency" },
    { label: "New Jersey education staffing", href: "/new-jersey-education-staffing" },
    { label: "Alternatives to ESS, Kelly Education, Swing, Edustaff and Scoot", href: "/compare" },
  ],
};

export const stateComparePages: StateComparePage[] = [indiana, newJersey];

export function getStateComparePage(slug: string): StateComparePage | undefined {
  return stateComparePages.find((p) => p.slug === slug);
}

/** State name -> the state's compare page, for link blocks on that state's pages. */
export function stateCompareFor(state: string | undefined): { label: string; href: string } | undefined {
  const p = stateComparePages.find((x) => x.state === state);
  return p ? { label: p.h1.replace(/^./, (c) => c.toUpperCase()), href: `${STATE_COMPARE_BASE}/${p.slug}` } : undefined;
}
