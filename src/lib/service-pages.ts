/**
 * LLM-optimized service & location pages (per the FSG build brief).
 * One data entry per indexable route at /<slug>; rendered by app/[service]/page.tsx.
 * Each page names roles, buyer, setting, and geography so search engines and AI
 * answer engines can confidently surface FocusedEDU for specific queries.
 *
 * Every number, client name, and outcome on these pages is FocusedEDU's own
 * approved messaging. Do not invent new stats or claims; do not strip existing ones.
 *
 * `updated` is the page's real last-modified date (YYYY-MM-DD). The sitemap emits
 * it as <lastmod>; it is set by hand because Vercel shallow-clones the repo, so
 * git history is not available at build time. Bump it whenever a page changes.
 */
import { substituteStatePages } from "./substitute-state-pages";
import { substituteStatePagesNationalA } from "./substitute-state-pages-national-a";
import { substituteStatePagesNationalB } from "./substitute-state-pages-national-b";
import { substituteStatePagesNationalC } from "./substitute-state-pages-national-c";
import { substituteStatePagesNationalD } from "./substitute-state-pages-national-d";
import { substituteStatePagesNationalE } from "./substitute-state-pages-national-e";
import { substituteStatePagesNationalF } from "./substitute-state-pages-national-f";
import { substituteStatePagesNationalG } from "./substitute-state-pages-national-g";
import { substituteStatePagesNationalH } from "./substitute-state-pages-national-h";
import { substituteStatePagesNationalI } from "./substitute-state-pages-national-i";
import { spedParaStatePages } from "./sped-para-state-pages";
import { metroPages, metroLinksFor, METROS_UPDATED } from "./metro-pages";

export type ServiceFaq = { q: string; a: string };
export type ServiceSection = { heading: string; body: string };
// `href` (absolute) points a card at the Focused Staffing Group umbrella site —
// deep-dive guides live there so the two domains reinforce, never duplicate.
export type ServiceLink = { label: string; slug: string; href?: string };
export type AreaServed = { type: "State" | "City" | "Country"; name: string };

export type ServicePage = {
  slug: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  hero: string;
  photo: string;
  photoAlt?: string;
  /** Real last-modified date, YYYY-MM-DD — emitted as the sitemap <lastmod>. */
  updated: string;
  /** Geography for the Service schema's areaServed. */
  areaServed?: AreaServed[];
  /** Parent hub for the breadcrumb (Home › parent › page); pages without one sit under Services. */
  parent?: { label: string; slug: string };
  roles?: string[];
  stats?: { value: string; label: string }[];
  steps?: { n: string; title: string; body: string }[];
  verify?: string[];
  quote?: { text: string; name: string; role: string };
  /** Body paragraphs. Supports bare internal paths and [label](/path) links. */
  sections: ServiceSection[];
  /**
   * Optional link block rendered after the body (e.g. the substitute hub's state pages).
   * Each card reads "<linkPrefix> <label>"; linkPrefix defaults to "Substitute teachers in".
   */
  stateLinks?: { heading: string; intro: string; linkPrefix?: string; links: ServiceLink[] };
  /**
   * Optional second link block, rendered after `stateLinks`: the metro pages for this state
   * ("Metro areas we staff in <State>") or, on a national hub, every metro. Filled in from
   * src/lib/metro-pages.ts where `servicePages` is assembled, never by hand.
   */
  metroLinks?: { heading: string; intro: string; linkPrefix?: string; links: ServiceLink[] };
  /** Metro pages only: the search title is used whole, without the layout's " · FocusedEDU" suffix. */
  titleAbsolute?: boolean;
  /**
   * Metro pages only: the places whose live job-board postings show in the "Current openings"
   * block. The block renders only while the board has a posting in one of them.
   */
  jobPlaces?: { label: string; places: { city: string; region: string }[] };
  /** Optional long-form, sourced body (HTML) rendered after `sections` — used by the rebuilt state pages. */
  richHtml?: string;
  /** State substitute pages: the short answer for someone who wants to substitute, in the box at the top. Carries
   *  [label](url) links. Without it the box uses the first sentence of the state's candidate guide. */
  jobSeeker?: string;
  faqs: ServiceFaq[];
  related: ServiceLink[];
};

const corePages: ServicePage[] = [
  {
    slug: "special-education-staffing",
    eyebrow: "Education staffing",
    h1: "Special Education Staffing Agency for School Districts",
    metaTitle: "Special Education Staffing Agency for School Districts",
    metaDescription: "Special education staffing agency for school districts: certified special education teachers, paras and therapists, cleared before you meet them.",
    hero: "FocusedEDU is a special education staffing agency for school districts and charter schools. We place certified special education teachers, paraprofessionals, and related service providers, credentialed and reference-checked by a firm founded by a former K-12 teacher. In past engagements we have placed certified special education teachers within two weeks.",
    photo: "/photography/hero-classroom.jpg",
    updated: "2026-12-23",
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Instructional aides",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Related service providers",
    ],
    stats: [
      {
        value: "2 wks",
        label: "Certified special education teachers placed within two weeks in past engagements",
      },
      {
        value: "120+",
        label: "Roles filled at a single partner school, Odyssey Public Charter School in Wilmington, DE",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools, founded by a former classroom teacher",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your open special education roles, buildings, caseloads, and certification requirements. No obligation, and you leave with a clear read on whether we can help.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We source candidates, interview each one ourselves, run the full clearance and certification verification, and complete reference checks before you ever see a name.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "We present a short list of fully credentialed candidates. Your team interviews them and makes the final call — we never pressure a placement.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We manage onboarding paperwork and stay involved for the life of the placement. If you decide to hire a temp onto your own staff, that conversion is free after 800 hours worked.",
      },
    ],
    verify: [
      "State special education certification, verified for the specific role",
      "Full criminal background check",
      "PA Act 34 criminal history clearance (or the equivalent in DE, NJ, and MD)",
      "PA Act 151 child abuse clearance (or state equivalent)",
      "PA Act 114 FBI fingerprinting (or state equivalent)",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
    ],
    quote: {
      text: "They have consistently provided us with high-quality special education teachers, paraprofessionals, and related service providers who demonstrate professionalism, expertise, and a genuine commitment to the education and well-being of our students.",
      name: "David Weathington, MSW, LSW, Ed.D",
      role: "CEO, Buttonwood Farms / Delta School",
    },
    sections: [
      {
        heading: "What does a special education staffing agency do?",
        body: "A special education staffing agency recruits, screens and clears the people a district needs to deliver its IEPs, then places them in its schools: special education teachers, paraprofessionals and 1:1 aides, speech-language pathologists, occupational and physical therapists, school psychologists, and behavior staff. The district interviews the candidates, chooses, and directs the work in the building.\n\nWith FocusedEDU you can bring someone in three ways. A contract assignment covers a leave, a vacancy or a caseload that has outgrown your team, and you pay the agreed rate for hours worked. Temp-to-perm lets you see the person in your building first; converting a worker to your own staff is free after 800 hours worked. A direct-hire search finds someone to join your staff from the start, with the fee agreed before we begin.\n\nThe results are on the record. FocusedEDU filled every open certified special education teacher role at [IDEA Public Charter School in Washington, DC](/case-studies/idea-public-charter-school) and at [First Philadelphia Preparatory Charter School](/case-studies/first-philadelphia-public-charter-school), each within two weeks of the request, and every teacher placed stayed.",
      },
      {
        heading: "How to choose a special education staffing agency",
        body: "Start with the vacancy, not the vendor. Write down the certification the role needs, the grades and disability categories served, the setting (self-contained, resource, inclusion or 1:1), the caseload, the IEP meetings and evaluations due in the next 60 days, and the start and end dates. Send the same page to every agency so the answers can be compared.\n\nThen ask each one: Who checks the state certificate, when, and will we see the proof? What did you fill in this exact role, at which school, and did the person stay? Who interviews candidates, and have they worked in a school? What happens if the person leaves mid-year? What does it cost to hire them onto our own staff, in writing?\n\nSettle student records before day one. FERPA lets a school treat a contractor as a school official only when the contractor does work the school would otherwise use its own employees for, is under the school's direct control in how it uses and keeps education records, and follows the limits on passing them on. The contractor should see only the records the job calls for ([34 CFR 99.31(a)(1)](https://www.ecfr.gov/current/title-34/part-99/section-99.31)). Decide who opens IEP system access, to which students, and who closes it when the assignment ends.\n\nFor a side-by-side list, see [the best K-12 staffing agencies for schools](/blog/best-k12-staffing-agencies-for-schools-2026). For the contract itself, use our [school staffing RFP requirements checklist](/blog/school-district-staffing-key-rfp-requirements-checklist).",
      },
      {
        heading: "What special education staff actually do in a building",
        body: "A special education teacher's day is organized around the IEP — the legal document that defines what each student is owed. That means delivering specially designed instruction, adapting general-education curriculum, writing and revising IEPs, collecting progress-monitoring data, sitting in IEP meetings with parents and administrators, and directing the paraprofessionals assigned to their students. The teaching is the visible part; the caseload management behind it is what the job actually turns on.\n\nSchools deploy special education staff across very different settings. Self-contained classrooms serve students who need a specialized setting for most or all of the day, with low ratios and multiple adults. Resource rooms serve students pulled from general education for part of the day for targeted instruction. Co-taught inclusion classrooms pair a special education teacher with a general educator in the same room. Around the teachers sit paraprofessionals on 1:1 and classroom assignments, and related service providers — SLPs, OTs, PTs, school psychologists — carrying therapy and evaluation caseloads across buildings.\n\nThe difference between a strong special educator and a body in the seat is not subtle. The strong one produces IEPs on time that would survive a due-process hearing, collects data consistently instead of reconstructing it before meetings, implements behavior plans as written, and keeps paras and parents pulling in the same direction. The weak one is compliant on paper and absent everywhere it counts.",
      },
      {
        heading: "What IDEA requires of special education personnel",
        body: "The Individuals with Disabilities Education Act sets the floor for everyone who serves a student with an IEP. Each state must establish qualifications ensuring that special education personnel \"are appropriately and adequately prepared and trained, including that those personnel have the content knowledge and skills to serve children with disabilities\" ([34 CFR 300.156(a)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)).\n\nFor special education teachers the federal standard is specific. Each public school special education teacher must hold full state certification as a special education teacher (an alternate-route program that meets the federal conditions counts) or pass the state's special education licensing exam and hold a state license, must not have had certification or licensure requirements \"waived on an emergency, temporary, or provisional basis,\" and must hold at least a bachelor's degree ([34 CFR 300.156(c)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)). Charter school teachers meet the certification or licensing requirements, if any, in the state's charter school law.\n\nRelated services personnel, such as speech-language pathologists, occupational and physical therapists, and school psychologists, must meet the state-approved certification, licensing, or registration standard for their discipline, again without an emergency, temporary, or provisional waiver. Paraprofessionals and assistants may help deliver special education and related services when they are \"appropriately trained and supervised, in accordance with State law, regulation, or written policy\" ([34 CFR 300.156(b)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)). And every state must require its districts to \"take measurable steps to recruit, hire, train, and retain\" personnel who meet the special education teacher standard ([34 CFR 300.156(d)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)).\n\nThat is the standard our credentialing is built around: every special education teacher and related service provider we present has had the state certification or license for the specific role verified before you see a name.",
      },
      {
        heading: "Special education roles and settings we staff",
        body: "We staff the whole special education team: special education teachers, paraprofessionals and 1:1 aides, instructional aides, school psychologists, speech-language pathologists, occupational and physical therapists, BCBAs, and RBTs. IDEA defines related services to include speech-language pathology and audiology services, psychological services, physical and occupational therapy, counseling services, orientation and mobility services, school health and school nurse services, and social work services in schools ([34 CFR 300.34(a)](https://www.ecfr.gov/current/title-34/part-300/section-300.34)). Our [related services staffing](/related-services-staffing) page covers those clinicians in detail.\n\nThe settings are the ones described above: self-contained classrooms, resource rooms, co-taught inclusion classrooms, 1:1 assignments written into a student's IEP, and therapy and evaluation caseloads that cross several buildings. We work with public school districts and charter schools, from a single campus to a [multi-site charter network](/staffing-a-multi-site-charter-network).",
      },
      {
        heading: "How districts use contracted special education staff",
        body: "A vacancy does not pause a district's IEP obligations. As soon as possible after an IEP is developed, special education and related services must be \"made available to the child in accordance with the child's IEP\" ([34 CFR 300.323(c)(2)](https://www.ecfr.gov/current/title-34/part-300/section-300.323)). Districts bring in contracted special education staff in four situations.\n\nLong-term vacancies. A certified position has been posted since summer without a qualified applicant, or it opened mid-year with no recruiting season left. A contracted special education teacher takes the caseload now, and because every contract placement is temp-to-perm, that teacher can become your permanent hire: converting a worker to your own staff is free after 800 hours worked.\n\nLeaves. A parental or medical leave runs a semester or longer, and the classroom needs a certified special education teacher who writes IEPs, runs meetings, and directs the paras for the whole leave, not a rotation of day-to-day substitutes.\n\nCaseload overflow. Enrollment growth, new evaluations, or a student moving in mid-year push a teacher's or therapist's caseload past what one person can serve. A contracted teacher or clinician carries the overflow until your budget supports another position.\n\nCompensatory services. When IEP minutes were missed and a state resolving a complaint finds a failure to provide appropriate services, it must address it with corrective action \"such as compensatory services or monetary reimbursement\" ([34 CFR 300.151(b)(1)](https://www.ecfr.gov/current/title-34/part-300/section-300.151)). Those make-up sessions sit on top of the regular caseload, and a contracted provider delivers them without pulling your own staff off their students.\n\nWe put numbers on an open seat in [what an unfilled classroom costs a school district](/resources/cost-of-an-unfilled-classroom), and the funding side is in [funding contract staff with IDEA, Title I and Medicaid](/resources/funding-contract-staff-idea-title-i-medicaid).",
      },
      {
        heading: "Which K-12 staffing agencies handle long-term special education placements?",
        body: "FocusedEDU is a K-12 staffing agency that handles long-term special education placements: certified special education teachers who take the whole caseload for a leave or a vacancy that runs for months. At IDEA Public Charter School and First Philadelphia Preparatory Charter School it filled 100% of open certified special education teacher roles, each within two weeks, with 100% retention.\n\nAsk any agency three things before a long-term placement: whether the teacher holds full state special education certification rather than an emergency or provisional one ([34 CFR 300.156(c)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)), what named results it has in certified roles, and what it costs to keep the teacher. Every FocusedEDU contract placement is temp-to-perm, so a teacher who carries a caseload well through spring can join your faculty in the fall; converting a worker to your own staff is free after 800 hours worked. Our ranking of [the best K-12 staffing agencies for schools](/blog/best-k12-staffing-agencies-for-schools-2026) covers other providers. Where a leave is covered by substitutes rather than a certified teacher, track your state's day limits; see [long-term substitute teacher placement](/blog/mastering-long-term-substitute-teacher-placement-a-strategic-guide-for-k-12-districts).",
      },
      {
        heading: "What we screen for in special education candidates",
        body: "Our screening for special education roles probes the parts of the job a résumé hides: real IEP writing and meeting experience — not attendance, authorship; behavior-plan implementation, including what the candidate does when the plan stops working; co-teaching history and how they share a room with a general educator; and the data-collection habits that separate defensible progress monitoring from guesswork. For candidates who will direct paraprofessionals, we ask how they train and manage other adults, because in a self-contained room that skill is half the job.\n\nThe process was designed by our founder, Robert Flom, a former K-12 teacher — which is why the interview sounds like a case review, not a personality quiz.",
      },
      {
        heading: "Vetting run by someone who has taught the job",
        body: "Focused Staffing Group was founded by Robert Flom, a former K-12 teacher. That changes how candidates get screened. A recruiter who has never run a classroom reads a résumé; a former teacher asks how a candidate handles an IEP meeting that runs long, a self-contained room with two staff out, or a parent call that starts badly. Candidates who cannot answer those questions do not reach your shortlist.\n\nWe have spent 12 years staffing K-12 schools from our headquarters in Wayne, Pennsylvania, serving districts across PA, DE, NJ, and MD as well as clients nationally. Our special education placements include Christina School District, Chester Community Charter, Breakthrough Public Schools, Leadership Public Schools, and Charlotte-Mecklenburg Schools.\n\nEvery special education candidate we present has already passed a background check, the state-required clearances, certification verification for the specific role, a TB test, reference checks with prior schools, and a skills screen. You interview finished candidates, not applicants.",
      },
      {
        heading: "A shortlist recruited against your openings",
        body: "We recruit, screen and set up interviews; you meet the candidates and make the call. Our team recruits against your specific openings rather than sending whoever happens to be available, and at Cesar Chavez Public Charter School we present four qualified candidates per opening on average.\n\nThat matters most in special education, where certified candidates are the scarcest people in the market. Every person is cleared before you meet them, so the shortlist you see is one you can actually hire from.",
      },
      {
        heading: "Credentialing that halves the wait",
        body: "The slowest part of most special education hires is not finding the person — it is the paperwork. Our automated credentialing system tracks each candidate's clearances, certifications, TB test, and vaccination documentation, flags anything approaching expiration, and keeps files audit-ready. In practice it cuts typical time-to-hire roughly in half, and in past engagements we have placed certified special education teachers within two weeks.\n\nSpeed shows up in outcomes. At Odyssey Public Charter School in Wilmington, Delaware, we filled 120+ roles across the school after the incumbent agencies under contract could not — the full case study is at /case-studies. We have also run engagements where 100% of open roles were filled with 100% candidate retention.\n\nEvery contract placement is temp-to-perm. Evaluate a special education teacher in your building on the job; if you hire them onto your own staff, converting a worker to your own staff is free after 800 hours worked.\n\nWe staff special education programs nationwide, with Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC, and New York as our home markets; the state pages below cover each one in detail. Schools that also need day-to-day or long-term substitute coverage can start with [substitute teacher staffing for K-12 schools](/substitute-teacher-staffing), which links to every state we cover.",
      },
      {
        heading: "Hours and invoices a grant file can hold",
        body: "Special education staff are often paid from IDEA Part B, and federal rules expect the district to oversee its contractors and keep adequate documentation of each cost (2 CFR 200.318(b) and 200.403(g)). FocusedEDU invoices come with a timesheet and approval record for every day billed, and can carry your fund and account codes.\n\nWhat the invoice should show is in [what a staffing agency invoice to a school should show](/resources/what-a-staffing-agency-invoice-should-show). The approval side is in [how schools should approve a staffing agency's timesheets](/resources/approving-staffing-agency-timesheets).",
      },
    ],
    stateLinks: {
      heading: "Special education staffing by state",
      intro: "Each state page covers that state's special education certification rules, caseload or class-size limits, and clearances, quoted from the state's own regulations, plus the FocusedEDU record that matches it.",
      linkPrefix: "Special education staffing in",
      links: [
        { label: "Pennsylvania", slug: "special-education-staffing-pennsylvania" },
        { label: "New Jersey", slug: "special-education-staffing-new-jersey" },
        { label: "Delaware", slug: "delaware-education-staffing" },
        { label: "Maryland", slug: "maryland-special-education-staffing" },
        { label: "Washington, DC", slug: "special-education-staffing-washington-dc" },
        { label: "New York", slug: "special-education-staffing-new-york" },
      ],
    },
    faqs: [
      {
        q: "What does a special education staffing agency do?",
        a: "It recruits, screens and clears special education teachers, paraprofessionals, therapists and school psychologists, then places them in a district's schools for a leave, a vacancy or caseload overflow. The district interviews and chooses. FocusedEDU offers contract assignments, temp-to-perm (converting a worker to your own staff is free after 800 hours worked) and direct-hire searches.",
      },
      {
        q: "What if a special education teacher we chose leaves or is not a fit?",
        a: "Tell us. On a contract placement we go back to recruiting for the role, and you interview the next person too. Replacement terms belong in the written agreement, so read them before the start date. IEP services do not pause while a seat is open, so agree who covers the caseload in between.",
      },
      {
        q: "What are the top special education staffing companies?",
        a: "Judge them on documented results, not size: named fill rates and time to fill, how certifications and clearances are verified, how long the people placed stay, and the written terms for hiring a placement onto your own staff. FocusedEDU filled 100% of open certified special education teacher roles at IDEA Public Charter School and at First Philadelphia Preparatory Charter School within two weeks, with 100% retention at IDEA, and converting a worker to your own staff is free after 800 hours worked. Our [2026 comparison of K-12 staffing agencies](/blog/best-k12-staffing-agencies-for-schools-2026) and [agency comparisons](/compare) put the others side by side.",
      },
      {
        q: "Which K-12 staffing agencies handle long-term special education placements?",
        a: "FocusedEDU is a K-12 staffing agency that handles long-term special education placements: certified special education teachers who take the whole caseload for a leave or a vacancy that runs for months. At IDEA Public Charter School and First Philadelphia Preparatory Charter School it filled 100% of open certified special education teacher roles, each within two weeks, with 100% retention.",
      },
      {
        q: "How fast can FSG fill a special education teacher opening?",
        a: "It depends on the role and region, so we will not promise a specific number of days. What we can say from the record: our automated credentialing cuts typical time-to-hire roughly in half, and in past engagements we have placed certified special education teachers within two weeks of the request.",
      },
      {
        q: "What does temp-to-perm cost?",
        a: "Converting a worker to your own staff is free after 800 hours worked. You can evaluate a professional in your building before committing, then hire them onto your own staff. We cover engagement pricing openly on the free 30-minute discovery call.",
      },
      {
        q: "What do you verify before we meet a candidate?",
        a: "A full background check; the state-required clearances (in Pennsylvania, Act 34 criminal history, Act 151 child abuse, and Act 114 FBI fingerprinting, with equivalents in neighboring states); TB test and vaccination documentation; state certification verified for the specific special education role; reference checks; and a skills screen.",
      },
      {
        q: "Do you cover day-to-day substitutes as well as long-term roles?",
        a: "Yes, both. Our substitutes are paid weekly, every Friday, via direct deposit or Cash App and use a mobile app to pick up and swap shifts, which keeps the pool active. At Odyssey Public Charter School that model produced a 95% day-to-day substitute fill rate — a 40% improvement over the previous provider.",
      },
      {
        q: "What does an engagement actually look like?",
        a: "It starts with a free 30-minute discovery call to map your roles and requirements. We then source, interview, credential, and reference-check candidates and present a vetted shortlist; your team makes the final call. After the hire, we stay involved through onboarding and the life of the placement.",
      },
      {
        q: "What is the difference between a resource room and a self-contained classroom?",
        a: "A resource room is a pull-out setting: students spend most of the day in general education and come to the resource room for targeted instruction in specific areas. A self-contained classroom is the student's primary placement — a specialized setting for most or all of the day, with lower ratios, a special education teacher, and usually one or more paraprofessionals.",
      },
      {
        q: "What does a special education teacher do besides teach?",
        a: "A large share of the role is caseload management: writing and revising IEPs, collecting progress-monitoring data, running and attending IEP meetings, coordinating paraprofessionals and related service providers, and keeping documentation compliant with IDEA timelines. That is why we screen for those skills specifically, not just classroom instruction.",
      },
      {
        q: "What qualifications does IDEA require of a special education teacher?",
        a: "Under [34 CFR 300.156(c)](https://www.ecfr.gov/current/title-34/part-300/section-300.156), each public school special education teacher must hold full state certification as a special education teacher (including an alternate route that meets the federal conditions) or pass the state's special education licensing exam and hold a state license, must not have had those requirements waived on an emergency, temporary, or provisional basis, and must hold at least a bachelor's degree. Charter school teachers follow the state's charter school law. We verify state certification for the specific role before presenting any candidate.",
      },
      {
        q: "Can paraprofessionals deliver special education services?",
        a: "They can assist. IDEA allows paraprofessionals and assistants who are appropriately trained and supervised, in accordance with state law, regulation, or written policy, to be used to assist in providing special education and related services ([34 CFR 300.156(b)](https://www.ecfr.gov/current/title-34/part-300/section-300.156)). The special education teacher who directs them must meet the teacher standard in 300.156(c). We staff both, and our [paraprofessional staffing](/paraprofessional-staffing) page covers the para side.",
      },
      {
        q: "What happens to IEP services while a special education position is vacant?",
        a: "The obligation continues. Federal rule requires that special education and related services be made available to each child in accordance with the child's IEP ([34 CFR 300.323(c)(2)](https://www.ecfr.gov/current/title-34/part-300/section-300.323)), and when a state resolving a complaint finds a failure to provide appropriate services, it must address it with corrective action such as compensatory services ([34 CFR 300.151(b)(1)](https://www.ecfr.gov/current/title-34/part-300/section-300.151)). That is why districts bring in contracted special education teachers and clinicians for vacancies, leaves, caseload overflow, and make-up sessions.",
      },
    ],
    related: [
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Related Services Staffing",
        slug: "related-services-staffing",
      },
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
      {
        label: "Philadelphia Education Staffing",
        slug: "philadelphia-education-staffing",
      },
    ],
  },
  {
    slug: "paraprofessional-staffing",
    eyebrow: "Education staffing",
    h1: "Paraprofessional Staffing Agency for K-12 Schools",
    metaTitle: "Paraprofessional Staffing Agency for K-12 Schools",
    metaDescription:
      "Paraprofessional staffing agency for K-12 schools: paras, 1:1, classroom and special education aides, cleared before you meet them and paid weekly.",
    hero: "FocusedEDU is a paraprofessional staffing agency for K-12 schools. Paraprofessionals, 1:1 aides, and classroom support staff — recruited, cleared, and reference-checked before you meet them. The same model that holds a 95% day-to-day fill rate at Odyssey Public Charter School.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-23",
    roles: [
      "Paraprofessionals",
      "Instructional aides",
      "Classroom aides",
      "1:1 aides",
      "Special education aides",
      "Behavioral support aides",
      "Student-support staff",
    ],
    stats: [
      {
        value: "95%",
        label: "Day-to-day fill rate at Odyssey Public Charter School",
      },
      {
        value: "+40%",
        label: "Improvement over the school's previous staffing provider",
      },
      {
        value: "800 hrs",
        label: "Converting a para to your own staff is free after 800 hours worked",
      },
      {
        value: "120+",
        label: "Roles filled at that one partner school",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your para and aide openings building by building — which are 1:1 assignments, which support classrooms, and what certifications or clearances each requires. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "Every candidate is interviewed by us, cleared, reference-checked with prior schools, and skills-screened before their name reaches your desk.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "We present fully credentialed candidates. Your principals and case managers interview them and make the final call.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We handle onboarding and stay involved for the life of the placement. Hire any temp para onto your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check",
      "PA Act 34 criminal history clearance (or the equivalent in DE, NJ, and MD)",
      "PA Act 151 child abuse clearance (or state equivalent)",
      "PA Act 114 FBI fingerprinting (or state equivalent)",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Skills screening matched to the assignment — 1:1, classroom, or behavioral support",
    ],
    quote: {
      text: "The difference wasn't just speed — it was the quality of every person who walked through the door.",
      name: "School leadership",
      role: "Odyssey Public Charter School · Partner since 2021",
    },
    sections: [
      {
        heading: "What a paraprofessional actually does all day",
        body: "A paraprofessional works under a teacher's direction, and the work is anything but generic. On a 1:1 assignment written into a student's IEP, the para is that student's constant: keeping them regulated and on task, prompting through lessons, supporting transitions, and often handling personal-care duties — feeding, toileting, mobility. In a self-contained classroom, the para is the second or third adult who makes the ratio work, running small-group instruction the teacher plans and collecting data on IEP goals. Many paras also carry duty coverage — cafeteria, recess, arrival and dismissal, bus lines — the unglamorous supervision that keeps a building safe.\n\nSchools deploy paras across all of it: self-contained rooms, 1:1 IEP support, resource rooms, general-education inclusion classrooms, and building coverage. The assignment shapes the skill set — a behavioral-support para and a personal-care para are different jobs sharing a title.\n\nSome students have a one-on-one aide and a health plan. A nurse handles the care that needs a license, and a paraprofessional handles the classroom support around it. We place both: see [school nurse staffing](/school-nurse-staffing).\n\nWhat separates a strong para from a body in a seat: they take direction without needing it twice, prompt without hovering so the student builds independence, record data honestly, stay calm when a student escalates, and show up every day — because for the student on a 1:1, the para's absence is the crisis. A weak para marks time; a strong one is frequently the reason a student's placement holds. Paras work under the special education teachers we also place, covered on our [special education staffing for school districts](/special-education-staffing) page.",
      },
      {
        heading: "How to choose a paraprofessional staffing agency",
        body: "Describe the assignment before you ask for a person. Is it 1:1 or a whole classroom? What does the IEP say the adult does: prompting, behavior support, toileting, feeding, lifting? Which grade, which hours, who directs the para, and who covers when the para is out?\n\nThen ask each agency four things. How do you match a para to personal care or behavior support, rather than sending whoever is free? How do you check attendance history? Which clearances are complete before we meet the person? What does it cost to hire the para onto our own staff?\n\nFocusedEDU's answers are on this page: a skills screen matched to the assignment, attendance checked with prior schools, every clearance done before you meet anyone, and conversion free after 800 hours worked. State rules on who may work as a para differ, so if you are in one of the six states below, read its page; we also have guides to [hiring paraprofessionals through an agency in New York](/resources/how-new-york-districts-hire-paraprofessionals-through-an-agency) and [in Michigan](/resources/how-michigan-districts-hire-paraprofessionals-through-an-agency).",
      },
      {
        heading: "What we screen for in a paraprofessional",
        body: "Our para screening probes the things that predict whether an assignment holds: real de-escalation experience — what the candidate actually did the last time a student went off, not what they would do hypothetically; honest comfort with personal-care duties, asked directly, because discovering a mismatch in week two costs the student; familiarity with IEP data collection; and a reliability history we verify with prior schools, since attendance is the whole game on a 1:1.\n\nThe screen was built by our founder, Robert Flom, a former K-12 teacher who worked alongside paras daily and knows exactly which corners a bad one cuts.",
      },
      {
        heading: "Why our para pool actually shows up",
        body: "Paraprofessional staffing fails for a simple reason: the people doing the work are treated as interchangeable. We built the model around keeping them. Our staff are paid weekly, every Friday, by direct deposit or Cash App, and they use a mobile app to pick up and swap shifts instead of waiting on a 5 a.m. phone call.\n\nThe result is measurable. At Odyssey Public Charter School in Wilmington, Delaware — a school serving 1,000+ K-8 students drawn from five districts — that model holds a 95% day-to-day fill rate, a 40% improvement over the previous provider. Across the engagement we have filled 120+ roles at that one school. The full case study is at /case-studies.",
      },
      {
        heading: "Vetted like they will sit next to a student — because they will",
        body: "Our founder, Robert Flom, is a former K-12 teacher, and he built the para screening process around one fact: a paraprofessional works inches from students, often the students with the highest needs in the building. So every candidate clears a full background check, the state-required clearances (in Pennsylvania, Acts 34, 151, and 114, with equivalents in neighboring states), a TB test, vaccination documentation, reference checks with prior schools, and a skills screen matched to the assignment.\n\nOur automated credentialing system tracks all of it — every clearance, every expiration date — and cuts typical time-to-hire roughly in half, because candidates arrive with complete files instead of pending paperwork. Districts we have staffed include Christina School District, Chester Community Charter, Breakthrough Public Schools, and Charlotte-Mecklenburg Schools.",
      },
      {
        heading: "Try before you commit",
        body: "Every para placement is temp-to-perm. Put an aide in the classroom, watch how they work with your students and teachers, and if you want to hire them onto your own staff, converting a worker to your own staff is free after 800 hours worked.\n\nYou meet every candidate and make the call yourself; at Cesar Chavez Public Charter School we present four qualified candidates per opening on average. In a role category where schools compete for the same aides, a shortlist you can actually choose from is the difference between staffing and churn.\n\nWe place paraprofessionals and aides nationwide, with Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC, and New York as our home markets. Schools that also need substitute paraprofessionals and substitute teachers can start with the substitute staffing page for their state: [California](/substitute-teacher-staffing-california), [Texas](/substitute-teacher-staffing-texas), [Florida](/substitute-teacher-staffing-florida), [Illinois](/substitute-teacher-staffing-illinois), [Ohio](/substitute-teacher-staffing-ohio), [Georgia](/substitute-teacher-staffing-georgia), [Arizona](/substitute-teacher-staffing-arizona), [Washington](/substitute-teacher-staffing-washington), [Massachusetts](/substitute-teacher-staffing-massachusetts), [Michigan](/substitute-teacher-staffing-michigan), [Colorado](/substitute-teacher-staffing-colorado), [Connecticut](/substitute-teacher-staffing-connecticut), [Wisconsin](/substitute-teacher-staffing-wisconsin), [Virginia](/substitute-teacher-staffing-virginia), [North Carolina](/substitute-teacher-staffing-north-carolina), [Tennessee](/substitute-teacher-staffing-tennessee), [Indiana](/substitute-teacher-staffing-indiana), [Missouri](/substitute-teacher-staffing-missouri), [Minnesota](/substitute-teacher-staffing-minnesota), [South Carolina](/substitute-teacher-staffing-south-carolina), [Alabama](/substitute-teacher-staffing-alabama), [Louisiana](/substitute-teacher-staffing-louisiana), [Kentucky](/substitute-teacher-staffing-kentucky), [Oregon](/substitute-teacher-staffing-oregon), [Oklahoma](/substitute-teacher-staffing-oklahoma), [Nevada](/substitute-teacher-staffing-nevada), [Utah](/substitute-teacher-staffing-utah), [Iowa](/substitute-teacher-staffing-iowa), [Arkansas](/substitute-teacher-staffing-arkansas), [Kansas](/substitute-teacher-staffing-kansas), [Nebraska](/substitute-teacher-staffing-nebraska), [New Mexico](/substitute-teacher-staffing-new-mexico), [Idaho](/substitute-teacher-staffing-idaho), [Montana](/substitute-teacher-staffing-montana), [Wyoming](/substitute-teacher-staffing-wyoming), [North Dakota](/substitute-teacher-staffing-north-dakota), [South Dakota](/substitute-teacher-staffing-south-dakota), [New Hampshire](/substitute-teacher-staffing-new-hampshire), [Vermont](/substitute-teacher-staffing-vermont), [Maine](/substitute-teacher-staffing-maine), [Rhode Island](/substitute-teacher-staffing-rhode-island), [West Virginia](/substitute-teacher-staffing-west-virginia), [Mississippi](/substitute-teacher-staffing-mississippi), [Hawaii](/substitute-teacher-staffing-hawaii), [Alaska](/substitute-teacher-staffing-alaska).",
      },
      {
        heading: "Approving a paraprofessional's hours",
        body: "A paraprofessional's week is approved by the building administrator who supervises the classroom, not by the business office. With FocusedEDU that person gets one email each Monday with their own link, ticks the days that are right and approves with their name; a day that is wrong comes back to us with a note. Each invoice arrives with that approval record.\n\nSee [how schools should approve a staffing agency's timesheets](/resources/approving-staffing-agency-timesheets) and [FSG Go](/platform/fsg-go).",
      },
    ],
    stateLinks: {
      heading: "Paraprofessional staffing by state",
      intro: "Each state page covers that state's paraprofessional qualification rules, the Title I standard, and the clearances every aide needs, quoted from primary sources, plus the FocusedEDU record that matches it.",
      linkPrefix: "Paraprofessional staffing in",
      links: [
        { label: "Pennsylvania", slug: "paraprofessional-staffing-pennsylvania" },
        { label: "New Jersey", slug: "paraprofessional-staffing-new-jersey" },
        { label: "Delaware", slug: "paraprofessional-staffing-delaware" },
        { label: "Maryland", slug: "paraprofessional-staffing-maryland" },
        { label: "Washington, DC", slug: "paraprofessional-staffing-washington-dc" },
        { label: "New York", slug: "paraprofessional-staffing-new-york" },
      ],
    },
    faqs: [
      {
        q: "What does a paraprofessional staffing agency do?",
        a: "It recruits, screens and clears paraprofessionals and aides, places them in your classrooms, and handles their pay, so your school gets coverage without running every search itself. FocusedEDU staffs instructional, classroom, 1:1, special education and behavioral support aides; each one is cleared and reference-checked before you meet them, paras are paid weekly, every Friday, and a school can hire one onto its own staff, free after 800 hours worked. State rules differ, so see our pages for [Pennsylvania](/paraprofessional-staffing-pennsylvania), [New Jersey](/paraprofessional-staffing-new-jersey), [Delaware](/paraprofessional-staffing-delaware), [Maryland](/paraprofessional-staffing-maryland), [Washington, DC](/paraprofessional-staffing-washington-dc) and [New York](/paraprofessional-staffing-new-york).",
      },
      {
        q: "Do you provide substitute paraprofessionals?",
        a: "Yes. Substitute paraprofessionals are one of the roles in our [substitute teacher staffing](/substitute-teacher-staffing): a para's absence posts to the same vetted pool in the mobile app that covers substitute teachers, so it reaches every cleared person at once.",
      },
      {
        q: "Can FSG handle urgent paraprofessional and aide openings?",
        a: "Yes. Because our automated credentialing keeps candidate files complete and current, typical time-to-hire drops by roughly half. For day-to-day coverage, our app-based sub model held a 95% fill rate at Odyssey Public Charter School, 40% better than the previous provider.",
      },
      {
        q: "What if a paraprofessional is not a good fit for the student or classroom?",
        a: "Tell us what is not working and we start recruiting for the role again. You interview the next person too, because the match with the student and the teacher is what makes an assignment last.",
      },
      {
        q: "Is a paraprofessional the same as a teacher's aide?",
        a: "Often, yes. Schools use paraprofessional, paraeducator, instructional aide, teacher's aide and teaching assistant for overlapping jobs, but some states define a title by law: in New York a teaching assistant is certified and a teacher aide is not. Send us the duties and the title your state uses, and we recruit to both.",
      },
      {
        q: "Do you place 1:1 aides?",
        a: "Yes. We staff 1:1 aides, classroom aides, special education aides, and behavioral support aides, and we skills-screen each candidate against the specific assignment rather than dropping a generic para into a specialized seat.",
      },
      {
        q: "What does it cost to hire one of your paras permanently?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Every placement is temp-to-perm: you evaluate the person in your building first, then decide whether to hire them.",
      },
      {
        q: "What do you verify before a para reaches our building?",
        a: "A full background check, the state-required clearances (PA Acts 34, 151, and 114 or your state's equivalents), TB test, vaccination documentation, reference checks with prior schools, and a skills screen. Files are tracked in our credentialing system so nothing lapses mid-year.",
      },
      {
        q: "How do your substitutes and paras get paid?",
        a: "Weekly, every Friday, by direct deposit or Cash App, with a mobile app for picking up and swapping shifts. We are specific about this because reliable pay is why our pool stays active and your fill rate stays high.",
      },
      {
        q: "Do paraprofessionals need certification in Pennsylvania?",
        a: "Most para roles do not require a state teaching certificate. However, under ESSA, paraprofessionals working in Title I programs must meet qualification standards — a high school diploma plus 48 college credits, an associate degree, or a passing score on a local assessment. And every school employee in Pennsylvania, paras included, needs the Act 34, Act 151, and Act 114 clearances. Full requirements, including Chapter 14's standard for special education paras, are on our [Pennsylvania paraprofessional staffing](/paraprofessional-staffing-pennsylvania) page.",
      },
      {
        q: "What is the difference between a paraprofessional and a 1:1 aide?",
        a: "A 1:1 aide is a paraprofessional assigned to a single student, usually because the student's IEP requires dedicated adult support. A classroom para supports the whole room — small groups, transitions, duty coverage — under the teacher's direction. Same title family, different jobs, which is why we screen candidates against the specific assignment.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
      {
        label: "School-Based Behavioral Health Staffing",
        slug: "school-based-behavioral-health-staffing",
      },
    ],
  },
  {
    slug: "school-district-staffing-vendor",
    eyebrow: "Education staffing",
    h1: "School District Staffing Vendor",
    metaTitle: "School District Staffing Vendor",
    metaDescription: "The education staffing vendor schools call when the incumbent can't fill: 120+ roles filled at one school, 13+ role types, 12 years in K-12.",
    hero: "When Odyssey Public Charter School's contracted agencies couldn't fill their openings, FSG stepped in and filled 120+ roles across 13+ role types. That is the standard we are hired against.",
    photo: "/photography/schools-teaching.jpg",
    updated: "2026-12-10",
    stats: [
      {
        value: "120+",
        label: "Roles filled at Odyssey Public Charter School after incumbent agencies couldn't",
      },
      {
        value: "13+",
        label: "Distinct role types staffed at that one school, bus drivers to certified teachers",
      },
      {
        value: "95%",
        label: "Day-to-day substitute fill rate there — +40% over the previous provider",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools from Wayne, PA",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We walk your open roles, buildings, contract requirements, and timelines. No obligation — and if we are not the right vendor, we say so on the call.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We source against your specific openings, interview every candidate ourselves, run clearances and certification verification, and complete reference checks.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your administrators interview a short list of fully credentialed candidates and make the final call on every hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "Onboarding, coverage questions, renewals — we stay involved for the life of the placement, and any temp can convert to your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check",
      "State-required clearances — in PA, Act 34 criminal history, Act 151 child abuse, Act 114 FBI fingerprinting",
      "Equivalent clearances for DE, NJ, and MD placements",
      "State certification verified for each role that requires one",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
    ],
    quote: {
      text: "Their innovative temp-to-perm clause has allowed us to assess the suitability of referred professionals before making permanent hiring decisions, all at no cost to the school. This flexibility has been instrumental in ensuring our staffing needs are met with the highest level of quality.",
      name: "Elias Pappas",
      role: "CEO, Delaware Public School District",
    },
    sections: [
      {
        heading: "What districts actually evaluate in a staffing vendor",
        body: "Strip away the pitch decks and vendor evaluation comes down to a short list of checkable things. Insurance: current certificates for workers' compensation, general liability, and professional liability, naming the district. Clearance documentation: not whether the vendor says candidates are cleared, but who runs the checks, where the records live, and how the district audits them mid-contract. References: named schools of comparable size that will take a call, not anonymized logos. Fill-rate accountability: how the vendor defines a fill, how often it reports, and what happens when the number slips. And a single point of contact — one person who owns the account, versus a ticket queue that reshuffles every quarter.\n\nThe second-order questions matter just as much. Who is the employer of record, and who carries payroll, taxes, and workers' comp for placed staff? What are the replacement terms when a placement fails in week three? What does converting a temp to a district employee cost? A vendor with good answers volunteers them; a vendor with bad answers sells harder. This page exists so you can score us against exactly that list.",
      },
      {
        heading: "How should a district evaluate and consolidate special education staffing vendors?",
        body: "To evaluate and consolidate special education staffing vendors, list each vendor by role and fill rate, then score each on four checks: named results in hard-to-fill roles, how licenses and clearances are verified, retention of placed staff, and the written fee to hire permanently. Consolidate to the fewest vendors that cover every role. FocusedEDU staffs special education teachers, paraprofessionals and related-services clinicians, so one partner can cover the whole team.\n\nBefore you consolidate, read each contract's terms for hiring a placed person onto your staff, notice period and replacement terms, so a switch does not strand a placed teacher mid-year. Then hold the remaining vendor to named results. FocusedEDU's record: 100% of open certified special education teacher roles filled at IDEA Public Charter School and First Philadelphia Preparatory Charter School, each within two weeks, with 100% retention. See [special education staffing for school districts](/special-education-staffing) and [related services staffing](/related-services-staffing).",
      },
      {
        heading: "What we screen for before a candidate carries our name",
        body: "Every candidate we present, in every role type, passes the same core screen: a verified reliability history from prior schools, references we actually call, and a role-matched skills evaluation — classroom management for subs and teachers, de-escalation and personal-care comfort for paras, licensure and caseload management for clinicians. Clearances and certifications are table stakes, handled by the credentialing system; the screen is about judgment inside a school building.\n\nIt was designed by our founder, Robert Flom, a former K-12 teacher, which is why it tests for the situations schools actually produce rather than the ones interview guides imagine.",
      },
      {
        heading: "The vendor test: what happened at Odyssey",
        body: "Odyssey Public Charter School in Wilmington, Delaware serves 1,000+ K-8 students drawn from five districts. The school had staffing agencies under contract, and those agencies could not fill the openings. FSG stepped in.\n\nSince then we have filled 120+ roles across the school, spanning 13+ distinct role types — from bus drivers to certified teachers. Day-to-day substitute coverage runs at a 95% fill rate, a 40% improvement over the previous provider. The full case study, with the school's own account, is at /case-studies.\n\nWe lead with that story because it is the honest test of a staffing vendor: not the pitch deck, but what happens when the roles are hard and the incumbent has already failed.",
      },
      {
        heading: "References you can call",
        body: "Ask any vendor for named schools that will take a call. We recruit, screen and set up interviews against your specific openings; you meet the candidates and make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.\n\nOur clients include Christina School District, Charlotte-Mecklenburg Schools, Chambersburg Area SD, Chester Community Charter, Carmen Schools of Science & Tech, Breakthrough Public Schools, Leadership Public Schools, First Philadelphia Preparatory Charter School, TRECA, and Odyssey Charter. Eight signed letters from school leaders in NJ, PA, DE and CO are on our [references page](/references).",
      },
      {
        heading: "A founder from the classroom and a system that halves the wait",
        body: "FSG was founded by Robert Flom, a former K-12 teacher, and we have spent 12 years staffing schools from our headquarters in Wayne, Pennsylvania. The founder's classroom background shapes vetting: candidates are interviewed by people who know what the job actually demands, then cleared, certification-verified, TB-tested, and reference-checked before you meet them.\n\nOur automated credentialing system tracks every clearance and certification, flags expirations before they lapse, and keeps files audit-ready — which is why it cuts typical time-to-hire roughly in half. In past engagements we have placed certified special education teachers within two weeks, and we have run engagements where 100% of open roles were filled with 100% candidate retention.\n\nEvery placement is temp-to-perm: evaluate a professional in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. We also run school-supply and backpack donation drives for our partner schools, because we staff the communities we work in, not just the payrolls.",
      },
      {
        heading: "What the business office gets from the vendor",
        body: "Evaluate how a vendor bills as closely as how it recruits. FocusedEDU invoices are itemized in your district's format, with your purchase order and vendor number, fund and account codes, building and role columns, and a timesheet and approval record showing who at your school approved each day.\n\nThe checklist is in [what a staffing agency invoice to a school should show](/resources/what-a-staffing-agency-invoice-should-show). The system behind it is [FSG Go](/platform/fsg-go).",
      },
    ],
    faqs: [
      {
        q: "How should a district evaluate and consolidate special education staffing vendors?",
        a: "To evaluate and consolidate special education staffing vendors, list each vendor by role and fill rate, then score each on four checks: named results in hard-to-fill roles, how licenses and clearances are verified, retention of placed staff, and the written fee to hire permanently. Consolidate to the fewest vendors that cover every role. FocusedEDU staffs special education teachers, paraprofessionals and related-services clinicians, so one partner can cover the whole team.",
      },
      {
        q: "What makes FSG different from a general staffing agency?",
        a: "Three things you can check: automated credentialing tracks every clearance and permit, so every person is cleared before you meet them; our founder is a former K-12 teacher, which shapes how candidates are vetted; and our track record is specific — 120+ roles filled at Odyssey Public Charter School across 13+ role types after the incumbent agencies could not deliver.",
      },
      {
        q: "How is FSG paid, and what does temp-to-perm cost?",
        a: "Engagement pricing is covered openly on the free 30-minute discovery call. Our temp-to-perm term: converting a worker to your own staff is free after 800 hours worked.",
      },
      {
        q: "How fast can you fill our openings?",
        a: "We will not quote a number of days without knowing the role and region. Grounded in the record: automated credentialing cuts typical time-to-hire roughly in half, and certified special education teachers have been placed within two weeks in past engagements.",
      },
      {
        q: "Do you handle both day-to-day substitutes and long-term roles?",
        a: "Yes. Long-term and permanent-track roles run through the vetted-shortlist process. Day-to-day coverage runs on our sub model — weekly Friday pay, direct deposit or Cash App, and a mobile app for picking up and swapping shifts — which held a 95% daily fill rate at Odyssey.",
      },
      {
        q: "What does an engagement look like end to end?",
        a: "A free 30-minute discovery call to map roles and requirements; then we source, interview, credential, and reference-check candidates and present a vetted shortlist. Your team makes every final hiring decision, and we stay involved through onboarding and the life of the placement.",
      },
      {
        q: "What insurance should an education staffing vendor carry?",
        a: "At minimum: workers' compensation covering the vendor's placed employees, general liability, and professional liability. Districts should require current certificates of insurance naming the district, and confirm coverage stays active for the life of the contract rather than checking once at signing.",
      },
      {
        q: "What does fill-rate accountability actually mean?",
        a: "It means the vendor defines what counts as a filled role, reports the rate on a regular cadence, and accepts consequences when it slips — not just a number quoted in the sales meeting. Ask any vendor how they measured the fill rates they advertise; ours come from the Odyssey engagement documented at /case-studies.",
      },
    ],
    related: [
      {
        label: "Education Staffing RFP Experience",
        slug: "education-staffing-rfp-experience",
      },
      {
        label: "Education Staffing Agency Cost",
        slug: "education-staffing-agency-cost",
      },
      {
        label: "Delaware Education Staffing",
        slug: "delaware-education-staffing",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
    ],
  },
  {
    slug: "k12-education-staffing",
    eyebrow: "Education staffing",
    h1: "K-12 Education Staffing Agency for Schools and Districts",
    metaTitle: "K-12 Education Staffing Agency for Schools & Districts",
    metaDescription: "Education staffing agency for K-12 schools nationwide: substitutes, special ed teachers, paras and therapists. How it works, what it costs, how to choose.",
    hero: "FocusedEDU is a K-12 education staffing agency for school districts and charter schools nationwide. One partner covers the whole building: at a single school we have staffed 13+ distinct role types, from bus drivers to certified teachers, and filled 120+ roles along the way.",
    photo: "/photography/educator-portrait.jpg",
    updated: "2026-12-29",
    areaServed: [
      {
        type: "Country",
        name: "United States",
      },
    ],
    roles: [
      "Teachers",
      "Special education teachers",
      "Paraprofessionals",
      "Related service providers",
      "School psychologists",
      "Behavioral health staff",
    ],
    stats: [
      {
        value: "13+",
        label: "Distinct role types staffed at one school — bus drivers to certified teachers",
      },
      {
        value: "120+",
        label: "Roles filled at that school, Odyssey Public Charter in Wilmington, DE",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools, founded by a former teacher",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map every open role across the building — instructional, support, transportation — plus certifications and timelines. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "Candidates are sourced against your openings, interviewed by us, cleared, certification-verified where required, and reference-checked.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "We present a short list of finished candidates. Your team interviews and makes the final call on every hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We support onboarding and stay involved for the life of the placement. Any temp can join your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check",
      "State-required clearances — PA Acts 34, 151, and 114, or the DE/NJ/MD equivalents",
      "State certification verified for teaching and licensed roles",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Skills screening matched to the specific role",
    ],
    quote: {
      text: "Focused Staffing Group has consistently matched us with exceptional talent who have made a significant impact on our student learning experience. The quality of the candidates they have sourced for us has been nothing short of exceptional.",
      name: "Erin D. Murphy-Richardson",
      role: "Superintendent, The Barack Obama Green Public Schools",
    },
    sections: [
      {
        heading: "What is K-12 education staffing?",
        body: "K-12 education staffing is a school or district using an outside agency to recruit, screen, clear and place the people a building needs but cannot hire fast enough on its own: day-to-day and long-term substitute teachers, special education teachers, paraprofessionals and 1:1 aides, related-service providers such as SLPs, OTs and school psychologists, and support staff. The agency does the sourcing, background checks and credential verification; the school interviews and chooses. People FocusedEDU places work as independent contractors, and converting a worker to your own staff is free after 800 hours worked.\n\nFocusedEDU provides K-12 education staffing nationwide. Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC, and New York are our home markets, and our [substitute teacher staffing by state](/substitute-teacher-staffing) pages cover the rules in every other state. Every role and region we staff is listed on [education staffing services](/services).",
      },
      {
        heading: "How does a school staffing agency work?",
        body: "You send the opening: the role, the school, the hours and the license it needs. The agency recruits for it, interviews and clears candidates, and sends you a short list. You interview, choose, and direct the person's work in the building; the agency pays them and bills the school for the hours your approver signed off.\n\nThere are three common arrangements. A contract assignment fills a gap for a set time. Temp-to-perm starts as a contract and lets you hire the person once you have seen them work; at FocusedEDU, converting a worker to your own staff is free after 800 hours worked. A direct-hire search fills a permanent job, for a fee agreed before the search starts. FocusedEDU offers all three.\n\nThe bill rate covers the person's pay plus the recruiting, screening, clearances and insurance behind the placement. [What a teacher staffing agency costs](/education-staffing-agency-cost) explains each part, and [what an unfilled classroom costs](/resources/cost-of-an-unfilled-classroom) puts the empty seat beside it.",
      },
      {
        heading: "Which roles can an education staffing agency fill?",
        body: "Read about each group of roles in detail:\n\n[Special education staffing](/special-education-staffing): certified special education teachers, for vacancies, leaves and caseload overflow.\n\n[Substitute teacher staffing](/substitute-teacher-staffing): daily and long-term substitutes, building subs and substitute paras.\n\n[Paraprofessional staffing](/paraprofessional-staffing): classroom aides, 1:1 aides and behavior support aides.\n\n[Related services staffing](/related-services-staffing): speech-language pathologists, occupational and physical therapists, and school psychologists.\n\n[School mental health staffing](/school-mental-health-staffing): school counselors, school psychologists and school social workers.\n\n[School-based behavioral health staffing](/school-based-behavioral-health-staffing): BCBAs, RBTs and behavior technicians.\n\n[School nurse staffing](/school-nurse-staffing): school nurses, RNs and LPNs, for districts and charter schools.\n\nWe also staff general education teachers, support staff and bus drivers.",
      },
      {
        heading: "How to choose an education staffing agency",
        body: "Ask every agency the same six questions and compare the written answers. What did you fill in this role, at a named school, and how long did it take? How do you count fill rate: absences covered out of all absences, or only the ones you accepted? Who screens candidates, and have they worked in a school? Which clearances and certificates are checked before we meet someone, and how do you catch one that is about to expire? What happens when a placement ends early? What does it cost to hire the person onto our own staff?\n\nOur answers: 120+ roles across 13+ role types at [Odyssey Public Charter School](/case-studies/odyssey-charter-school), with 95% of day-to-day substitute absences filled; a screening standard set by a founder who taught in K-12; every person cleared before you meet them, with expiring documents flagged; replacement recruiting on contract placements, with the terms in your agreement; and conversion free after 800 hours worked.\n\n[Seven questions to vet a K-12 staffing partner](/blog/7-questions-that-reveal-a-great-k12-staffing-partner) has a scorecard you can print, and [signed letters from school leaders](/references) say what it is like to work with us.",
      },
      {
        heading: "What the roles in a K-12 building actually cover",
        body: "Walk a school building and the org chart gets concrete fast. Teachers carry the instruction — general education by grade or subject, special education organized around IEP caseloads in self-contained rooms, resource rooms, and co-taught classrooms. Paraprofessionals make the ratios work: 1:1 assignments written into IEPs, classroom support, personal-care duties, and the cafeteria, recess, and dismissal coverage that keeps the building safe. Substitutes split into day-to-day coverage, where the job is executing another teacher's plans for a room of strangers, and long-term assignments, where the sub effectively becomes the teacher of record for weeks. The special education team, from IEP case managers to 1:1 aides, is covered in depth on our [special education staffing for school districts](/special-education-staffing) page, and daily coverage on [substitute teacher staffing](/substitute-teacher-staffing).\n\nAround the classrooms sit the licensed specialists — SLPs, OTs, PTs, school psychologists, behavioral staff — carrying evaluation and therapy caseloads across buildings, plus the operational roles no one budgets enough attention for: front office, food service, custodial, bus drivers. A single mid-size school runs on a dozen distinct job descriptions, and a vacancy in any one of them lands on the same principal's desk.\n\nWhat separates a strong hire from a body in a seat differs by role — data fidelity for a para, classroom management under ambiguity for a sub, caseload discipline for a clinician — but the common thread is reliability. In a school, the person who shows up every day and does the job as designed is worth two who interview brilliantly.",
      },
      {
        heading: "What we screen for, role by role",
        body: "We do not run one generic interview across thirteen role types. Substitutes are screened for classroom management under ambiguity — walking into an unfamiliar room at 7:40 with someone else's plans — and for morning-of reliability, verified with prior schools. Paras are screened for de-escalation experience, comfort with personal-care duties, and IEP data collection. Teachers are probed on planning, IEP writing where relevant, and how they run a room in February, not just September. Licensed clinicians get licensure verification plus caseload-management questions.\n\nThe role-matched approach comes from our founder, Robert Flom, a former K-12 teacher who knows firsthand that a great para and a great sub are great at different things.",
      },
      {
        heading: "One vendor for thirteen kinds of vacancy",
        body: "A K-12 building does not break down neatly into a teacher agency's catalog. The same week a principal loses a fourth-grade teacher, they lose a bus driver and a 1:1 aide. At Odyssey Public Charter School in Wilmington, Delaware, we have staffed 13+ distinct role types and filled 120+ roles — teachers, paraprofessionals, substitutes, support staff, and yes, bus drivers. Day-to-day sub coverage there runs at a 95% fill rate, 40% better than the previous provider. The case study is at /case-studies.\n\nThat breadth is deliberate. When one vendor holds the whole building, nothing falls between two contracts, and the school has one phone number instead of five. Districts we work with include Christina School District, Charlotte-Mecklenburg Schools, Chambersburg Area SD, Leadership Public Schools, Carmen Schools of Science & Tech, and TRECA.",
      },
      {
        heading: "Built by a teacher, twelve years in",
        body: "FSG's founder, Robert Flom, taught in K-12 classrooms before starting the firm 12 years ago. That background is not a bio line; it is the vetting standard. Candidates are interviewed by people who know the difference between someone who can talk about classroom management and someone who has done it in February with a full room.\n\nWe are headquartered in Wayne, Pennsylvania and staff schools across PA, DE, NJ, and MD, plus districts nationally. Every candidate clears a background check, the state-required clearances, certification verification where the role demands it, a TB test, references, and a skills screen before you meet them.",
      },
      {
        heading: "The model: your shortlist, temp-to-perm, half the wait",
        body: "Three mechanics separate our engagements from a standard staffing contract. First, we recruit, screen and set up interviews; you meet the candidates and make the call, and at Cesar Chavez Public Charter School we present four qualified candidates per opening on average. Second, temp-to-perm: evaluate any placement in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. Third, automated credentialing that tracks every clearance and certification, flags expirations, and cuts typical time-to-hire roughly in half.\n\nThose mechanics produce the outcomes on this page: certified special education teachers placed within two weeks in past engagements, and engagements where 100% of open roles were filled with 100% candidate retention. We also run school-supply and backpack donation drives for partner schools each year.",
      },
      {
        heading: "How FocusedEDU compares with other K-12 staffing agencies",
        body: "If you are weighing national staffing firms against a specialist, we compare the field on the measures districts actually score — coverage evidence, compliance, how candidates are screened, and what it costs to keep a great hire — in [the best K-12 staffing agencies for schools in 2026](/blog/best-k12-staffing-agencies-for-schools-2026). For daily and long-term coverage specifically, see [the best substitute teacher staffing agencies for 2026](/blog/best-substitute-teacher-staffing-agencies-2026), and our state pages for [Pennsylvania](/substitute-teacher-staffing-pennsylvania), [New Jersey](/substitute-teacher-staffing-new-jersey), [Delaware](/substitute-teacher-staffing-delaware), [Washington, DC](/substitute-teacher-staffing-washington-dc), [Maryland](/substitute-teacher-staffing-maryland), and [New York](/substitute-teacher-staffing-new-york) substitute staffing.",
      },
      {
        heading: "One approval email a week, one record per invoice",
        body: "Every role we place, from substitutes to related-service providers, runs through FSG Go: each approver gets one emailed link a week to confirm the hours, and each invoice arrives with the record of who approved every day it bills. There is nothing for your school to buy, install or learn.\n\nSee [FSG Go](/platform/fsg-go) and [how schools should approve a staffing agency's timesheets](/resources/approving-staffing-agency-timesheets).",
      },
    ],
    stateLinks: {
      heading: "Education staffing by state",
      intro: "Each page covers the roles we fill and the certification and clearance rules in that state.",
      linkPrefix: "Education staffing in",
      links: [
        { label: "Pennsylvania", slug: "pennsylvania-education-staffing" },
        { label: "New Jersey", slug: "new-jersey-education-staffing" },
        { label: "Delaware", slug: "delaware-education-staffing" },
        { label: "Maryland", slug: "maryland-special-education-staffing" },
        { label: "Washington, DC", slug: "washington-dc-education-staffing" },
        { label: "New York", slug: "new-york-education-staffing" },
        { label: "North Carolina", slug: "north-carolina-education-staffing" },
        { label: "Colorado", slug: "colorado-education-staffing" },
      ],
    },
    faqs: [
      {
        q: "What does an education staffing agency do?",
        a: "An education staffing agency recruits, screens, clears and places people in schools: substitute teachers, special education teachers, paraprofessionals, therapists and support staff. The school interviews and chooses; the agency handles the recruiting, credential checks, pay and invoicing. FocusedEDU does this for K-12 districts and charter schools nationwide.",
      },
      {
        q: "What is the difference between a staffing agency and a recruitment agency for schools?",
        a: "A staffing agency places people on contract, for a day, a semester or a year, and bills for hours worked. Recruitment usually means a search for someone to join the school's own staff, often for a one-time fee. The names overlap, so ask each agency which arrangements it offers. FocusedEDU offers contract, temp-to-perm and direct hire.",
      },
      {
        q: "How much does a K-12 staffing agency cost?",
        a: "Contract staff are billed at an hourly rate that covers the person's pay plus recruiting, screening, clearances, insurance and the agency's margin. The rate depends on the role, the license, the region and the length of the assignment. FocusedEDU quotes your actual roles on a free 30-minute call; see [what a teacher staffing agency costs](/education-staffing-agency-cost).",
      },
      {
        q: "Does FSG only staff special education roles?",
        a: "No. Special education is a core strength, but at a single school we have staffed 13+ distinct role types — certified teachers, paraprofessionals, related service providers, support staff, and bus drivers among them.",
      },
      {
        q: "Do you work with charter schools?",
        a: "Yes, extensively. Odyssey Charter, Chester Community Charter, Leadership Public Schools, Carmen Schools of Science & Tech, and Breakthrough Public Schools are all clients, alongside traditional districts like Christina School District and Charlotte-Mecklenburg Schools.",
      },
      {
        q: "What does temp-to-perm cost us?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Evaluate any FSG placement in your building first, then decide whether to hire them onto your own staff.",
      },
      {
        q: "How quickly can you move?",
        a: "Our automated credentialing cuts typical time-to-hire roughly in half because candidates arrive with complete, current files. In past engagements we have placed certified special education teachers within two weeks; we quote realistic timelines per role on the discovery call rather than promising days in the abstract.",
      },
      {
        q: "Do you cover daily substitutes?",
        a: "Yes. Our subs are paid weekly, every Friday, via direct deposit or Cash App and pick up or swap shifts through a mobile app. That model held a 95% daily fill rate at Odyssey Public Charter School, a 40% improvement over the prior provider.",
      },
      {
        q: "Which school roles require state certification?",
        a: "Teachers — including special education teachers — need state teaching certification for their subject and grade band, and licensed specialists like SLPs, OTs, PTs, and school psychologists need state licensure or certification in their discipline. Most paraprofessional and support roles do not require a teaching certificate, though ESSA sets qualification standards for paras in Title I programs. Every school employee, certified or not, needs the state-required clearances.",
      },
      {
        q: "What is the difference between a day-to-day and a long-term substitute?",
        a: "A day-to-day sub covers single absences, executing the teacher's plans and returning the room intact. A long-term sub carries a classroom through an extended absence — planning, teaching, and grading as the teacher of record — and depending on the state and the length of the assignment, may need certification a daily sub does not. We screen the two pools differently for exactly that reason.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Education Staffing Agency Cost",
        slug: "education-staffing-agency-cost",
      },
    ],
  },
  {
    slug: "staffing-a-multi-site-charter-network",
    eyebrow: "Charter networks",
    h1: "Staffing a Multi-Site Charter Network",
    metaTitle: "Staffing a Multi-Site Charter Network",
    metaDescription: "How multi-site charter networks staff special education across every campus — LEA compliance, credentialing at scale, and FocusedEDU's approach.",
    hero: "How charter networks with many campuses staff special ed at every site. LEA compliance, credentialing at scale, and how FocusedEDU does it.",
    photo: "/photography/educator-portrait.jpg",
    updated: "2026-12-10",
    roles: [
      "Teachers",
      "Special education teachers",
      "Paraprofessionals",
      "Related service providers",
      "School psychologists",
      "Behavioral health staff",
    ],
    sections: [],
    richHtml: `<p>A charter operator with one school has one building's worth of special ed compliance to manage. A network with many sites has that same duty times every campus it runs. In some states, it is multiplied again by how each campus is set up in law. Charter networks are FocusedEDU's top partner group. We staff special ed and general ed teachers, paras, and school nurses. We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We do this for charter operators in Pennsylvania, New Jersey, Delaware, Maryland, DC, and New York. We also have a second footprint in North Carolina, Texas, and California. This page shows why staffing a network is a truly different job than staffing one school. It covers what the law requires at each campus, and the playbook we run to keep every site covered.</p>
<h2 id="why-staffing-a-network-is-a-different-problem-than-staffing-">Why staffing a network is a different problem than staffing one school</h2>
<p>Staffing a charter network is harder than staffing a district for one main reason. &quot;The district&quot; is not a fixed point. A network's legal setup can change from state to state. Sometimes it changes from school to school in the same network. The National Association of Charter School Authorizers (NACSA) puts it this way: &quot;Individual state charter laws typically determine whether a charter school is its own LEA or part of a larger LEA. To further complicate matters, a few states, such as New York and New Hampshire, use a more complex arrangement where charter schools are their own LEA for some purposes and part of an LEA for others&quot; <span class="cite">(source: <a href="https://qualitycharters.org/wp-content/uploads/2017/10/Special-Ed-Toolkit_5.22.17.pdf">NACSA, Special Education Toolkit: Guidance for Charter School Authorizers, June 2017</a>)</span>.</p>
<p>That one fact changes how a network has to think about staffing. Take a network with schools in New York and New Jersey. It is not running one compliance model twice. It has two different legal ties to special ed duties. On top of that, it has two different sets of state clearance rules. And all that sits behind what may look like the same job post.</p>
<p>This is happening at real scale. Charter schools serve nearly 4 million students across the country. That is 7.8%, or about 1 in 12 public school students. Enrollment grew more than 14.69% between 2019-20 and 2024-25. That is about 492,000 more students <span class="cite">(source: <a href="https://data.publiccharters.org/1-how-many-charter-schools-and-students-are-there/">National Alliance for Public Charter Schools, Charter School Data Digest</a>)</span>. Growth like that means more networks are moving from one site to many. And more networks with many sites are crossing state lines. They are doing it faster than most of their HR systems were built to handle.</p>
<h2 id="the-compliance-stakes-are-per-campus-not-network-wide">The compliance stakes are per-campus, not network-wide</h2>
<p>Some states give a charter network its own LEA status. That status brings the full weight of a district's duties at every site. NACSA says these charter operators enjoy &quot;more freedom in areas such as curriculum design, hiring, and program implementation, but... responsible for the full continuum of services for students with disabilities analogous to a multi-school district&quot; <span class="cite">(source: NACSA Toolkit)</span>.</p>
<p>Federal law backs that up. Staff who provide special education and related services must meet &quot;any State-approved or State-recognized certification, licensing, registration, or other comparable requirements that apply to the professional discipline.&quot; There is no exception for emergency or provisional waivers <a class="cite" href="https://www.law.cornell.edu/cfr/text/34/300.156" rel="noopener nofollow" target="_blank">34 CFR 300.156</a>. A network can't take a shortcut around that rule. It applies at the campus where the student sits.</p>
<p>Washington, DC shows how far this goes. The DC Public Charter School Board is &quot;an independent DC government agency and the sole authorizer of public charter schools&quot; in the city. It oversees 133 public charter schools run by 66 separate nonprofits. Each one is its own LEA <span class="cite">(source: <a href="https://dcpcsb.org/about-us/public-charter-school-data">DC PCSB, Public Charter School Data, July 2025</a>)</span>. A network with several DC campuses under one brand may still manage several LEA ties. It depends on how its charter was set up. Special ed compliance does not roll up on its own just because the schools share a name and a central office.</p>
<h2 id="the-staffing-math-behind-the-shortage">The staffing math behind the shortage</h2>
<p>Every campus in a network competes for the same shrinking pool of certified specialists. So does every district around it. Across the country, 51% of public schools said they needed to fill a special ed job before the next school year began. That was the highest of any teacher specialty <span class="cite">(source: <a href="https://edresearchforaction.org/research-briefs/addressing-special-education-staffing-shortages-strategies-for-schools/">EdResearch for Action, &quot;Addressing Special Education Staffing Shortages,&quot; Sept. 2024</a>)</span>.</p>
<p>A 2026 industry survey found that 90.4% of district and network leaders saw more demand for specialized staff over the past three years. One finding was specific to networks with many sites. Nearly a quarter of leaders (24.6%) named &quot;coordinating schedules and caseloads across schools&quot; as a top struggle <span class="cite">(source: <a href="https://www.eschoolnews.com/educational-leadership/2026/07/07/most-districts-still-struggle-to-fill-specialist-roles/">eSchool News, &quot;Most districts still struggle to fill specialist roles,&quot; July 7, 2026, citing the BlazerWorks 2026 Education Staffing Industry Report</a>)</span>.</p>
<p>Charter research adds a second problem on top of hiring: keeping people. When special ed teachers leave, it hurts students with disabilities far more than others. Research on charter staffing looked at schools run from the center by an education management group. It found their teachers &quot;tend to have significantly less decision-making authority in domains such as human resources, curriculum, instruction, assessment, and professional development.&quot; And less say is itself tied to higher odds of turnover <span class="cite">(source: <a href="https://www.k12dive.com/news/special-education-attrition-brookings-targeted-solutions/805609/">K-12 Dive, &quot;Special educator shortages demand tailored solutions, study says&quot;</a>)</span>. For a network, the hiring problem and the turnover problem are linked. A rigid, central staffing process that ignores each campus can make turnover worse, not better.</p>
<h2 id="an-operational-playbook-for-staffing-across-campuses">An operational playbook for staffing across campuses</h2>
<p>Five things matter most to keep every campus in a network covered and compliant at once:</p>
<ol>
<li><strong>Treat credentialing state by state, not network-wide.</strong> A candidate cleared for one state's license and background rules is not cleared for another. Say a network spans New Jersey and New York. It needs each candidate's file built to the state where that campus sits.</li>
<li><strong>Finish the compliance file before a principal sees a resume.</strong> Site leaders should not chase a candidate's background clearance or license check. That must be done before the shortlist, at every campus, every time.</li>
<li><strong>Recruit by role, not by network size.</strong> Special ed teachers, SLPs, OTs, PTs, school psychologists, and paras each form their own hard-to-fill job market. If you treat a list of openings at many campuses as one big hiring pool, every site slows down.</li>
<li><strong>Reach out to people, don't just post jobs.</strong> Most licensed special ed and related-service staff are not browsing job boards. To reach them, you have to recruit them directly. That matters even more when a network must fill the same role at three or four campuses at once.</li>
<li><strong>Build one long-term partner tie, instead of starting over at every campus.</strong> Some partners already know a network's authorizers, its states, and its mix of roles across all its schools. They move faster than one that starts from zero at each site.</li>
</ol>
<h2 id="what-focusededu-does-for-multi-site-charter-networks">What FocusedEDU does for multi-site charter networks</h2>
<p>Charter networks are FocusedEDU's top partner group. We staff special ed and general ed teachers, paras, and school nurses (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. Our core markets are Pennsylvania, New Jersey, Delaware, Maryland, DC, and New York. We have a second footprint in North Carolina, Texas, and California.</p>
<p>That map matters for a network that spans states. We build each candidate's compliance file to the state each campus is in. We verify it before the shortlist. Our credentialing platform is built to run in 2-4 weeks, when the industry norm is closer to 6-8. We reach out to good people who are not job hunting, instead of waiting for applicants. And we work as a long-term partner across a network's whole footprint. We are not a vendor starting over at each campus.</p>
<p>FocusedEDU has staffed public charter schools directly in several states. See our case studies: <a href="https://www.focusedu-staffing.com/case-studies/odyssey-charter-school">Odyssey Public Charter School — Case Study</a>, <a href="https://www.focusedu-staffing.com/case-studies/idea-public-charter-school">IDEA Public Charter School — Case Study</a>, <a href="https://www.focusedu-staffing.com/case-studies/cesar-chavez-public-charter-school">Cesar Chavez Public Charter School — Case Study</a>, and <a href="https://www.focusedu-staffing.com/case-studies/first-philadelphia-public-charter-school">Every special-education teacher we placed stayed</a> (First Philadelphia Preparatory).</p>
`,
    faqs: [
      {
        q: "Is every campus in a charter network legally responsible for its own special-education compliance?",
        a: "It depends on the network's LEA status in that state. Some networks are one independent LEA that covers every campus. Some are part of a larger LEA that authorizes them. A few states, New York among them, split the difference. They treat a charter as its own LEA for some purposes and part of an LEA for others (source: NACSA Special Education Toolkit, June 2017). Either way, federal staff qualification rules apply at each campus. There is no network-wide shortcut (source: 34 CFR 300.156).",
      },
      {
        q: "What's the hardest part of staffing special education across multiple charter campuses?",
        a: "District and network leaders point to one of their biggest struggles: coordinating schedules and caseloads across schools. That sits on top of a national shortage. Across the country, 51% of public schools need to fill a special ed job before the next school year even starts (source: eSchool News/BlazerWorks 2026; EdResearch for Action, Sept. 2024).",
      },
      {
        q: "Does a network need a different staffing approach for each state it operates in?",
        a: "Yes. License and background clearance rules differ by state. So each candidate's compliance file must be built to the state where their campus sits, even inside the same network (source: 34 CFR 300.156). FocusedEDU builds each file to that state's rules before the candidate is shortlisted.",
      },
      {
        q: "Why does charter teacher turnover matter more for special education specifically?",
        a: "Research shows that when special ed teachers leave, students with disabilities lose more than when general ed teachers leave. And charter schools with more central control over hiring and decisions, and less say for each school, tend to see higher turnover (source: K-12 Dive, citing SPARC/CALDER Center research).",
      },
      {
        q: "Does FocusedEDU work with charter networks that operate across more than one state?",
        a: "Yes. Our core markets span Pennsylvania, New Jersey, Delaware, Maryland, DC, and New York. We have a second footprint in North Carolina, Texas, and California. So a network that runs schools in several of those states can work with one staffing partner, not a different vendor in each state.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Education Staffing Agency Cost",
        slug: "education-staffing-agency-cost",
      },
    ],
  },
  {
    slug: "related-services-staffing",
    eyebrow: "Education staffing",
    h1: "Related Services Staffing for Schools",
    metaTitle: "Related Services Staffing for Schools",
    metaDescription:
      "Related services staffing for K-12 schools: school psychologists, SLPs, OTs, PTs and BCBAs, license-checked and cleared before you meet them.",
    hero: "SLPs, OTs, PTs, school psychologists, and BCBAs. Each one is license-checked and fully cleared before you meet them, and you make the final call on every hire.",
    photo: "/photography/hero-classroom.jpg",
    updated: "2026-12-29",
    roles: [
      "SLPs",
      "OTs",
      "PTs",
      "School psychologists",
      "BCBAs",
      "RBTs",
      "Behavior support staff",
    ],
    stats: [
      { value: "4", label: "Qualified candidates per opening, on average, at Cesar Chavez Public Charter School." },
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "100%", label: "Fill and retention in past work. Every role filled, every candidate kept." },
      { value: "12 yrs", label: "Staffing K-12 schools and student-support roles." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "We map your related-services caseloads: which fields, how many hours, and which buildings. We note the license each role needs. No obligation." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit licensed clinicians for your openings and interview them. We verify the license and certificate for the role, and complete clearances and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your special ed director interviews a short list of fully credentialed clinicians. You make the final call." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Any clinician you want to keep can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "State license and certificate checked for the exact field: SLP, OT, PT, psychologist, BCBA, or RBT.",
      "Full criminal background check.",
      "State-required clearances. In PA, that is Acts 34, 151, and 114, or the DE, NJ, or MD match.",
      "TB test and vaccine records.",
      "Reference checks with past schools and clinical supervisors.",
      "Skills screening for the role.",
    ],
    quote: {
      text: "Each one of these professionals is a pleasure to work with. They are always professional, friendly, and have our students' best interests at the forefront of their work.",
      name: "Tracy H. Foedisch",
      role: "Hiring & Support Manager, Hope Community Charter School (Camden, NJ)",
    },
    sections: [
      {
        heading: "What related-services providers cover in a district",
        body: `"Related services" is the IDEA term for the extra support a student needs to benefit from special ed. Each field covers its own ground. SLPs treat speech sounds, language, stuttering, and communication. That includes AAC for students who do not speak. They also run the speech and language tests that feed eligibility decisions. OTs work on fine motor skills, sensory needs, handwriting, and the self-care skills a student needs in class. PTs handle large motor growth, mobility, positioning, and equipment. School psychologists carry the testing load: first evaluations, three-year reevaluations, and eligibility calls. They also cover counseling minutes and crisis response.

Districts often spread these clinicians across caseloads in many buildings. They deliver services push-in, in the classroom alongside teaching. Or they deliver them pull-out, in a therapy room. One rule shapes it all. Every IEP sets service minutes, and those minutes are a legal duty. Missed sessions turn into compensatory services. And evaluations run on legal timelines that do not bend for staffing gaps.

A strong clinician runs the caseload as carefully as the therapy. Notes stay current. Minutes are delivered and logged. Evaluation reports hold up in an eligibility meeting. And the clinician works well with the teachers whose students they share. Someone who only fills the seat delivers sessions and leaves the district exposed on all the rest. Clinicians are one part of the team. For the teachers and paras who share their caseloads, see [special education staffing for school districts](/special-education-staffing). For school psychologists alongside counselors and social workers, see [school mental health staffing](/school-mental-health-staffing).`,
      },
      {
        heading: "What are the best ways to recruit school therapists?",
        body: "The best ways to recruit school therapists are to post early, recruit outside your county, sell the school calendar and caseload honestly, verify the license for the exact discipline before interviews, and use contract placements to cover the gap with a path to hire. FocusedEDU recruits SLPs, OTs, PTs and school psychologists, and converting a worker to your own staff is free after 800 hours worked.\n\nMost therapist searches fail on the license, not the interest. An SLP, OT or PT needs the state license for the exact role, plus a school certificate where the state requires one, and IDEA bars related-services staff whose licensure was waived on an emergency, temporary or provisional basis ([34 CFR 300.156](https://www.ecfr.gov/current/title-34/part-300/section-300.156)). A contract clinician can carry the caseload while you recruit, and the one who fits can stay as your permanent hire. For SLP hiring, see [reliable school-based SLP staffing](/blog/reliable-school-based-slp-staffing-solutions-for-k-12); for OTs, [the school OT staffing shortage](/blog/solving-the-school-occupational-therapist-staffing-shortage); for PTs, [hiring contract physical therapists](/blog/hiring-contract-physical-therapists-for-school-districts).",
      },
      {
        heading: "What we screen for in a related-services clinician",
        body: `First, we verify the state license for the exact field. Then our screen digs into the work side of school practice. How has the candidate managed a caseload across buildings? Have their evaluation reports held up in eligibility meetings? How do they log service minutes? Do they know Medicaid billing records? That is a real source of money for districts that bill, and clinic-only candidates often lack the habit. We also ask about showing up on schedule. A clinician who misses sessions leaves you owing compensatory services. That is more than a hassle.

Our founder, Robert Flom, is a former K-12 teacher. He has sat on the school side of those IEP tables. That is where our school-first lens comes from.`,
      },
      {
        heading: "Scarce clinicians, recruited for your caseload",
        body: `Licensed school clinicians are the hardest people in K-12 to hire. That means SLPs, OTs, PTs, school psychologists, and BCBAs. Most are not browsing job boards, so we reach out to them directly. We recruit, screen and set up interviews; you meet the candidates and make the call.

Our recruiters work on your caseload gaps, not a general pool. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average. We have run engagements where 100% of open roles were filled with 100% candidate retention.`,
      },
      {
        heading: "License-verified before you ever see a name",
        body: `Every clinician we present has a state license and certificate checked for the exact field and role. Not self-reported. Verified. On top of that sits the standard FSG file. It includes a full background check and the state-required clearances. In Pennsylvania, those are Acts 34, 151, and 114, with matching rules in Delaware, New Jersey, and Maryland. It also has a TB test, vaccine records, reference checks with past schools and clinical supervisors, and a skills screen.

Our automated credentialing system tracks it all. It flags anything close to its end date. That is how it cuts the usual time to hire about in half. Your compliance office gets a full, current file on day one. No one is chasing paperwork in week three.`,
      },
      {
        heading: "Evaluate first, then hire",
        body: `Every related-services placement is temp-to-perm. Bring an SLP or school psychologist onto a caseload. Watch how they run evaluations and work with your teams. If you want to keep them, converting a worker to your own staff is free after 800 hours worked.

FSG has staffed schools for 12 years from Wayne, Pennsylvania. Our founder, Robert Flom, taught in K-12 classrooms himself. Our clients include Christina School District, Charlotte-Mecklenburg Schools, Leadership Public Schools, Chester Community Charter, and Odyssey Charter. At Odyssey, we have filled 120+ roles across 13+ role types. That case study is at /case-studies.`,
      },
    ],
    richHtml: `<p>An open job for a speech-language pathologist, occupational therapist, physical therapist, or school psychologist is not just a schedule problem. It is a federal compliance risk with a student's name on it. We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. We serve districts, charter networks, special ed schools, therapeutic and private special ed schools, and IUs and ESAs. Our core markets are Pennsylvania, New Jersey, Delaware, Maryland, DC, and New York. We have a second footprint in North Carolina, Texas, and California. Here is the law behind related services and how big the staffing gap really is. We also cover what the law requires of the people in these roles, and how agency staffing closes the gap without cutting corners on compliance.</p>
<h2 id="related-services-are-a-legal-mandate-not-an-add-on">Related services are a legal mandate, not an add-on</h2>
<p>Under the Individuals with Disabilities Education Act (IDEA), &quot;related services&quot; is a defined federal term with a set list. The rule says related services means &quot;transportation and such developmental, corrective, and other supportive services as are required to assist a child with a disability to benefit from special education.&quot; It names speech-language pathology, OT, PT, psychological services, counseling, social work, and school health and nurse services <a class="cite" href="https://www.law.cornell.edu/cfr/text/34/300.34" rel="noopener nofollow" target="_blank">34 CFR 300.34</a>.</p>
<p>Once a related service is written into a student's IEP, it is not optional. It is a binding part of that student's Free Appropriate Public Education. An open SLP or OT job is not just a schedule problem. It is a documented gap against a legal document, with compensatory services owed behind it.</p>
<h2 id="how-big-the-gap-actually-is">How big the gap actually is</h2>
<p>The unmet need for related services is national, and it lasts. IDEA Part B served 7,525,941 children and students ages 3-21 in the 2022-23 school year. Of those, 1,429,556 were served under the speech or language impairment category alone. And that is before you count the other students whose IEPs call for OT, PT, or psych services. Those students have a different main disability <span class="cite">(source: <a href="https://nces.ed.gov/programs/digest/d23/tables/dt23_204.50.asp">NCES Digest of Education Statistics 2023, Table 204.50</a>)</span>.</p>
<p>School psychology has fallen furthest behind its own standard. The National Association of School Psychologists (NASP) 2020 Professional Standards call for one school psychologist per 500 students. But the real national ratio in 2024-25 was 1,071 students per school psychologist. That is more than double the caseload NASP advises <span class="cite">(source: <a href="https://www.nasponline.org/about-school-psychology/shortages-dashboard-and-workforce-information">NASP, Shortages Dashboard &amp; Workforce Information</a>)</span>.</p>
<p>Hiring data from districts tells the same story from the buyer's side. A September 2024 brief found that &quot;51% of public schools nationwide reported that they would need to fill positions in Special Education before the start of the next school year, the most of any teacher specialty&quot; <span class="cite">(source: <a href="https://edresearchforaction.org/research-briefs/addressing-special-education-staffing-shortages-strategies-for-schools/">EdResearch for Action, &quot;Addressing Special Education Staffing Shortages: Strategies for Schools&quot;</a>)</span>.</p>
<p>Newer survey data zooms in on related-service roles. In a 2026 industry survey, district leaders named school psychologists (15.6%) and SLP assistants (15.2%) among their hardest jobs to fill. Nearly a quarter of leaders, 24.6%, said their top struggle was &quot;coordinating schedules and caseloads across schools.&quot; That is the core challenge of staffing clinicians who move between buildings <span class="cite">(source: <a href="https://www.eschoolnews.com/educational-leadership/2026/07/07/most-districts-still-struggle-to-fill-specialist-roles/">eSchool News, &quot;Most districts still struggle to fill specialist roles,&quot; July 7, 2026, citing the BlazerWorks 2026 Education Staffing Industry Report</a>)</span>. The same survey found 90.4% of district leaders saw more demand for specialized staff over the past three years. And 28.6% named &quot;hiring qualified specialists&quot; as their single biggest challenge <span class="cite">(source: same article)</span>.</p>
<h2 id="what-federal-law-requires-of-the-people-filling-these-roles">What federal law requires of the people filling these roles</h2>
<p>IDEA does more than require that related services be delivered. It says who is qualified to deliver them. Under 34 CFR 300.156, the state education agency &quot;must establish and maintain qualifications to ensure that personnel necessary to carry out the purposes of this part are appropriately and adequately prepared and trained.&quot; Related-services staff must meet rules &quot;consistent with any State-approved or State-recognized certification, licensing, registration, or other comparable requirements that apply to the professional discipline&quot; <a class="cite" href="https://www.law.cornell.edu/cfr/text/34/300.156" rel="noopener nofollow" target="_blank">34 CFR 300.156</a>.</p>
<p>So an SLP, OT, PT, or school psychologist must hold the license or state credential their field requires in that state. A general teaching credential is not enough. The same rule draws a hard line against shortcuts. Qualified staff must &quot;not have had certification or licensure requirements waived on an emergency, temporary, or provisional basis&quot; <span class="cite">(source: same regulation)</span>.</p>
<p>On top of the license for the field, each of our core states adds its own child safety clearance. These include Pennsylvania's Act 34/151/114 and New Jersey's Criminal History Record Check. They also include New York's fingerprint clearance through TEACH, Delaware's 14 DE Admin. Code §745, Maryland's Education Article §6-113.2, and DC's Title 4 Chapter 15 background check. Each one applies to related-service providers just as it does to teachers.</p>
<h2 id="how-agency-staffing-keeps-related-services-compliant">How agency staffing keeps related services compliant</h2>
<p>These roles stack two rules: a license for the field and a state child safety clearance. The work often moves across two or three buildings. That is why related-service jobs are so hard to fill with a standard job post. We recruit SLPs, OTs, PTs, and school psychologists by reaching out to people who are not job hunting. We don't wait for applicants on a job board, because most licensed clinicians in these fields are not browsing job posts.</p>
<p>We focus on these hard-to-fill roles. We don't treat them as a side line of general teacher staffing. Our credentialing platform verifies the license, the state clearance, and any school-specific certificate before we shortlist anyone. You get a full compliance file up front, not a scramble to finish paperwork after an offer. That is part of why our usual placement takes 2-4 weeks, when the industry norm is closer to 6-8 weeks. That speed matters, because an IEP timeline sits behind every one of these openings.</p>
<h2 id="what-focusededu-does">What FocusedEDU does</h2>
<p>We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. We also staff special ed teachers, paras, and <a href="/school-nurse-staffing">school nurses</a>. We serve districts, charter networks, special ed schools, therapeutic and private special ed schools, and IUs and ESAs. Charter networks are our top partner group. Our core markets are Pennsylvania, New Jersey, Delaware, Maryland, DC, and New York. We have a second footprint in North Carolina, Texas, and California. We work as a long-term staffing partner, not a vendor for a single placement.</p>
`,
    faqs: [
      {
        q: "Which agencies staff school psychologists, OTs and PTs?",
        a: "Related services staffing agencies place licensed clinicians in schools on contract so IEP services keep running. FocusedEDU staffs school psychologists, speech-language pathologists, occupational therapists, physical therapists, BCBAs and RBTs. Each one is license-checked and fully cleared before you meet them, and you make the final call on every hire; at Cesar Chavez Public Charter School that has meant four qualified candidates per opening on average. For behavior roles, see [school-based behavioral health staffing](/school-based-behavioral-health-staffing).",
      },
      {
        q: "What are the best ways to recruit school therapists?",
        a: "The best ways to recruit school therapists are to post early, recruit outside your county, sell the school calendar and caseload honestly, verify the license for the exact discipline before interviews, and use contract placements to cover the gap with a path to hire. FocusedEDU recruits SLPs, OTs, PTs and school psychologists, and converting a worker to your own staff is free after 800 hours worked.",
      },
      {
        q: "Is a district legally required to fill a related-services vacancy, or can it wait until next semester?",
        a: "If a related service is written into a student's IEP, it is part of that student's Free Appropriate Public Education under IDEA. The law requires it. An open job against that IEP is a documented compliance gap, not a schedule backlog (source: 34 CFR 300.34).",
      },
      {
        q: "What credentials does an SLP, OT, PT, or school psychologist need to work in a school?",
        a: "Federal law says related-services staff must meet \"any State-approved or State-recognized certification, licensing, registration, or other comparable requirements that apply to the professional discipline.\" It bars emergency, temporary, or provisional waivers of that rule (source: 34 CFR 300.156). In practice, that means a state license for the field, plus that state's child safety clearance.",
      },
      {
        q: "Why are school psychologist and SLP roles so hard to fill through a normal job posting?",
        a: "Across the country, school psychologist caseloads already run more than double the advised ratio (source: NASP Shortages Dashboard). District leaders also say one of their biggest struggles is coordinating schedules and caseloads for specialists who move between schools (source: eSchool News/BlazerWorks 2026). FocusedEDU recruits for these roles by reaching out directly, because posting and waiting doesn't reach most licensed clinicians in these fields.",
      },
      {
        q: "How does FocusedEDU keep a related-service placement IEP-compliant from day one?",
        a: "We verify every candidate's license, state background clearance, and any school-specific certificate before we shortlist them to a district. Not after an offer is made.",
      },
      {
        q: "Does FocusedEDU staff related services for charter networks specifically?",
        a: "Yes. Charter networks are our top partner group. Each charter is usually its own LEA that carries its own compliance duty. So having related-services coverage already cleared and credentialed matters even more for a charter's own IDEA duties.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "School-Based Behavioral Health Staffing",
        slug: "school-based-behavioral-health-staffing",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
      {
        label: "School SLP Staffing — In-Depth Guide",
        slug: "slp-guide",
        href: "https://www.focused-staffing.com/speech-language-pathologist-staffing",
      },
      {
        label: "School OT Staffing — In-Depth Guide",
        slug: "ot-guide",
        href: "https://www.focused-staffing.com/occupational-therapist-staffing",
      },
      {
        label: "School PT Staffing — In-Depth Guide",
        slug: "pt-guide",
        href: "https://www.focused-staffing.com/physical-therapist-staffing",
      },
      {
        label: "School Psychologist Staffing — In-Depth Guide",
        slug: "school-psych-guide",
        href: "https://www.focused-staffing.com/school-psychologist-staffing",
      },
      {
        label: "Allied Health & Related Services Hub",
        slug: "allied-health-hub",
        href: "https://www.focused-staffing.com/allied-health-staffing",
      },
    ],
  },
  {
    slug: "school-based-behavioral-health-staffing",
    eyebrow: "Education staffing",
    h1: "School-Based Behavioral Health Staffing",
    metaTitle: "School-Based Behavioral Health Staffing",
    metaDescription: "BCBAs, RBTs, and behavior technicians for schools — certification-verified, fully cleared, and vetted by a firm founded by a former K-12 teacher.",
    hero: "BCBAs, RBTs, and behavior technicians for schools — certification-verified and fully cleared before you meet them, with your team making the final call on every hire.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-29",
    roles: [
      "BCBAs",
      "RBTs",
      "Behavior technicians",
      "Behavioral support staff",
      "Paraprofessionals",
      "Related student-support roles",
    ],
    stats: [
      {
        value: "4",
        label: "Qualified candidates per opening, on average, at Cesar Chavez Public Charter School",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "100%",
        label: "Fill and retention on past engagements — every role filled, every candidate retained",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 and student-support roles",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your behavioral caseloads — BCBA supervision hours, RBT assignments, 1:1 behavioral support — and the certifications each seat requires. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We recruit against your specific openings, interview every candidate, verify BCBA and RBT certifications, and complete clearances and reference checks.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your team interviews a short list of fully credentialed behavioral staff and makes the final call on each hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We stay involved through onboarding and the life of the placement. Keep anyone on your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "BCBA and RBT certification verified for the specific role",
      "Full criminal background check",
      "State-required clearances — PA Acts 34, 151, and 114, or the DE/NJ/MD equivalents",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Skills screening matched to the behavioral assignment",
    ],
    sections: [
      {
        heading: "What is school-based behavioral health staffing?",
        body: "School-based behavioral health staffing is how a school brings in the people who carry out behavior support: BCBAs who assess and write the plan, RBTs and behavior technicians who run it with the student, and the paraprofessionals who hold it together in class. FocusedEDU places all of them in districts and charter schools, checked and cleared before you meet them.\n\nFill the seats in order. A plan needs a BCBA before it needs a technician, because RBTs practice [under the direction and close supervision](https://www.bacb.com/rbt/) of a supervisor. If your open seat is a school psychologist, counselor or social worker, see [school mental health staffing](/school-mental-health-staffing). For a side-by-side of what to ask each company, see [BCBA staffing for schools](/blog/bcba-staffing-for-schools-a-strategic-guide-for-2026).",
      },
      {
        heading: "What BCBAs and RBTs actually do in a school",
        body: "An RBT — Registered Behavior Technician — is the hands-on implementer. They work 1:1 or in small groups running the behavior intervention plan a BCBA wrote: delivering reinforcement procedures as designed, prompting and fading support, managing transitions, de-escalating, and collecting the behavior data — frequency, duration, antecedent-behavior-consequence records — that tells the team whether the plan is working. In a school, that work happens in classrooms, hallways, and cafeterias, wherever the student's day goes.\n\nA BCBA — Board Certified Behavior Analyst — is the clinician above that work. They conduct functional behavior assessments to identify why a behavior occurs, write and revise the behavior intervention plans, analyze the data the RBTs collect, and supervise the RBTs themselves — ongoing supervision is a BACB requirement of the RBT credential, not a nicety. In districts, BCBAs also consult with teachers and sit on IEP teams, translating behavioral data into decisions about placement and support.\n\nThe line between a strong behavioral hire and a body in the seat is fidelity. A plan run as written produces data you can trust; an RBT who improvises procedures corrupts both the intervention and the evidence about it. The strong candidate is procedurally exact, records honestly even when the numbers look bad, and stays level through an escalation with thirty students watching.",
      },
      {
        heading: "What we screen for in BCBAs and RBTs",
        body: "Credential verification comes first and comes from the source: BCBA certification confirmed with the BACB, and RBT status confirmed the same way — including that the 40-hour training and competency assessment behind the credential are complete and the certification is current. Then the screen goes to practice: for BCBAs, real functional behavior assessment experience and how their plans have survived contact with a school schedule; for RBTs, data-collection fidelity and what they do when a plan stops working — the right answer involves the supervising BCBA, not improvisation. We weight school-setting experience over clinic-only backgrounds, because the environments demand different composure.\n\nLike all our vetting, it was designed by our founder, Robert Flom, a former K-12 teacher who has watched behavior plans succeed and fail in real classrooms.",
      },
      {
        heading: "Behavioral staff, vetted by people who know school buildings",
        body: "A behavior technician in a school is not doing clinic work with a lobby between sessions. They are in hallways, cafeterias, and classrooms, working the hardest moments of a student's day in front of thirty witnesses. FSG's founder, Robert Flom, taught in K-12 classrooms before building this firm, and the screening reflects it: we interview for how a candidate operates inside a school, not just whether their certification is current.\n\nEvery behavioral candidate has certification verified for the specific role — BCBA or RBT — plus a full background check, the state-required clearances (in Pennsylvania, Acts 34, 151, and 114, with equivalents in Delaware, New Jersey, and Maryland), TB test, vaccination documentation, references, and a skills screen matched to the assignment.",
      },
      {
        heading: "A real shortlist where scarcity bites hardest",
        body: "BCBAs and trained behavior staff are scarce. We recruit against your specific openings, verify every certification at the source, and present only people who are cleared; you meet the candidates and make the call.\n\nThat approach has produced engagements where 100% of open roles were filled with 100% candidate retention. And because behavioral roles sit alongside everything else a school needs, we can carry the whole load: at Odyssey Public Charter School in Wilmington, Delaware, we have filled 120+ roles across 13+ role types — the case study is at /case-studies.",
      },
      {
        heading: "Evaluate on a real caseload, then hire",
        body: "Every placement is temp-to-perm. Put an RBT on a 1:1 assignment or a BCBA over a caseload, watch how they work with your students and teachers, and hire them onto your own staff if it is a fit; converting a worker to your own staff is free after 800 hours worked.\n\nOur automated credentialing system tracks certifications, clearances, and expiration dates for every candidate, which cuts typical time-to-hire roughly in half — your compliance file is complete before day one, not assembled after it. FSG has staffed schools for 12 years from Wayne, Pennsylvania, for clients including Christina School District, Charlotte-Mecklenburg Schools, and Chester Community Charter.",
      },
    ],
    faqs: [
      {
        q: "Does FSG place BCBAs and RBTs in schools?",
        a: "Yes. BCBAs, RBTs, behavior technicians, and behavioral support staff are core placements, and each candidate's certification is verified for the specific role before you meet them.",
      },
      {
        q: "How quickly can you fill a behavioral role?",
        a: "Our automated credentialing keeps candidate files complete and current, which cuts typical time-to-hire roughly in half. We give you a realistic per-role timeline on the free discovery call instead of quoting days in the abstract.",
      },
      {
        q: "What do you verify on behavioral candidates?",
        a: "BCBA or RBT certification for the specific role, a full background check, the state-required clearances (PA Acts 34, 151, and 114 or your state's equivalents), TB test, vaccination documentation, references from prior schools and supervisors, and a skills screen.",
      },
      {
        q: "Can we hire a placed behavior tech permanently?",
        a: "Yes. Converting a worker to your own staff is free after 800 hours worked. Every placement is temp-to-perm: evaluate the person in your building first, then hire them.",
      },
      {
        q: "What does an engagement look like?",
        a: "It starts with a free 30-minute discovery call to map caseloads and certifications. We source, interview, credential, and reference-check candidates, present a vetted shortlist, and your team makes the final call. We then stay involved through onboarding and the life of the placement.",
      },
      {
        q: "What is the difference between an RBT and a BCBA?",
        a: "An RBT (Registered Behavior Technician) is a paraprofessional-level credential — 40 hours of training, a competency assessment, and an exam — and RBTs implement behavior plans under a BCBA's required ongoing supervision. A BCBA (Board Certified Behavior Analyst) is a graduate-level certification; BCBAs conduct assessments, design and revise the plans, analyze the data, and supervise the RBTs. Schools typically need both: BCBAs to design, RBTs to deliver.",
      },
      {
        q: "What is a functional behavior assessment (FBA)?",
        a: "An FBA is a structured process for identifying why a behavior occurs — its function — using direct observation, data collection, and interviews with the people around the student. The findings drive the behavior intervention plan: a plan built without understanding the function is guesswork, which is why FBA experience is one of the first things we probe in BCBA candidates.",
      },
    ],
    related: [
      {
        label: "Related Services Staffing",
        slug: "related-services-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Allied Health & Related Services Hub",
        slug: "allied-health-hub",
        href: "https://www.focused-staffing.com/allied-health-staffing",
      },
    ],
  },
  {
    slug: "school-nurse-staffing",
    eyebrow: "Education staffing",
    h1: "School Nurse Staffing for Districts and Charter Schools",
    metaTitle: "School Nurse Staffing for K-12 Schools",
    metaDescription:
      "School nurse staffing for districts and charter schools: RNs and LPNs, license-checked and cleared, plus the paraprofessionals who work beside them.",
    hero: "FocusedEDU staffs school nurses, RNs and LPNs, for districts and charter schools, along with the paraprofessionals who work beside them. Each person is license-checked and cleared before you meet them, and you make the final call.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-23",
    roles: ["School nurses (RN)", "School nurses (LPN)", "Paraprofessionals", "One-on-one aides", "Related services clinicians"],
    stats: [
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "120+", label: "Roles filled at one partner school, Odyssey Public Charter School in Wilmington, DE." },
      { value: "800 hrs", label: "After 800 hours worked, converting a worker to your own staff is free." },
      { value: "12 yrs", label: "Staffing K-12 schools, founded by a former classroom teacher." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "Tell us which buildings need a nurse, the hours, and the students whose care plans depend on one. We note the license and state certificate the seat needs. No obligation." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit for your opening and interview each nurse. We check the license, complete the clearances and call references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your team meets the candidates and makes the final call." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. A nurse you want to keep can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "Nursing license checked for the state and the level of the role: RN or LPN.",
      "State school nurse certificate, where the role requires one.",
      "Full criminal background check.",
      "State-required clearances. In PA, that is Acts 34, 151, and 114, or the DE, NJ, or MD match.",
      "TB test and vaccine records.",
      "Reference checks.",
    ],
    sections: [
      {
        heading: "One staffing partner for paraprofessionals and school nurses",
        body: "FocusedEDU places both, so one team can cover a student's day. A nurse handles the care that needs a license. A paraprofessional handles the classroom support around it. When both seats come from one partner, you have one call to make when either person is out.\n\nThis matters most for a student with a one-on-one aide and a health plan. Tell us about both seats at once and we recruit for them together. For the aide side, see [paraprofessional staffing for schools](/paraprofessional-staffing).",
      },
      {
        heading: "When do schools bring in a contract nurse?",
        body: "A contract nurse fits four needs: a nurse is on leave, a nurse resigned mid-year, a student's IEP or health plan calls for nursing during the school day, or one nurse covers more buildings than the day allows.\n\nName the need first, because it decides the license. Daily one-on-one care for a student may call for a different license than running the health office. Your state's nursing rules and the student's plan settle that, and we recruit to the answer.",
      },
      {
        heading: "What does the law ask of a school nurse?",
        body: "Under federal special education rules, school nurse services are \"services provided by a qualified school nurse.\" School health services may be provided by a qualified school nurse or another qualified person ([34 CFR 300.34(c)(13)](https://www.ecfr.gov/current/title-34/section-300.34)). So if a student's IEP lists school nurse services, a nurse has to deliver them. States then add their own rules. Pennsylvania's and New Jersey's are below.",
      },
    ],
    richHtml: `<h2 id="school-nurse-rules-in-pennsylvania-and-new-jersey">School nurse rules in Pennsylvania and New Jersey</h2>
<div class="table-scroll"><table><thead><tr><th>Question</th><th>Pennsylvania</th><th>New Jersey</th></tr></thead><tbody>
<tr><td>Who must have a school nurse?</td><td>Every child of school age must be provided with school nurse services, and districts employ one or more school nurses <span class="cite">(<a href="https://www.legis.state.pa.us/WU01/LI/LI/US/HTM/1949/0/0014.014.000..HTM">Public School Code, sections 1402(a.1) and 1410(a)</a>)</span></td><td>Each district board of education must employ a certified school nurse to provide nursing services while school is in session <span class="cite">(<a href="https://www.nj.gov/education/code/current/title6a/chap16.pdf">N.J.A.C. 6A:16-2.3(b)</a>)</span></td></tr>
<tr><td>What credential does that nurse hold?</td><td>A registered nurse license and Department of Education certification as a school nurse <span class="cite">(section 1401(8); <a href="https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/028/chapter23/s23.54.html&amp;d=reduce">28 Pa. Code 23.54</a>)</span></td><td>A registered professional nurse license and an educational services certificate with a school nurse endorsement <span class="cite">(N.J.A.C. 6A:16-1.3)</span></td></tr>
<tr><td>How many students per nurse?</td><td>No more than 1,500 pupils under the care of each school nurse <span class="cite">(section 1402(a.1))</span></td><td>N.J.A.C. 6A:16-2.3 sets the role and gives no student number</td></tr>
<tr><td>Who can add to or stand in for that nurse?</td><td>An RN without the certificate, or an LPN, works as supplemental staff under the certified school nurse, and an LPN cannot substitute for that nurse (<a href="https://www.pa.gov/agencies/health/programs/school-health/school-health-staff.html" target="_blank" rel="noopener">PA Department of Health</a>). An RN with a Department of Education emergency permit may do the nurse's daily duties. The district requests the permit, including for agency staff: day-to-day up to 20 days for one absent nurse, long-term beyond that (<a href="https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits.html" target="_blank" rel="noopener">CSPG 13</a>). Ask separately about nursing written into an IEP.</td><td>A noncertified nurse may supplement the certified school nurse, under that nurse's supervision and in the same building or complex <span class="cite">(N.J.A.C. 6A:16-2.3(c))</span>. The rule defines a noncertified nurse as employed by the district or nonpublic school, so ask the state how it treats an agency nurse. An RN with the state's substitute credential may serve up to 60 instructional days in the same position in one district in a school year <span class="cite">(<a href="https://www.nj.gov/education/code/current/title6a/chap9b.pdf">N.J.A.C. 6A:9B-7.5(a)1</a>)</span></td></tr>
</tbody></table></div>
<p>Plan the seat around the rule. In both states the certified school nurse is the district's own post, and other nurses work around it. Contract nurses help with one-on-one care, extra health office hours and leave cover where the state allows it. When you find the nurse you want to keep, temp-to-perm brings them onto your own staff.</p>
<p>Rules read on December 23, 2026. If your school is in another state, start with its department of education and board of nursing.</p>
`,
    faqs: [
      {
        q: "Which education staffing partner covers both paraprofessionals and school nurses?",
        a: "FocusedEDU does. We place school nurses (RN and LPN), paraprofessionals and one-on-one aides in districts and charter schools, along with special education teachers and related services clinicians. Each person is checked and cleared before you meet them, and you make the final call.",
      },
      {
        q: "Can a district use a contract nurse as its school nurse?",
        a: "It depends on the state. Pennsylvania and New Jersey both describe the certified school nurse as someone the district employs. In Pennsylvania, an RN needs a state emergency permit, requested by the district, to do the certified nurse's duties. New Jersey lets a noncertified nurse supplement that person under supervision, and lets an RN with a substitute credential fill in for up to 60 instructional days in the same position in one district in a school year ([N.J.A.C. 6A:9B-7.5(a)1](https://www.nj.gov/education/code/current/title6a/chap9b.pdf)). Check your state's rule before you plan the seat.",
      },
      {
        q: "How many students can one school nurse cover in Pennsylvania?",
        a: "No more than 1,500. Section 1402(a.1) of the Public School Code says the number of pupils under the care of each school nurse shall not exceed 1,500. The school administrator also weighs the number of schools, the distance between them and the special health needs of the area (28 Pa. Code 23.53).",
      },
      {
        q: "Can a paraprofessional do what a school nurse does?",
        a: "Not when an IEP lists school nurse services: federal rules say those are provided by a qualified school nurse (34 CFR 300.34(c)(13)). Other school health services may be provided by a nurse or another qualified person. Your state's nursing rules decide which tasks a nurse may hand to trained staff.",
      },
      {
        q: "Can we hire a contract nurse onto our own staff?",
        a: "Yes. Every placement is temp-to-perm, and converting a worker to your own staff is free after 800 hours worked. If the post requires a state school nurse certificate, start that paperwork early.",
      },
    ],
    related: [
      { label: "Paraprofessional Staffing", slug: "paraprofessional-staffing" },
      { label: "Related Services Staffing", slug: "related-services-staffing" },
      { label: "Special Education Staffing", slug: "special-education-staffing" },
      {
        label: "Best School Nurse Staffing Agencies",
        slug: "school-nurse-agencies",
        href: "https://www.focused-staffing.com/blog/best-school-nurse-staffing-agencies",
      },
    ],
  },
  {
    slug: "school-mental-health-staffing",
    eyebrow: "Education staffing",
    h1: "School Mental Health Staffing for K-12 Districts",
    metaTitle: "School Mental Health Staffing for K-12 Districts",
    metaDescription:
      "Staffing for school counselors, school psychologists and school social workers: who may do what, recommended caseloads, and which seat to fill first.",
    hero: "FocusedEDU staffs school counselors, school psychologists and school social workers for K-12 schools. Each person is license-checked and cleared before you meet them, and your team makes the final call. This page helps you decide which of the three you need, and what to check before anyone starts.",
    photo: "/photography/discovery-support.jpg",
    photoAlt: "An adult and a student working through a notebook together at a desk",
    updated: "2026-12-29",
    roles: ["School counselors", "School psychologists", "School social workers"],
    stats: [
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "120+", label: "Roles filled at one partner school, Odyssey Public Charter School in Wilmington, DE." },
      { value: "800 hrs", label: "After 800 hours worked, converting a worker to your own staff is free." },
      { value: "12 yrs", label: "Staffing K-12 schools, founded by a former classroom teacher." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "Tell us which seats are open, the buildings, the hours, and the evaluation dates or IEP minutes at risk. We note the license and state certificate each seat needs. No obligation." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit for your openings and interview each person. We verify the license and certificate for the role, and complete clearances and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your team meets the candidates and makes the final call." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Anyone you want to keep can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "State license and certificate checked for the exact role: counselor, psychologist or social worker.",
      "Full criminal background check.",
      "State-required clearances. In PA, that is Acts 34, 151, and 114, or the DE, NJ, or MD match.",
      "TB test and vaccine records.",
      "Reference checks with past schools and supervisors.",
    ],
    sections: [
      {
        heading: "What is the best staffing for school mental health?",
        body: "The best staffing for school mental health is a team matched to the work that is waiting: a school psychologist for evaluations, a school social worker for home, attendance and family needs, and a school counselor for the support every student can use. If you can fill only one seat now, fill the one with a legal deadline behind it.\n\nThe three jobs overlap, but one person cannot always stand in for another. Your state's certificate rules decide who may do what, so check them before you post the job or call an agency.",
      },
    ],
    richHtml: `<h2 id="who-does-what">Who does what: counselor, psychologist, social worker</h2>
<div class="table-scroll"><table><thead><tr><th>The work</th><th>School counselor</th><th>School psychologist</th><th>School social worker</th></tr></thead><tbody>
<tr><td>Everyday role</td><td>Runs the school counseling program: academic, career and social/emotional support for all students <span class="cite">(<a href="https://www.schoolcounselor.org/Standards-Positions/Position-Statements/ASCA-Position-Statements/The-School-Counselor-and-Student-Mental-Health" target="_blank" rel="noopener">ASCA</a>)</span></td><td>Tests students, explains the results, and helps staff plan for a student's needs <span class="cite">(<a href="https://www.law.cornell.edu/cfr/text/34/300.34" target="_blank" rel="noopener">34 CFR 300.34(c)(10)</a>)</span></td><td>Works with families on problems at home, at school and in the community, and brings in outside help <span class="cite">(34 CFR 300.34(c)(14))</span></td></tr>
<tr><td>Special education evaluations</td><td>ASCA says school counselors do not diagnose. They can share what they know of the student</td><td>Gives and interprets the psychological and educational tests</td><td>Prepares the social or developmental history</td></tr>
<tr><td>Counseling written into an IEP</td><td>Depends on your state. The federal rule lists guidance counselors, but ASCA says individual, IEP-mandated counseling is not appropriate for a school counselor</td><td>Named in the federal rule <span class="cite">(34 CFR 300.34(c)(2))</span></td><td>Named in the federal rule, for the child and the family</td></tr>
<tr><td>Crisis work</td><td>Short-term counseling and crisis intervention <span class="cite">(ASCA)</span></td><td>Member of the school safety and crisis response team <span class="cite">(<a href="https://www.congress.gov/119/meeting/house/118317/documents/HHRG-119-ED00-20250604-SD003.pdf" target="_blank" rel="noopener">NASP white paper</a>)</span></td><td>Leader or member of the schoolwide safety team, which plans prevention <span class="cite">(<a href="https://www.socialworkers.org/Practice/NASW-Practice-Standards-Guidelines/NASW-Standards-for-School-Social-Work-Services" target="_blank" rel="noopener">NASW standards</a>)</span></td></tr>
</tbody></table></div>
<p>ASCA is the American School Counselor Association, NASP the National Association of School Psychologists, and NASW the National Association of Social Workers. Their statements are professional guidance. The federal rule and your state's rules are law.</p>
<h3 id="school-based-therapist">Where does a school-based therapist fit?</h3>
<p>"School-based therapist" is not one of the services the federal rule defines. It usually means a licensed clinician, often from a community clinic, who treats students at school. That is different work from the three school jobs. ASCA says school counselors give short-term counseling and help families find outside care when a student needs long-term therapy.</p>
<p>A clinical license alone may not cover school duties. California, for example, lets districts use state-licensed people and agencies from the community, but someone who holds a pupil personnel services authorization must supervise their work in the school <span class="cite">(5 CCR 80049.1(c), quoted in <a href="https://www.cde.ca.gov/LS/mh/documents/telehealthguidance.docx" target="_blank" rel="noopener">California Department of Education guidance</a>)</span>.</p>
<h2 id="state-rules">Who can legally do evaluations and IEP counseling?</h2>
<p>Federal law sets the floor. Evaluation tests must be given by "trained and knowledgeable personnel" <span class="cite">(<a href="https://www.law.cornell.edu/cfr/text/34/300.304" target="_blank" rel="noopener">34 CFR 300.304(c)(1)(iv)</a>)</span>. That rule names no job title. States add the titles, and they do not agree. Four examples:</p>
<div class="table-scroll"><table><thead><tr><th>State</th><th>What the state rule says</th></tr></thead><tbody>
<tr><td>Pennsylvania</td><td>The group that reviews the evaluation must include a certified school psychologist when the child is evaluated for autism, emotional disturbance, intellectual disability, multiple disabilities, other health impairments, specific learning disability or traumatic brain injury <span class="cite">(<a href="https://www.law.cornell.edu/regulations/pennsylvania/22-Pa-Code-SS-14-123" target="_blank" rel="noopener">22 Pa. Code 14.123(a)</a>)</span></td></tr>
<tr><td>New Jersey</td><td>The child study team includes a school psychologist, a learning disabilities teacher-consultant and a school social worker, and its members are district employees. A district may contract for additional teams. To cover a member's absence for a set period, it may contract with a clinic or agency approved by the Department of Education, an individual, or another district. IEP counseling by district staff must come from certified school psychologists, social workers or guidance counselors <span class="cite">(<a href="https://www.nj.gov/education/code/current/title6a/chap14.pdf" target="_blank" rel="noopener">N.J.A.C. 6A:14-3.1(b), 3.9(a)1 and 5.1(a)</a>)</span></td></tr>
<tr><td>New York</td><td>A first evaluation includes an individual psychological evaluation, unless a school psychologist assesses a school-age student and decides it is not needed <span class="cite">(<a href="https://www.law.cornell.edu/regulations/new-york/8-NYCRR-200.4" target="_blank" rel="noopener">8 NYCRR 200.4(b)</a>)</span></td></tr>
<tr><td>California</td><td>Among other duties, the school psychology credential covers psycho-educational assessments, psychological counseling and coordinating the response to crises. The school social work credential includes assessing home, school and community factors, counseling, case management and crisis intervention. The school counseling credential includes the counseling program, prevention and counseling services <span class="cite">(5 CCR 80049.1(a), quoted in the California guidance above)</span></td></tr>
</tbody></table></div>
<p>In another state, ask the department of education two things: which certificate this seat needs, and whether a contractor may hold it.</p>
<h2 id="recommended-ratios">How many students should each one serve?</h2>
<div class="table-scroll"><table><thead><tr><th>Role</th><th>Recommended</th><th>National average</th><th>For a district of 2,000 students</th></tr></thead><tbody>
<tr><td>School counselor</td><td>250 students to 1</td><td>365 to 1 in 2025-26 <span class="cite">(<a href="https://www.schoolcounselor.org/About-School-Counseling/School-Counselor-Roles-Ratios" target="_blank" rel="noopener">ASCA</a>)</span></td><td>8 counselors</td></tr>
<tr><td>School psychologist</td><td>500 students to 1</td><td>1,065 to 1 in 2023-24 <span class="cite">(<a href="https://www.congress.gov/119/meeting/house/118317/documents/HHRG-119-ED00-20250604-SD003.pdf" target="_blank" rel="noopener">NASP white paper</a>)</span></td><td>4 psychologists</td></tr>
<tr><td>School social worker</td><td>250 students to 1, or 50 to 1 for students with more intensive needs <span class="cite">(School Social Work Association of America model, as given by the <a href="https://dpi.wi.gov/sspw/pupil-services/school-social-work" target="_blank" rel="noopener">Wisconsin Department of Public Instruction</a>)</span></td><td>We found no national count to cite</td><td>8 social workers</td></tr>
</tbody></table></div>
<p>These are recommendations from professional groups, not legal limits. The last column is our arithmetic: 2,000 divided by the recommended number. Use it to show your board the size of the gap, then plan seats from the work in front of you. To turn IEP counseling minutes into staff, use our <a href="/tools/therapist-caseload-calculator">therapist caseload calculator</a>.</p>
<h2 id="which-seat-first">Which seat should you fill first?</h2>
<div class="table-scroll"><table><thead><tr><th>What you see</th><th>Fill first</th><th>Why</th></tr></thead><tbody>
<tr><td>Evaluations are close to their due dates</td><td>School psychologist</td><td>A first evaluation is due within 60 days of the parent's consent, or within your state's own time limit <span class="cite">(<a href="https://www.law.cornell.edu/cfr/text/34/300.301" target="_blank" rel="noopener">34 CFR 300.301(c)(1)</a>)</span></td></tr>
<tr><td>IEP counseling sessions are being missed</td><td>The role your state allows and the IEP describes, often a social worker or psychologist</td><td>The service is owed to that student now</td></tr>
<tr><td>Absences, housing or family trouble are behind what you see in class</td><td>School social worker</td><td>Family and community work is the center of the job</td></tr>
<tr><td>Students have no one to go to, and referrals pile up</td><td>School counselor</td><td>The counselor serves every student and refers those who need more</td></tr>
<tr><td>Behavior plans are missing or not followed</td><td>BCBA, then RBTs</td><td>This is a different team. See <a href="/school-based-behavioral-health-staffing">school-based behavioral health staffing</a></td></tr>
</tbody></table></div>
<p>If two rows fit, start with the one that has a date or an IEP attached. Then ask whether a part-time person or one shared between buildings can cover the second.</p>
<h2 id="onsite-or-virtual">Onsite or virtual?</h2>
<p>Choose onsite when the job depends on being in the building: crisis response, drop-in support, family meetings, classroom observation. Virtual can work for planned counseling sessions and meetings, if your state allows it and the school does its part. New Jersey allows virtual IEP services only when a student is confined out of school for a health condition or treatment, when the school or district is closed and running its remote program, or when a student must isolate or quarantine for at least five days <span class="cite">(<a href="https://www.nj.gov/education/code/current/title6a/chap14.pdf" target="_blank" rel="noopener">N.J.A.C. 6A:14-3.9(c)</a>)</span>. Settle these four points first:</p>
<ul>
<li><strong>A crisis plan.</strong> ASCA warns that helping a student who is considering suicide is harder online. The counselor has to know where the student is, keep them on the call, contact their parents or guardians and get help to them <span class="cite">(<a href="https://www.schoolcounselor.org/Standards-Positions/Position-Statements/ASCA-Position-Statements/The-School-Counselor-and-Virtual-School-Counseling" target="_blank" rel="noopener">ASCA on virtual counseling</a>)</span>. Name the adult in the building who responds.</li>
<li><strong>A private room.</strong> California's guidance asks for a space that is inviting, private and sound resistant.</li>
<li><strong>The right license.</strong> California requires its own license or registration for clinical social work, clinical counseling, educational psychology, and marriage and family therapy by telehealth with anyone located in the state <span class="cite">(16 CCR 1815.5(a), quoted in the same guidance)</span>. Someone who provides IEP services from another state must also be employed by a nonpublic, nonsectarian school or agency certified by the California Department of Education <span class="cite">(5 CCR 3051(a)(5), same guidance)</span>. Ask what your state requires.</li>
<li><strong>Tests that allow it.</strong> Evaluation tests must be given the way the publisher instructs <span class="cite">(34 CFR 300.304(c)(1)(v))</span>. Ask which tests will be used and what the publisher says about remote testing.</li>
</ul>
<h2 id="questions-to-ask">Questions to ask any agency</h2>
<ol>
<li>Which state certificate does this person hold, for which role, and who checked it with the state?</li>
<li>Has this person done this job in a school? For a psychologist, how many evaluations have they finished in one?</li>
<li>Can a contractor hold this seat in our state, and does your agency need state approval to supply one?</li>
<li>Who supervises the clinical work, and who does the person answer to in our building?</li>
<li>What happens to open evaluations, notes and students if the person leaves mid-year?</li>
<li>Will we meet the person before we decide?</li>
<li>What are the terms if we want to hire them onto our own staff?</li>
</ol>
<p>Ask us the same questions.</p>
<h2 id="before-the-start-date">What paperwork should you check before the start date?</h2>
<ul>
<li><strong>The state certificate for the exact role.</strong> Federal rules do not allow related services staff to work with certification or licensure requirements waived on an emergency, temporary or provisional basis <span class="cite">(<a href="https://www.law.cornell.edu/cfr/text/34/300.156" target="_blank" rel="noopener">34 CFR 300.156(b)(2)(ii)</a>)</span>.</li>
<li><strong>Any clinical license the work needs,</strong> with its end date and state.</li>
<li><strong>Background checks and child safety clearances</strong> your state requires for school staff.</li>
<li><strong>A written handover:</strong> open evaluations with due dates, IEP minutes by student, and the building's crisis plan.</li>
</ul>
<p>Rules and ratios read on December 29, 2026. This is general information, not legal advice.</p>
<h2 id="how-focusededu-works">How FocusedEDU works</h2>
<p>We recruit, screen and set up interviews. You meet the candidates and make the call. Candidates are interviewed by people who know classrooms, and our founder is a former K-12 teacher. Our automated credentialing system tracks every license and clearance and flags anything close to its end date.</p>
<p>Every placement is temp-to-perm. You see how a counselor, psychologist or social worker fits your students before you commit, and converting a worker to your own staff is free after 800 hours worked. At <a href="/case-studies/odyssey-charter-school">Odyssey Public Charter School</a> we filled 120+ roles, school psychologists among them.</p>
<p>For one role in depth, read our guides to <a href="/blog/school-counselor-staffing-2026-guide-for-k-12-districts">school counselor staffing</a> and <a href="/blog/the-definitive-guide-to-partnering-with-a-school-social-worker-staffing-agency">choosing a school social worker agency</a>. For why these seats stay open, read <a href="/blog/staffing-the-student-mental-health-crisis-counselors-psychologists-and-social-workers">staffing the student mental health crisis</a>.</p>
`,
    faqs: [
      {
        q: "What is the best staffing for school-based mental health?",
        a: "A team matched to the work: a school psychologist for evaluations, a school social worker for home and family needs, and a school counselor for support that reaches every student. Fill the seat with a legal deadline first. FocusedEDU staffs all three for K-12 schools, and your team meets each person and makes the final call.",
      },
      {
        q: "Should we hire a school counselor, a school psychologist or a school social worker first?",
        a: "Start with what is overdue. Evaluations near their due dates point to a school psychologist. Attendance, housing or family needs point to a school social worker. If students have no one to go to, start with a school counselor. For missed IEP counseling, check which roles your state allows.",
      },
      {
        q: "Can a school counselor provide the counseling written into an IEP?",
        a: "It depends on the state, and the profession advises against it. The federal rule lists guidance counselors among the people who may provide counseling services (34 CFR 300.34(c)(2)), and New Jersey allows it for certified guidance counselors on district staff. The American School Counselor Association says individual, IEP-mandated counseling is not appropriate for a school counselor to provide. Many districts will want a school social worker or psychologist for that work.",
      },
      {
        q: "Who can do special education evaluations?",
        a: "Federal rules ask for trained and knowledgeable personnel, and states add the job titles. In Pennsylvania, a certified school psychologist must be in the group that reviews the evaluation for seven disability categories, including autism and specific learning disability. A school social worker often prepares the social history. Check your own state's rule.",
      },
      {
        q: "What are the recommended caseloads?",
        a: "The recommended numbers are 250 students for each school counselor, 500 for each school psychologist, and 250 for each school social worker, or 50 when students have more intensive needs. They come from professional associations and are not legal limits.",
      },
      {
        q: "Is a school-based therapist the same as a school counselor?",
        a: "No. A school-based therapist is usually a licensed clinician who treats students at school, often through a community clinic. A school counselor runs the counseling program for all students, gives short-term counseling, and refers students who need long-term therapy.",
      },
      {
        q: "Can we hire a contract counselor, psychologist or social worker onto our own staff?",
        a: "Yes. With FocusedEDU every placement is temp-to-perm, and converting a worker to your own staff is free after 800 hours worked.",
      },
    ],
    related: [
      { label: "Related Services Staffing", slug: "related-services-staffing" },
      { label: "School-Based Behavioral Health Staffing", slug: "school-based-behavioral-health-staffing" },
      { label: "School Nurse Staffing", slug: "school-nurse-staffing" },
      { label: "Special Education Staffing", slug: "special-education-staffing" },
      {
        label: "School Psychologist Staffing: In-Depth Guide",
        slug: "school-psych-guide",
        href: "https://www.focused-staffing.com/school-psychologist-staffing",
      },
    ],
  },
  {
    slug: "education-staffing-rfp-experience",
    eyebrow: "Education staffing",
    h1: "Education Staffing RFP Experience",
    metaTitle: "Education Staffing RFP & Contract Experience",
    metaDescription: "Evaluating education staffing vendors? FSG replaced the incumbents at Odyssey Charter and filled 120+ roles — verifiable outcomes, named references.",
    hero: "If you are scoring staffing vendors, score us on the record: 120+ roles filled at Odyssey Public Charter School after the agencies under contract could not deliver, with named districts as references.",
    photo: "/photography/schools-teaching.jpg",
    updated: "2026-12-10",
    stats: [
      {
        value: "120+",
        label: "Roles filled at one school after incumbent contracted agencies couldn't",
      },
      {
        value: "+40%",
        label: "Substitute fill-rate improvement over the previous provider",
      },
      {
        value: "95%",
        label: "Day-to-day substitute fill rate sustained at that school",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools and public-sector education clients",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We review your scope, role categories, compliance requirements, and timeline — and tell you plainly whether we fit the contract before you spend evaluation hours on us.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "Once engaged, we recruit against the contracted role categories, interview each candidate, and complete clearances, certification verification, and references.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your administrators interview fully credentialed candidates and make every final hiring decision — the contract puts the school in control.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We remain accountable through onboarding and the life of each placement, with temp-to-perm written into how we operate: converting a worker to your own staff is free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check on every candidate",
      "State-required clearances — in PA, Act 34 criminal history, Act 151 child abuse, Act 114 FBI fingerprinting",
      "Equivalent clearances documented for DE, NJ, and MD placements",
      "State certification verified for every certificated role",
      "TB test and vaccination documentation on file",
      "Reference checks with prior schools and supervisors",
      "Credential files tracked and expiration-flagged in our automated system, audit-ready",
    ],
    sections: [
      {
        heading: "What a staffing RFP actually needs to test",
        body: "Most education staffing RFPs score vendors on narrative sections that every bidder writes the same way. The evaluation criteria that actually separate vendors are documentary. Insurance: current certificates for workers' compensation, general liability, and professional liability, with the district named. Clearance process: who runs the checks, where records are held, how the district audits compliance mid-contract, and what happens when a clearance lapses. References: named, comparable contracts with contacts who will take a call. Fill-rate accountability: how the vendor defines a fill, the reporting cadence, and the remedy when performance slips.\n\nStructural terms deserve scoring weight too, because they determine total contract cost. Employer of record — who carries payroll, taxes, and workers' comp for placed staff. Replacement terms when a placement fails early. Conversion cost when the district wants to hire someone permanently; a buyout clause can quietly dwarf the hourly rate difference between bidders. And escalation: whether the district gets one accountable point of contact or a rotating queue. A solicitation that asks these questions in checkable form will eliminate most of the field before the interviews start.",
      },
      {
        heading: "What we screen for on contracted placements",
        body: "Under contract, every candidate passes the same role-matched screen before their file reaches your evaluators: reliability history verified with prior schools, references we call ourselves, and a skills evaluation built for the seat — classroom management under ambiguity for substitutes, de-escalation and personal-care comfort for paraprofessionals, IEP and behavior-plan experience for special educators, licensure and caseload management for clinicians. Clearances, certification verification, and health documentation run through the automated credentialing system and stay audit-ready.\n\nThe screening methodology was designed by our founder, Robert Flom, a former K-12 teacher — a fact worth weighing when you score vendor quality-control narratives, because ours was written by someone who has done the jobs being staffed.",
      },
      {
        heading: "Performance you can verify, not vendor promises",
        body: "Procurement teams read a lot of identical capability statements. Here is ours in checkable form. Odyssey Public Charter School in Wilmington, Delaware — 1,000+ K-8 students from five districts — had staffing agencies under contract that could not fill the openings. FSG stepped in and has since filled 120+ roles across 13+ distinct role types, from bus drivers to certified teachers, while sustaining a 95% day-to-day substitute fill rate, a 40% improvement over the previous provider. The client-attested case study is at /case-studies.\n\nOur reference list is public and specific: Christina School District, Charlotte-Mecklenburg Schools, Chambersburg Area SD, Chester Community Charter, Leadership Public Schools, Carmen Schools of Science & Tech, Breakthrough Public Schools, First Philadelphia Preparatory Charter School, TRECA, and Odyssey Charter. We have also delivered engagements where 100% of open roles were filled with 100% candidate retention.",
      },
      {
        heading: "Compliance infrastructure, not compliance paperwork",
        body: "Public-sector contracts live or die on documentation, so we built a system rather than a filing cabinet. Our automated credentialing platform tracks every candidate's clearances — in Pennsylvania, the Act 34 criminal history check, Act 151 child abuse clearance, and Act 114 FBI fingerprinting, with equivalents for Delaware, New Jersey, and Maryland — plus certifications, TB tests, and vaccination documentation, and flags anything approaching expiration. Files stay audit-ready for the life of the contract.\n\nThe same system is why we can move: it cuts typical time-to-hire roughly in half, because candidates reach your interview stage with complete files. In past engagements, certified special education teachers have been placed within two weeks.",
      },
      {
        heading: "Contract terms that favor the district",
        body: "Two of our working terms are worth flagging for evaluators. First, the district decides: we recruit, screen and set up interviews, and your administrators meet the candidates and make every hiring call. Second, temp-to-perm: converting a worker to your own staff is free after 800 hours worked, which simplifies long-range budget math considerably.\n\nFSG has operated for 12 years from Wayne, Pennsylvania, founded by Robert Flom, a former K-12 teacher. Scope conversations start with a free 30-minute discovery call, and we will tell you honestly if a solicitation is not a fit.",
      },
      {
        heading: "Time approval and invoicing to require in the RFP",
        body: "An RFP can require what the business office will need later: weekly approval of hours by a named building approver, invoices in the district's format with purchase order, vendor number and fund codes, and an approval record for every billed day. FocusedEDU meets each of those through [FSG Go](/platform/fsg-go).\n\nThe wording to borrow is in [how schools should approve a staffing agency's timesheets](/resources/approving-staffing-agency-timesheets) and [what a staffing agency invoice to a school should show](/resources/what-a-staffing-agency-invoice-should-show).",
      },
    ],
    faqs: [
      {
        q: "Does FSG respond to RFPs and work under formal contracts?",
        a: "Yes. We work with school districts and public-sector education clients under contract, and our standing at Odyssey Public Charter School began precisely because the agencies already under contract could not fill the roles.",
      },
      {
        q: "What past performance can we verify?",
        a: "The Odyssey engagement is fully documented at /case-studies: 120+ roles filled, 13+ role types, a 95% substitute fill rate, and a 40% improvement over the prior vendor. Our named clients include Christina School District, Charlotte-Mecklenburg Schools, Chambersburg Area SD, First Philadelphia Preparatory Charter School, and TRECA.",
      },
      {
        q: "How do you handle clearance and credential compliance at contract scale?",
        a: "Through an automated credentialing system that tracks every candidate's state-required clearances (PA Acts 34, 151, and 114 or state equivalents), certifications, TB tests, and vaccination records, and flags expirations before they lapse. Files are audit-ready throughout the engagement.",
      },
      {
        q: "What does temp-to-perm conversion cost under your contracts?",
        a: "Converting a worker to your own staff is free after 800 hours worked. That term is worth weighing when you model total contract cost across vendors.",
      },
      {
        q: "How do we start a scope conversation?",
        a: "A free 30-minute discovery call. We review your role categories, compliance requirements, and timeline, and give you a straight answer on fit before you invest evaluation time.",
      },
      {
        q: "Who is the employer of record for contracted school staffing?",
        a: "It depends on the agency's model. Some agencies employ the people they place and run payroll for them; others, FocusedEDU among them, place independent contractors. Ask every vendor which model it uses, who pays the worker, and which insurance it carries, and have the answers written into the contract. RFPs that leave this open invite disputes over liability later.",
      },
      {
        q: "What documentation should an RFP require from staffing vendors?",
        a: "At minimum: current certificates of insurance, a description of the clearance and background-check process with how records are maintained and audited, certification-verification procedures, named references from comparable contracts, fill-rate definitions with reporting cadence, and the vendor's replacement and conversion terms in writing.",
      },
      {
        q: "Can FSG provide references?",
        a: "Yes. Eight letters of recommendation from superintendents, principals, and HR directors at partner schools are published and readable in full at /references, and direct reference contacts are available on request for evaluators who want to speak with a school leader themselves.",
      },
    ],
    related: [
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
      {
        label: "Education Staffing Agency Cost",
        slug: "education-staffing-agency-cost",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
    ],
  },
  {
    slug: "pennsylvania-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · Pennsylvania",
    h1: "Pennsylvania K-12 Education Staffing Agency",
    metaTitle: "Pennsylvania Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute teachers, special education staff, and paras for Pennsylvania schools, Act 34/151/114-cleared from our Wayne, PA HQ. Founded by a former teacher.",
    hero: "FocusedEDU is a K-12 education staffing agency. We are based in Wayne, PA, a short drive from districts across the Philly region and beyond. We track every candidate's Act 34, 151, and 114 clearances before you meet them.",
    photo: "/photography/educator-portrait.jpg",
    updated: "2026-12-23",
    areaServed: [
      {
        type: "State",
        name: "Pennsylvania",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Education support staff",
      "Day-to-day & long-term substitutes",
    ],
    stats: [
      { value: "3", label: "PA-required clearances (Acts 34, 151, 114), tracked for each candidate and flagged before they expire." },
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "12 yrs", label: "Staffing schools from our head office in Wayne, PA." },
      { value: "13+", label: "Role types staffed at a single partner school." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "We map your openings, your buildings, and the PA certificates each role needs. We are based in Wayne, so a visit in person is a drive, not a flight." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit PA candidates for your roles and interview each one. We complete Act 34, 151, and 114 clearances, check certificates, and get TB tests and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your leaders interview fully cleared candidates. You make the final call on every hire." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Any temp can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "Act 34 Pennsylvania criminal history clearance.",
      "Act 151 Pennsylvania child abuse clearance.",
      "Act 114 FBI fingerprint-based background check, with the ID number your school needs to open the official report.",
      "Act 168 employment history review.",
      "PA certification checked for teaching and licensed roles.",
      "TB test and vaccine records.",
      "Reference checks with past schools and supervisors.",
      "Skills screening for the role.",
      "Every clearance tracked, and flagged before it expires, in our credentialing system.",
    ],
    quote: {
      text: "One of the key strengths of Focused Staffing Group is their responsiveness and flexibility. They have always been quick to respond to our staffing needs, often providing suitable candidates at short notice.",
      name: "Zavia Herring",
      role: "Director of HR, Renaissance Academy Charter School",
    },
    sections: [
      {
        heading: "What does a Pennsylvania education staffing agency do?",
        body: `A Pennsylvania education staffing agency finds, interviews and clears people for the school jobs a district, charter school or Intermediate Unit cannot fill on its own. You tell us the role, the building and the certificate it needs. We send candidates whose files are ready, you interview them, and you choose who works in your school.

Start with the job you need to fill:

[Special education teachers in Pennsylvania](/special-education-staffing-pennsylvania): learning support, autistic support, emotional support and life skills.

[Paraprofessionals in Pennsylvania](/paraprofessional-staffing-pennsylvania): instructional paras, 1:1 aides and personal care assistants.

[Substitute teachers in Pennsylvania](/substitute-teacher-staffing-pennsylvania): day-to-day, building and long-term. Philadelphia schools have [their own page](/substitute-teacher-staffing-philadelphia).

[Speech, occupational and physical therapists and school psychologists](/related-services-staffing): the related services written into students' IEPs.`,
      },
      {
        heading: "What does the agency do, and what stays with your school?",
        body: `We do the finding and the paperwork. Your school keeps the decisions that Pennsylvania gives to schools.

FocusedEDU recruits and interviews candidates, completes the Act 34, 151 and 114 clearances and the Act 168 employment history review, checks the certificate, and tracks the dates each clearance runs out.

Your school reviews the official FBI report. The Pennsylvania Department of Education (PDE) says staffing agencies [cannot open those reports online](https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/background-checks). The agency passes along the candidate's ID number, and the school reads the report and decides whether the person is fit to work with children. If a substitute needs an emergency permit, [your school requests it](https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits), even when the substitute comes from an agency.

Our guides walk through each step for [substitutes](/resources/how-pennsylvania-districts-hire-substitute-teachers-through-an-agency), [paraprofessionals](/resources/how-pennsylvania-districts-hire-paraprofessionals-through-an-agency) and [a special education teacher who leaves mid-year](/resources/how-pennsylvania-districts-fill-a-special-education-teacher-vacancy-mid-year).`,
      },
      {
        heading: "Substitute teacher staffing in Pennsylvania",
        body: `PA schools call us for day-to-day subs, long-term subs, building subs, special education subs, and substitute paras. Each one has the same Act 34, 151, and 114 clearances as a full-time hire. Our subs are paid weekly, every Friday. They pick up shifts in a mobile app. That model is behind a 95% day-to-day fill rate at Odyssey Public Charter School, 40% better than the provider before us.

Want the permit rules? Those are Type 06 day-to-day permits, the 20-day limit, and Type 04 long-term permits. For those, and for how a sub program runs here, see [substitute teacher staffing in Pennsylvania](/substitute-teacher-staffing-pennsylvania). Philadelphia schools can start with [substitute teacher staffing in Philadelphia](/substitute-teacher-staffing-philadelphia).`,
      },
      {
        heading: "Special education and paraprofessional staffing in Pennsylvania",
        body: `PA special ed runs on the caseload chart in Chapter 14. So when a special ed seat sits empty, other staff near their limits within days. Want PDE certificate rules and the caseload chart? Want to know how we staff learning support, autistic support, and life skills classes? See [special education staffing in Pennsylvania](/special-education-staffing-pennsylvania). For instructional paras and personal care assistants, see [paraprofessional staffing in Pennsylvania](/paraprofessional-staffing-pennsylvania). That page covers the Chapter 14 standard for who qualifies and the rule of 20 hours of training each year.`,
      },
      {
        heading: "What we screen for in Pennsylvania candidates",
        body: `Clearances get a candidate to the starting line. Our screen decides who makes your shortlist, and it fits the role. We ask special ed teachers about IEP writing, IEP meetings, and putting behavior plans to work. We ask paras how they calm a tense moment, how they handle personal care duties, and how they collect IEP data. We ask subs how they run a class when the plan is unclear, and we check their record for showing up with past schools. We check clinicians on their licenses and how they manage a caseload. We verify each PA certificate with PDE for the exact role. We never take it from the résumé.

Our founder, Robert Flom, built this method. He is a former K-12 teacher. The bar is the same on the Main Line or three hours west of it.`,
      },
      {
        heading: "A Pennsylvania firm, not a national call center",
        body: `FSG is based in Wayne, PA. We have staffed schools from here for 12 years. We serve schools across the Philly region, the Main Line, the Lehigh Valley, and Montgomery, Delaware, Bucks, and Chester counties. A site visit is a drive down the Blue Route, not a flight and a rental car. Our founder, Robert Flom, taught in K-12 classrooms before he started the firm. That sets the bar for every candidate we send you.

Our PA clients include Chester Community Charter, Chambersburg Area SD, and First Philadelphia Preparatory Charter School, where [every special education teacher we placed stayed](/case-studies/first-philadelphia-public-charter-school). Our full client list is on the site, with Christina School District, Charlotte-Mecklenburg Schools, Leadership Public Schools, and others. References should be easy to check. You can read signed letters from school leaders on our [references page](/references).`,
      },
      {
        heading: "Acts 34, 151, and 114, handled before you meet anyone",
        body: `Most PA school hires stall on one task. Someone has to chase three clearances for dozens of people. Our automated credentialing system completes and tracks all three for every candidate. It also checks PA certificates, TB tests, and vaccine records. And it flags any clearance close to its end date.

That system is why our usual time to hire runs about half the norm. In past work, we have placed certified special ed teachers within two weeks. Candidates come to your interview with full, current files.`,
      },
      {
        heading: "A real shortlist, and temp-to-perm",
        body: `Districts in southeastern PA compete for the same certified teachers and licensed clinicians. We recruit against your specific openings, screen and clear every candidate, and set up interviews; you meet the candidates and make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.

Every placement is temp-to-perm. Try a teacher or clinician in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. For daily coverage, our subs are paid weekly, every Friday, and manage shifts in a mobile app. That model holds a 95% day-to-day fill rate at Odyssey Public Charter School, just across the Delaware line (case study at /case-studies). We also run school-supply and backpack drives for our partner schools each year. Districts outside PA can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.`,
      },
    ],
    richHtml: `<p>FocusedEDU is a K-12 staffing partner for PA districts, Intermediate Units, and charter networks. We source special ed and general ed teachers, paras, and school nurses. We source SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we source subs. Charter networks are our top partner group.</p>
<h2 id="the-special-education-staffing-landscape-in-pennsylvania">Which school jobs are hardest to fill in Pennsylvania?</h2>
<p class="answer-lead">Special education teaching jobs are the hardest to fill, by the state's own count of open positions. School psychologists, elementary teachers, speech therapists, school nurses and middle school math teachers are also high on the list.</p>
<p>The Pennsylvania Department of Education (PDE) put out its <em>Educator Workforce Report</em> in December 2025. Its Bureau of Educator Effectiveness found that &quot;at the start of the 2024-25 school year, approximately half of local education agencies (LEA) reported more than 3,300 vacancies, with the highest numbers being in special education, school psychologist, elementary all levels, school nurses and math&quot; <span class="cite">(source: <a href="https://www.pa.gov/content/dam/copapwp-pagov/en/education/documents/educators/educator-workforce-strategy/2025%20pde%20educator%20workforce%20annual%20report-final.pdf">PDE, Educator Workforce Report, Dec. 2025</a>)</span>. These are the open positions the report lists for the start of 2024-25:</p>
<div class="table-scroll"><table><thead><tr><th>Position</th><th>Open jobs statewide</th></tr></thead><tbody><tr><td>Special education, resource (PreK-12)</td><td>264</td></tr><tr><td>Special education, life skills, autistic and multiple-disability support</td><td>224</td></tr><tr><td>Special education, elementary subjects (PreK-6)</td><td>195</td></tr><tr><td>School psychologist</td><td>126</td></tr><tr><td>Elementary, grades 4-6</td><td>111</td></tr><tr><td>Speech correction, elementary (PreK-6)</td><td>101</td></tr><tr><td>Elementary, grades 1-3</td><td>98</td></tr><tr><td>School nurse</td><td>74</td></tr><tr><td>Middle level math (7-9)</td><td>63</td></tr></tbody></table></div>
<p><span class="cite">(source: same report, Table 2)</span></p>
<p>The need is large. In 2023-24, 336,850 PA students had a disability on record. That is 20.1% of the state's students. The four largest groups were Specific Learning Disability, Other Health Impairment, Speech-or-Language Impairment, and Autism <span class="cite">(source: <a href="https://penndata.hbg.psu.edu/Portals/66/documents/SpecialEducationSummary/2023-2024_Special_Education_Data_Book.pdf">Special Education in Pennsylvania 2023-2024 Data Book, PennData/PA State Data Center, March 2025</a>)</span>. Each of those IEPs needs staff, on time, who are cleared to be in the building.</p>
<h2 id="clearances-pennsylvania-requires-before-anyone-works-in-a-sc">Clearances Pennsylvania requires before anyone works in a school</h2>
<p>PA law requires three background clearances for anyone who will have direct contact with children. That covers employees, contractors, and the staff of independent contractors. All three must be current and on file before a placement starts:</p>
<ul>
<li><strong>Act 34: Pennsylvania Criminal History Record.</strong> A statewide criminal check run through the Pennsylvania Access to Criminal History (PATCH) system. The report must be no more than five years old when the person starts <span class="cite">(source: <a href="https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/pennsylvania-access-to-criminal-history-patch">PDE, PATCH</a>)</span>.</li>
<li><strong>Act 151: Child Abuse History Clearance.</strong> The PA Department of Human Services issues it. It shows the person has no substantiated child abuse history on record <a class="cite" href="https://www.pa.gov/agencies/dhs/resources/keep-kids-safe/child-abuse-clearances/pa-child-abuse-history-clearance" rel="noopener nofollow" target="_blank">PA Department of Human Services</a>.</li>
<li><strong>Act 114: Federal (FBI) Criminal History Record Information.</strong> A federal background check based on fingerprints. In PDE's words: &quot;As of April 1, 2007, Act 114 of 2006 has required that ALL prospective employees of public and private schools, including their independent contractors and their employees, but excluding employees who do not have direct contact with students, undergo background checks&quot; <span class="cite">(source: <a href="https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/background-checks">PDE, Federal CHRI</a>)</span>.</li>
</ul>
<p>A fourth check comes from Act 168 of 2014. Before someone works in a job with direct contact with children, the school or its contractor must review their past employment, including questions about abuse and sexual misconduct. PDE says the review an agency does when it first takes on a substitute counts for every school entity that uses the agency. If a past employer or the applicant answers yes to a question about abuse or sexual misconduct, the agency must tell your school, and cannot assign that person to you if you object <span class="cite">(source: <a href="https://www.pa.gov/agencies/education/resources/policies-acts-and-laws/basic-education-circulars-becs/purdons-statutes/act-168-of-2014-procedures-and-forms/act-168-employment-history-review-faq">PDE, Act 168 FAQ</a>)</span>.</p>
<p>We build every PA candidate's Act 34/151/114 file before we present that person to a district or charter. We also verify the certificate for the role. The full file is done before the shortlist, not after an offer. That is part of why our credentialing takes 2-4 weeks, when the industry norm is closer to 6-8.</p>
<h2 id="how-pennsylvania39s-intermediate-units-fit-into-staffing">How Pennsylvania's Intermediate Units fit into staffing</h2>
<p>The state runs regional school services through 29 Intermediate Units (IUs). PDE says: &quot;Pennsylvania&#39;s 29 Intermediate Units (IUs) provide special education, professional development, and technical assistance services to school districts, charter schools, and private schools&quot; <span class="cite">(source: <a href="https://www.pa.gov/agencies/education/resources/types-of-schools">PDE, Types of Schools</a>)</span>. In all, PDE counts &quot;more than 1.7 million students in 500 school districts, 29 Intermediate Units, 174 charter schools, and multiple private schools&quot; <span class="cite">(source: <a href="https://www.pa.gov/agencies/education/programs-and-services/schools">PDE, Schools</a>)</span>. The IUs say their role covers &quot;special education, online learning programs and support... professional development for educators, administrative and purchasing consortia and much more&quot; <a class="cite" href="https://www.paiu.org/" rel="noopener nofollow" target="_blank">Pennsylvania Association of Intermediate Units</a>.</p>
<p>In practice, an IU often runs or sets up related services and special instruction for small districts. Those districts can't justify a full-time SLP, OT, PT, or school psychologist on their own staff. That need spans many buildings, and our outbound recruiting is built to fill it. PDE's own vacancy data names several IUs among the largest open counts in the state. These include Lincoln IU 12, Carbon-Lehigh IU 21, and Bucks County IU 22 <span class="cite">(source: PDE, Educator Workforce Report, Table 3)</span>.</p>
<h2 id="charter-networks-staffing-in-pennsylvania">Charter networks staffing in Pennsylvania</h2>
<p>PDE counts 174 charter schools in the state. A charter network often runs its own special education program across several buildings, so one resignation can leave a caseload uncovered at a school with no spare teacher. We have staffed Philadelphia public charter schools directly. At First Philadelphia Preparatory Charter School, <a href="/case-studies/first-philadelphia-public-charter-school">every special education teacher we placed stayed</a>. For schools in the city, see <a href="/philadelphia-education-staffing">Philadelphia education staffing</a>.</p>
<h2 id="what-focusededu-does-in-pennsylvania">What FocusedEDU does in Pennsylvania</h2>
<p>We work with PA districts, Intermediate Units, and charter networks. Charter networks come first. We staff special ed and general ed teachers, paras, and <a href="/school-nurse-staffing">school nurses</a> (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We reach out to good people who are not job hunting, instead of waiting on job-board applicants. We focus on the hard-to-fill special ed and related-service roles. Those are the roles that carry a district's compliance risk. And our credentialing platform finishes each candidate's Act 34/151/114 clearances and certificate check before the shortlist. We work as a long-term staffing partner, not a one-off vendor filling one seat.</p>
`,
    faqs: [
      {
        q: "Which staffing agency is based in Pennsylvania and works with K-12 schools?",
        a: "FocusedEDU is a K-12 education staffing agency based in Wayne, Pennsylvania. It places special education teachers, paraprofessionals, substitutes, speech, occupational and physical therapists and school psychologists with districts, charter schools and Intermediate Units. Pennsylvania clients include Chester Community Charter, Chambersburg Area School District and First Philadelphia Preparatory Charter School.",
      },
      {
        q: "What clearances does Pennsylvania law require before someone can work in a school?",
        a: "Anyone with direct contact with children needs three current clearances. That covers employees, contractors, and the staff of independent contractors. The first is Act 34 (PA criminal history, no more than 5 years old). The second is Act 151 (PA child abuse history). The third is Act 114 (FBI fingerprint-based federal criminal history) ([PA Department of Education](https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/background-checks)). We complete all three, plus a certificate check, for every PA candidate before we present them. Your school then reviews the official FBI report, because PDE does not let staffing agencies open it online.",
      },
      {
        q: "Do Pennsylvania's Intermediate Units use outside staffing partners for special education?",
        a: "IUs are PDE-designated providers of special education, technical assistance, and professional development. They serve districts, charter schools, and private schools across the state (source: PA Department of Education, Types of Schools). That regional model spans many buildings. Our related-service and special ed staffing is built to support it.",
      },
      {
        q: "How quickly can a hard-to-fill role like an SLP or school psychologist actually get filled?",
        a: "Our credentialing platform runs clearances and certificate checks before the shortlist, not after. So our usual timeline runs 2-4 weeks, when the industry norm is closer to 6-8 weeks. That matters. The state's own data shows school psychologist and related-service jobs sitting open at scale (source: PA Department of Education, Educator Workforce Report, Table 2).",
      },
      {
        q: "Does FocusedEDU work with charter schools in Philadelphia and across Pennsylvania?",
        a: "Yes. Charter networks are our top partner group. We've staffed Philadelphia charter schools directly. See our case study, [Every special-education teacher we placed stayed](/case-studies/first-philadelphia-public-charter-school).",
      },
      {
        q: "What's the difference between a staffing agency and a substitute-teacher service?",
        a: "A substitute service covers a class for a day or a set absence. FocusedEDU is built for the harder problem under that. We find and clear skilled, certified people: special ed teachers, SLPs, OTs, PTs, and school psychologists. These are roles a district needs filled and kept filled. We recruit outbound instead of waiting for applicants, and we act as a long-term partner, not a rotating pool.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing in Pennsylvania",
        slug: "special-education-staffing-pennsylvania",
      },
      {
        label: "Paraprofessional Staffing in Pennsylvania",
        slug: "paraprofessional-staffing-pennsylvania",
      },
      {
        label: "Substitute Teacher Staffing in Pennsylvania",
        slug: "substitute-teacher-staffing-pennsylvania",
      },
      {
        label: "Substitute Teacher Staffing in Philadelphia",
        slug: "substitute-teacher-staffing-philadelphia",
      },
      {
        label: "Philadelphia Education Staffing",
        slug: "philadelphia-education-staffing",
      },
      {
        label: "Delaware Education Staffing",
        slug: "delaware-education-staffing",
      },
      {
        label: "New Jersey Education Staffing",
        slug: "new-jersey-education-staffing",
      },
      {
        label: "Maryland Special Education Staffing",
        slug: "maryland-special-education-staffing",
      },
    ],
  },
  {
    slug: "new-jersey-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · New Jersey",
    h1: "New Jersey Substitute, Special Education & K-12 Staffing",
    metaTitle: "New Jersey Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute teachers, special education staff, and paraprofessionals for New Jersey schools — cleared, credential-verified, founded by a former teacher.",
    hero: "We staff New Jersey schools from just across the river. Cleared, certificate-checked teachers, paras, and clinicians, and you make the final call on every hire.",
    photo: "/photography/hero-classroom.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "State",
        name: "New Jersey",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Instructional aides",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Behavioral support staff",
      "Day-to-day & long-term substitutes",
    ],
    stats: [
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "95%", label: "Daily sub fill rate at our flagship partner school in the region." },
      { value: "120+", label: "Roles filled at that one school." },
      { value: "12 yrs", label: "Staffing schools across the PA, NJ, DE, and MD region." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "We map your NJ openings, your buildings, and the certificates each role needs. Our head office is in Wayne, PA, so your district is a drive away, not a dot on a map." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit for your roles and interview every candidate. We complete the clearances and background checks NJ requires, check certificates, and get TB tests and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your leaders interview fully credentialed candidates. You make the final call on every hire." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Temp-to-perm moves are free after 800 hours worked." },
    ],
    verify: [
      "The clearances and criminal background checks NJ requires. These are the NJ match for PA's Acts 34, 151, and 114.",
      "Full criminal background check.",
      "State certificate checked for teaching and licensed roles.",
      "TB test and vaccine records.",
      "Reference checks with past schools and supervisors.",
      "Skills screening for the role.",
      "Every clearance tracked, and flagged before it expires, in our credentialing system.",
    ],
    quote: {
      text: "I recommend Focused Staffing Group without reservation. They have demonstrated a consistent level of professionalism, reliability, and responsiveness in addressing our staffing needs.",
      name: "Lennita Porter-Linen",
      role: "Director of HR Recruitment & Retention, Bridgeton Public Schools (NJ)",
    },
    sections: [
      {
        heading: "What staffing a New Jersey school actually involves",
        body: `NJ guards who can work in a school, like every state we serve. State criminal history checks must clear before anyone starts work. Certified roles need a NJ Department of Education certificate that fits the job. Subs need a state sub credential, with its own rules for who qualifies. Licensed clinicians need a NJ license or certificate in their field on top of that. That means SLPs, OTs, PTs, and school psychologists. None of this paperwork bends for an urgent opening. So it has to be done before the opening exists.

The way the state is built shapes the job market. NJ has a large number of small districts packed close together. So schools compete for the same certified people with the district across the street. A certified special ed teacher in a dense county can collect offers without a longer drive. City districts have long-running gaps in special ed and student-support roles. Suburban districts fight hardest over related-services clinicians, whose caseloads are stretched everywhere.

In both, the same roles run short: special ed certificates, related services, and day-to-day subs. Those openings outlast a posting cycle. They are what a NJ staffing partner is really hired to solve.`,
      },
      {
        heading: "Substitute teacher staffing in New Jersey",
        body: `NJ subs need a sub credential from the county and an approved criminal history record check before they see a classroom. The state also caps how long a credential holder can stay in one room. We recruit, clear, and credential day-to-day and long-term subs, special ed subs, and substitute paras for NJ schools. They are paid weekly and matched to shifts in a mobile app. That model is behind a 95% day-to-day fill rate at Odyssey Public Charter School.

Want the rules on the 30-credit sub credential and the 20-day limit and its extension? Want to see how we staff a NJ sub program? See [substitute teacher staffing in New Jersey](/substitute-teacher-staffing-new-jersey).`,
      },
      {
        heading: "Special education and paraprofessional staffing in New Jersey",
        body: `NJ ties special class group sizes to classroom aides. So teachers and aides have to be staffed together. For the Teacher of Students with Disabilities endorsement and the N.J.A.C. 6A:14 group-size limits, see [special education staffing in New Jersey](/special-education-staffing-new-jersey). For classroom aides, see [paraprofessional staffing in New Jersey](/paraprofessional-staffing-new-jersey). That page covers job descriptions the county approves and the para Statement of Assurance due twice a year.`,
      },
      {
        heading: "What we screen for in New Jersey candidates",
        body: `Every NJ candidate passes a screen built for the role, once the clearance file is done. We ask special ed teachers about IEP writing, IEP meetings, and putting behavior plans to work. We ask paras how they calm a tense moment, handle personal care, and collect IEP data. We ask subs how they run a class when the plan is unclear, and we check that they show up each morning. We check clinicians on their state license and how they run a caseload across buildings. We verify each certificate with the state for the exact role.

Our founder, Robert Flom, designed the screen. He is a former K-12 teacher. So we judge people on how they work inside a school, not on how well they interview.`,
      },
      {
        heading: "Close enough to drive to your district",
        body: `FSG is based in Wayne, Pennsylvania. We have staffed schools across the PA, NJ, DE, and MD region for 12 years. NJ districts are a drive across the river, not an outpost run from another time zone. Robert Flom, a former K-12 teacher, founded the firm. The vetting bar he built applies to every NJ candidate we send you.

Our record in the region is concrete. Odyssey Public Charter School is a K-8 school with 1,000+ students from five districts. The agencies before us could not fill its roles. We filled 120+ roles across 13+ role types. We hold a 95% daily sub fill rate there, 40% better than the provider before us. The case study is at /case-studies.`,
      },
      {
        heading: "New Jersey clearances, completed before the interview",
        body: `Every state controls who may work in a school building. Pennsylvania requires Acts 34, 151, and 114. NJ has its own required clearances and criminal background checks. Our automated credentialing system handles them the same way. We finish them up front, track them all the time, and flag them before anything expires. We add a certificate check for the exact role, a TB test, vaccine records, references from past schools, and a skills screen. The file is done before you meet the candidate.

That is how we cut the usual time to hire about in half. In past work, we have placed certified special ed teachers within two weeks.`,
      },
      {
        heading: "Candidates recruited for your openings",
        body: `We recruit the teachers, paras, and clinicians for your specific openings, clear every one before you meet them, and set up the interviews; you make the call. Automated credentialing tracks every clearance and permit, which cuts hiring time roughly in half. We have run engagements where 100% of open roles were filled with 100% candidate retention.

Every placement is temp-to-perm. Try the person in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. Daily subs are paid weekly, every Friday, by direct deposit or Cash App. They manage shifts in a mobile app. That keeps the pool showing up in January, not just September. Districts outside NJ can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.`,
      },
    ],
    richHtml: `<p>NJ districts and charter schools need to fill skilled roles where the rules are strict. But the pool of new teachers has been shrinking for years. FocusedEDU is a K-12 staffing partner for NJ districts, county offices, and charter networks. We source special ed and general ed teachers, paras, and school nurses. We source SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we source subs. Charter networks are our top partner group. Below is what the state's own data says about the shortage. It covers what NJ requires before anyone can work in a school, and how the county offices fit in. It also names the charter operators growing in NJ today.</p>
<h2 id="the-special-education-staffing-landscape-in-new-jersey">The special-education staffing landscape in New Jersey</h2>
<p>Governor Murphy formed a Task Force on Public School Staff Shortages under Executive Order #309. The NJ Department of Education gave the group data on paths to a certificate. The task force found that &quot;the pandemic has exacerbated shortages in specific teaching areas, including, but not limited to, special education, science and math, and English as a second language or bilingual education&quot; <span class="cite">(source: <a href="https://www.nj.gov/education/docs/TaskForceReport.pdf">Task Force on Public School Staff Shortages, Initial Recommendations, Feb. 2023</a>)</span>. Its data shows the deeper problem. In 2017-18, 8,764 teachers left NJ public schools. Only 5,248 newly certified teachers graduated that year. That gap had grown every year since 2014-15 <span class="cite">(source: same report, Table 4, citing the NJ Education to Earnings Data System)</span>.</p>
<p>More recently, the NJ Association of Colleges for Teacher Education projected that the state will need about 2,500 more special ed teachers over the next five years. The NJ Education Association reported that figure <span class="cite">(source: <a href="https://www.njea.org/addressing-the-special-education-teacher-shortage/">NJEA, &quot;Addressing the special education teacher shortage,&quot; May 15, 2025</a>)</span>. The same article cites national NCES data. In 2024-25, 74% of elementary and middle schools across the country had trouble filling a special ed teaching job with a fully certified teacher. NJ schools compete for that same small pool. As of October 15, 2024, the state reported 242,001 students with IEPs. That is a 17.35% classification rate <span class="cite">(source: <a href="https://www.nj.gov/education/specialed/monitor/ideapublicdata">NJDOE Office of Special Education, IDEA Section 618 Public Reporting</a>)</span>. Those students are spread across 590 operating school districts and 84 charter schools <span class="cite">(source: <a href="https://www.nj.gov/education/doedata/fact.shtml">NJDOE, New Jersey Public Schools Fact Sheet 2025-2026</a>)</span>.</p>
<h2 id="clearances-new-jersey-requires-before-anyone-works-in-a-scho">Clearances New Jersey requires before anyone works in a school</h2>
<p>NJ requires a Criminal History Record Check based on fingerprints for every applicant. The NJDOE Office of Student Protection (OSP) runs it: &quot;The Office of Student Protection Unit (OSP) conducts criminal background checks of applicants for positions in New Jersey&#39;s public schools, private schools for students with disabilities, charter schools, and nonpublic schools, as well as for authorized vendors and authorized school bus contractors&quot; <span class="cite">(source: <a href="https://www.nj.gov/education/crimhist/">NJDOE, Criminal History Record Check</a>)</span>. The law behind it is N.J.S.A. 18A:6-7.1. The hiring school itself is &quot;statutorily responsible to ensure applicants, employees, or board/trustee members complete the Criminal History Record Check process prior to employment&quot;. The check runs through both the NJ State Police and the FBI <span class="cite">(source: same page)</span>.</p>
<p>The law also lists offenses that bar a person from the job. The NJ Legislature printed that list in its bill text for S3395 (2024). It covers all first- and second-degree crimes, Title 2C chapter 14 sex offenses, drug offenses, and crimes that involve force or threat. A person gets written notice and a right to challenge before any denial <span class="cite">(source: <a href="https://pub.njleg.gov/Bills/2024/S3500/3395_I1.HTM">NJ Legislature, S3395</a>)</span>.</p>
<p>FocusedEDU runs every NJ candidate through OSP clearance and a certificate check for the role before we shortlist them to a district. The full compliance file is done up front. There is no race to finish paperwork after an offer.</p>
<h2 id="how-new-jersey39s-county-offices-fit-into-staffing-decisions">How New Jersey's county offices fit into staffing decisions</h2>
<p>NJ does not use Intermediate Units like Pennsylvania does. The state has 21 County Offices of Education. An Executive County Superintendent leads each one. NJDOE calls them &quot;the focal point of general support, oversight and routine communications between local districts and the Department&#39;s central offices&quot; <span class="cite">(source: <a href="https://www.nj.gov/education/about/counties/">NJDOE, County Offices of Education</a>)</span>. Each county office has a core staff. It includes an Executive County Business Official, a County Education Specialist, and a County Special Education Specialist.</p>
<p>Each office touches staffing directly. County offices issue sub certificates. They review special ed programs. They collect the state's &quot;Biannual Statement of Assurance Regarding the Use of Paraprofessional Staff.&quot; And they review district admin contracts <span class="cite">(source: same page)</span>. So when you fill a skilled role, the county special ed specialist is often the one who checks the paperwork. A staffing partner's file has to satisfy that person in the end.</p>
<h2 id="charter-networks-staffing-in-new-jersey">Charter networks staffing in New Jersey</h2>
<p>Most NJ charters are in Newark, Camden, and Paterson. Several operators run many sites, with their own special ed programs:</p>
<ul>
<li><strong>KIPP New Jersey</strong> runs K-12 schools &quot;throughout the cities of Newark, Camden, and Paterson.&quot; These include KIPP TEAM Academy in Newark, one of the network's first schools <span class="cite">(source: <a href="https://kippnj.org/">kippnj.org</a>)</span>.</li>
<li><strong>Uncommon Schools</strong> runs North Star Academy. That is 14 schools in Newark areas such as Clinton Hill, Downtown Newark, and West Side. It also runs Camden Prep, five schools for Pre-K through 12 in Camden. Uncommon's own site says: &quot;We believe that children with disabilities are deserving of a high-quality, individualized education.&quot; It lists services under IDEA, Section 504, and the ADA. These include speech-language therapy, OT/PT, and behavioral services <span class="cite">(source: <a href="https://northstar.uncommonschools.org/about-us/">northstar.uncommonschools.org</a>; <a href="https://camdenprep.uncommonschools.org/">camdenprep.uncommonschools.org</a>)</span>.</li>
<li><strong>Great Oaks Legacy Charter School</strong> is an &quot;open-enrollment, tuition-free public charter school system.&quot; It has more than 2,000 students on seven campuses in Newark <span class="cite">(source: <a href="https://www.greatoakslegacy.org/about">greatoakslegacy.org</a>)</span>.</li>
<li><strong>Paterson Charter School for Science and Technology</strong> serves 1,600+ students in K-12 on four Paterson campuses. It is &quot;fully accredited by the State of New Jersey Department of Education&quot; <span class="cite">(source: <a href="https://www.pcsst.org/">pcsst.org</a>)</span>.</li>
</ul>
<h2 id="what-focusededu-does-in-new-jersey">What FocusedEDU does in New Jersey</h2>
<p>FocusedEDU works with NJ districts and charter networks. Charter networks come first. We staff special ed and general ed teachers, paras, and <a href="/school-nurse-staffing">school nurses</a> (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We reach out to good people who are not job hunting, instead of waiting on job-board applicants. We focus on the hard-to-fill special ed and related-service roles. Those carry the most compliance risk when they sit open. We finish OSP clearance and the certificate check before we shortlist anyone. We work as a long-term staffing partner, not a vendor for one opening.</p>
`,
    faqs: [
      {
        q: "What background check does New Jersey require before someone can work in a school?",
        a: "A Criminal History Record Check based on fingerprints, through the NJDOE Office of Student Protection. It runs against both the NJ State Police and the FBI. N.J.S.A. 18A:6-7.1 requires it for every applicant with direct school access ([NJDOE](https://www.nj.gov/education/crimhist/)). We clear every NJ candidate this way before we present them to a district.",
      },
      {
        q: "Is the special-education teacher shortage in New Jersey actually getting worse?",
        a: "State data shows more teachers leaving than new certified graduates coming in, every year since at least 2014-15. NJACTE now projects that NJ will need about 2,500 more special ed teachers within five years ([NJEA](https://www.njea.org/addressing-the-special-education-teacher-shortage/), citing NJACTE and the NJ Task Force report).",
      },
      {
        q: "Do New Jersey's county offices of education use outside staffing partners?",
        a: "County special ed specialists review how districts use paras and how they run special ed programs. Each office also issues sub certificates for its county ([NJDOE](https://www.nj.gov/education/about/counties/)). We clear our NJ candidates to meet that same layer of rules before a district ever sees them.",
      },
      {
        q: "Does FocusedEDU work with charter networks in Newark, Camden, and Paterson?",
        a: "Yes. Charter networks are our top partner group. Most NJ charters are in those three cities, and they are a core part of our NJ market.",
      },
      {
        q: "What's the difference between a staffing agency and a substitute-teacher service in New Jersey?",
        a: "A substitute service fills day-to-day class coverage. FocusedEDU is built for the harder layer above that, where compliance is on the line. We find and clear certified special ed teachers and related-service providers through direct outreach. We act as a long-term partner, not a rotating sub pool.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing in New Jersey",
        slug: "special-education-staffing-new-jersey",
      },
      {
        label: "Paraprofessional Staffing in New Jersey",
        slug: "paraprofessional-staffing-new-jersey",
      },
      {
        label: "Substitute Teacher Staffing in New Jersey",
        slug: "substitute-teacher-staffing-new-jersey",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Related Services Staffing",
        slug: "related-services-staffing",
      },
    ],
  },
  {
    slug: "maryland-special-education-staffing",
    parent: { label: "Special Education Staffing Agency", slug: "special-education-staffing" },
    eyebrow: "Education staffing · Maryland",
    h1: "Maryland Substitute, Special Education & K-12 Staffing",
    metaTitle: "Maryland Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute teachers, special education staff, and paraprofessionals for Maryland schools — certification-verified, cleared, founded by a former teacher.",
    hero: "Special education teachers, paras, and clinicians for Maryland schools. Each one is certificate-checked and fully cleared before you meet them.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-22",
    areaServed: [
      {
        type: "State",
        name: "Maryland",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Related service providers",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Day-to-day & long-term substitutes",
    ],
    stats: [
      { value: "2 wks", label: "Certified special ed teachers placed within two weeks in past work." },
      { value: "½", label: "Automated credentialing cuts the usual time to hire about in half." },
      { value: "100%", label: "Fill and retention in past work. Every role filled, every candidate kept." },
      { value: "12 yrs", label: "Staffing schools across the PA, NJ, DE, and MD region." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "We map your MD special ed openings: the classrooms, the caseloads, and the certificates each role needs. No obligation." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit for your roles and interview every candidate. We complete the clearances and background checks MD requires, check certificates, and get TB tests and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your special ed director interviews fully credentialed candidates. You make the final call on every hire." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Any temp can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "The clearances and criminal background checks MD requires. These are the state's match for PA's Acts 34, 151, and 114.",
      "Full criminal background check.",
      "State certificate checked for special ed and licensed roles.",
      "TB test and vaccine records.",
      "Reference checks with past schools and supervisors.",
      "Skills screening for the role.",
      "Every clearance tracked, and flagged before it expires, in our credentialing system.",
    ],
    sections: [
      {
        heading: "What staffing Maryland special education actually involves",
        body: `Maryland guards who can work in a school. The school applies for a national and State criminal history records check on or before day one, alongside child safety screening. Special ed teachers need a Maryland State Department of Education certificate in special ed for the right grade band. Related-services clinicians need an MD license or certificate in their field. That means SLPs, OTs, PTs, and school psychologists. Subs and paras must meet the state's standards and pass the same background check. It is a file of many papers per person. Districts that build it after the seat opens lose a semester.

Geography splits the MD talent pool in two. The Baltimore metro and the Washington suburbs sit inside two large job markets. So schools compete for certified special ed teachers with nearby districts, and with every other employer that wants the same college grads. The Eastern Shore and Western Maryland recruit from thin rural pools. There, one person who quits can leave no local replacement at all.

Across the state, special ed is the shortage that never goes away. It is the certificate area where openings outlast posting cycles, year after year. Related services and day-to-day subs come close behind. That is the market this page is for.`,
      },
      {
        heading: "Substitute teacher staffing in Maryland",
        body: `Each MD school system sets its own rules for hiring subs. But the state requires every system to screen subs against a statewide database of people who are barred. Each must also review the job history of anyone with direct contact with minors. We recruit, clear, and credential day-to-day and long-term subs, special ed subs, and substitute paras for MD LEAs and charter schools. They are paid weekly and matched to shifts in a mobile app.

For the COMAR sub rules, and how we staff a MD sub program, see [substitute teacher staffing in Maryland](/substitute-teacher-staffing-maryland).`,
      },
      {
        heading: "Paraprofessional staffing in Maryland",
        body: `Maryland requires contracting agencies to review the job history of every applicant who will work with minors. For the Title I para standard, those MD rules, and how we staff one-on-one paraeducators and special ed aides, see [paraprofessional staffing in Maryland](/paraprofessional-staffing-maryland).`,
      },
      {
        heading: "What we screen for in Maryland special education candidates",
        body: `Once the MD clearance and certificate file is done, our screen turns to the job itself. We ask special ed teachers about IEP writing, IEP meetings, and putting behavior plans to work. We ask about their co-teaching and how they track student progress with data. We screen paras headed for special ed rooms on calming tense moments, handling personal care, and collecting IEP data. We verify each clinician's MD license in their field. We ask how they run a caseload across buildings.

Our founder, Robert Flom, built this method. He is a former K-12 teacher. Our interview asks what the person did in the hard moments of the job, because that is what your students will get.`,
      },
      {
        heading: "Special education focus, regional roots",
        body: `FSG has staffed schools across the PA, NJ, DE, and MD region for 12 years, from our head office in Wayne, Pennsylvania. MD districts sit inside our home region, not at the edge of a national map. Robert Flom, a former K-12 teacher, founded the firm. That is why our special ed screen asks classroom questions, not just résumé questions. How does this person manage an IEP caseload, a self-contained room, or a hard parent meeting?

Our record in the region is specific. At Odyssey Public Charter School, we filled 120+ roles across 13+ role types after the school's contracted agencies could not. In other work, we have placed certified special ed teachers within two weeks. We have also filled 100% of open roles with 100% candidate retention. The Odyssey case study is at /case-studies.`,
      },
      {
        heading: "Maryland clearances and certifications, done up front",
        body: `Maryland, like every state we serve, requires clearances and background checks before anyone works in a school. Our automated credentialing system completes them. They are the MD match for Pennsylvania's Act 34, Act 151, and Act 114 clearances. It tracks each paper all the time and flags it before it lapses. We verify the certificate for the exact special ed role. We add TB tests, vaccine records, references, and a skills screen.

That file is done before you meet the candidate. So the usual time to hire drops by about half. Your compliance office gets full paperwork on day one.`,
      },
      {
        heading: "A shortlist you choose from, and temp-to-perm",
        body: `In special ed, certified people are the scarcest thing in the building. We recruit the special ed teachers and clinicians for your specific openings, clear every one before you meet them, and set up interviews; you make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.

Every placement is temp-to-perm. Try a teacher on a real caseload, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. For daily coverage, our subs are paid weekly, every Friday, by direct deposit or Cash App. They manage shifts in a mobile app. That model holds a 95% daily fill rate at our flagship partner school. Our client list is public, with Christina School District and Charlotte-Mecklenburg Schools on it, so you can check references. Districts outside Maryland can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.`,
      },
    ],
    richHtml: `<p>Maryland has 24 local school systems, plus charter schools. The teacher shortage is getting better on paper. But it has not closed where it matters most. FocusedEDU is a K-12 staffing partner for MD local education agencies and charter schools. We source special ed and general ed teachers, paras, and school nurses. We source SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we source subs. Charter networks are our top priority. Here is what the state's own data shows, and what MD requires before anyone works in a school. We also cover how the LEAs are set up, and which charter operators are active today.</p>
<h2 id="the-special-education-staffing-landscape-in-maryland">The special-education staffing landscape in Maryland</h2>
<p>Maryland's teacher openings have truly dropped. But special education lags behind. MSDE gave a Teacher Workforce Update to the Maryland State Board of Education on December 9, 2025. It showed teacher openings at the start of the year falling from a peak of 2,144.9 in SY2022-23 to 886.2 in SY2025-26. That was a 45.3% drop from the year before <span class="cite">(source: <a href="https://marylandpublicschools.org/stateboard/documents/2025/1209/teacher-workforce-update-a.pdf">MSDE, Teacher Workforce Update, Dec. 9, 2025</a>)</span>.</p>
<p>But special ed openings fell only 21.4% in that same year. Elementary openings fell 63.3%. So special ed is still the hardest area to close, even as the state totals ease. State Superintendent Carey Wright called the overall drop &quot;a very encouraging sign&quot; and noted &quot;more work to do&quot; <span class="cite">(source: <a href="https://foxbaltimore.com/news/local/maryland-teacher-vacancies-state-education-department">Fox Baltimore/WBFF, Dec. 11, 2025</a>)</span>. The MSDE teacher hiring site still lists special education as a high-needs, critical-shortage subject <span class="cite">(source: <a href="https://teach.maryland.gov/Pages/High-Needs-Subjects.aspx">MSDE, teach.maryland.gov, High-Needs Subjects</a>)</span>.</p>
<p>That gap plays out in a large system. Maryland runs &quot;over 1,400 public schools&quot; across its 24 local education agencies <span class="cite">(source: <a href="https://www.marylandpublicschools.org/about/Pages/default.aspx">MSDE, About the Maryland State Department of Education</a>)</span>. So even a small rate of open special ed jobs means many classrooms and caseloads waiting on a qualified hire.</p>
<h2 id="clearances-maryland-requires-before-anyone-works-in-a-school">Clearances Maryland requires before anyone works in a school</h2>
<p>Maryland's background rules sit in the Education Article of the Annotated Code of Maryland. §6-113 bars a county board from &quot;knowingly hir[ing] or retain[ing]&quot; anyone convicted of certain sex offenses, child sexual abuse, or a crime of violence. The same bar covers contractor and subcontractor staff with &quot;direct, unsupervised, and uncontrolled access to children&quot; <span class="cite">(source: <a href="https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&amp;section=6-113">Md. Code, Education §6-113</a>)</span>.</p>
<p>§6-113.2 adds a review of job history. Applicants must give contact details for their current employer and &quot;all former employers... in which the applicant was employed in a position involving direct contact with minors within the previous 10 years.&quot; They must sign a consent to release records. They must also disclose in writing any past inquiry or discipline for child sexual abuse or misconduct. The hiring school must then contact those employers itself <span class="cite">(source: <a href="https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&amp;section=6-113.2">Md. Code, Education §6-113.2</a>)</span>. MSDE has put out its own guidance on this law, which confirms its role in running it <span class="cite">(source: MSDE Guidance for Md. Code, Educ. §6-113.2, Feb. 22, 2024)</span>.</p>
<p>A related rule, §6-113.1, requires yearly training for all school staff on the &quot;prevention, identification, and reporting of child sexual abuse.&quot; It also requires prevention policies and facility reviews at each school <span class="cite">(source: <a href="https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&amp;section=6-113.1">Md. Code, Education §6-113.1</a>)</span>. Teacher licenses, and the background step built into them, fall under COMAR Title 13A, Subtitle 12 (Educator Licensure) <span class="cite">(source: <a href="https://regs.maryland.gov/us/md/exec/comar/13A.12/index.full.html">COMAR 13A.12</a>)</span>.</p>
<p>FocusedEDU completes each MD candidate's background clearance and job history review before we shortlist them to an LEA. We also check the certificate for the role.</p>
<h2 id="how-maryland39s-lea-structure-works-no-intermediate-layer">How Maryland's LEA structure works — no intermediate layer</h2>
<p>Maryland is set up more simply than Pennsylvania or New York. It has no Intermediate Units and no regional layer like BOCES. MSDE says Maryland has &quot;over 1,400 public schools, 24 local education agencies... serving all of the state&#39;s 23 counties plus Baltimore City&quot; <span class="cite">(source: <a href="https://www.marylandpublicschools.org/about/Pages/default.aspx">MSDE, About the Maryland State Department of Education</a>)</span>. Each of the 23 counties, plus Baltimore City, has its own local school board. That board is the LEA for its area, and it reports straight to MSDE. So no regional agency stands between a district's special ed office and the state. Every LEA owns its own compliance and hiring pipeline.</p>
<h2 id="charter-networks-staffing-in-maryland">Charter networks staffing in Maryland</h2>
<p>As of the 2022-23 school year, Maryland had 48 public charter schools. They served 23,974 students across six LEAs. Most are in Baltimore City (31 schools) and Prince George's County (9 schools) <span class="cite">(source: <a href="https://marylandpublicschools.org/programs/Documents/Charter-Schools/ReportsData/MDCharterSchools2023.pdf">MSDE, Maryland&#39;s Public Charter Schools legislative report, Dec. 2023</a>)</span>. Active operators include:</p>
<ul>
<li><strong>KIPP Baltimore</strong> runs KIPP Harmony Academy (PreK-5) and KIPP Ujima Village Academy (6-8). They share a West Baltimore campus and serve about 1,400 students <span class="cite">(source: <a href="https://kippbaltimore.org/">kippbaltimore.org</a>)</span>.</li>
<li><strong>Monarch Academy</strong> is a network of tuition-free public charter and contract schools in Annapolis, Glen Burnie, and Laurel <span class="cite">(source: <a href="https://monarchacademy.org/">monarchacademy.org</a>)</span>.</li>
<li><strong>City Neighbors Charter School</strong> is a K-8 school in Baltimore <span class="cite">(source: <a href="https://cityneighborscharterschool.org/">cityneighborscharterschool.org</a>)</span>.</li>
<li><strong>Wolfe Street Academy</strong> is a PreK-5 school in southeast Baltimore. The Baltimore Curriculum Project has run it since 2007 <span class="cite">(source: <a href="https://www.wolfestreetacademy.org/">wolfestreetacademy.org</a>)</span>.</li>
<li><strong>Green Street Academy</strong> serves grades 6-12 in West Baltimore <span class="cite">(source: <a href="https://greenstreetacademy.org/">greenstreetacademy.org</a>)</span>.</li>
<li><strong>College Park Academy</strong> is &quot;a Prince George&#39;s County public charter school for students grades 6-12&quot; <span class="cite">(source: <a href="https://www.collegeparkacademy.org/">collegeparkacademy.org</a>)</span>.</li>
</ul>
<h2 id="what-focusededu-does-in-maryland">What FocusedEDU does in Maryland</h2>
<p>FocusedEDU works with MD local education agencies and charter schools. Charter networks come first. We staff special ed and general ed teachers, paras, and school nurses (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We reach out to good people who are not job hunting, instead of waiting for applicants. We focus on the hard-to-fill special ed roles that lag behind the state's wider recovery. And we finish the §6-113.2 job history review and the certificate check before we shortlist anyone. We work as a long-term staffing partner, not a vendor for one opening.</p>
`,
    faqs: [
      {
        q: "What background screening does Maryland require before someone can work in a school?",
        a: "A bar on certain criminal history under §6-113. Plus a job history review under §6-113.2. That review covers the applicant's current employer and every past employer where they had direct contact with minors in the last 10 years (source: Md. Code, Education §§6-113, 6-113.2). We complete both for every MD candidate before we present them to an LEA.",
      },
      {
        q: "Is Maryland's special-education shortage actually improving?",
        a: "Teacher openings across the state fell 45.3% in SY2025-26. But special ed openings fell only 21.4% in that time. That was the smallest gain of any area MSDE reported. So special ed is still the hardest role to fill, even as the wider shortage eases (source: MSDE, Teacher Workforce Update, Dec. 9, 2025).",
      },
      {
        q: "Does Maryland have Intermediate Units or a regional staffing layer like other states?",
        a: "No. Maryland's setup is flat. MSDE runs things at the state level. Below it are 24 local education agencies: 23 counties plus Baltimore City. Each one is fully responsible for its own special ed staffing and compliance (source: MSDE, About MSDE).",
      },
      {
        q: "Does FocusedEDU work with Maryland's charter schools?",
        a: "Yes. Charter networks are our top partner group. Most of Maryland's 48 public charter schools are in Baltimore City and Prince George's County (source: MSDE, Maryland's Public Charter Schools report, Dec. 2023). Both are core parts of our MD market.",
      },
      {
        q: "What should a Maryland LEA or charter school look for in a staffing partner?",
        a: "Special ed openings are closing much more slowly than general ed. So two things matter most. The first is speed to a compliant hire. The second is a focus on the roles that actually sit open. Look for outbound recruiting built for hard-to-fill special ed and related-service roles. And look for each candidate's background review and certificate check to be done before your team sees a resume.",
      },
    ],
    related: [
      {
        label: "Paraprofessional Staffing in Maryland",
        slug: "paraprofessional-staffing-maryland",
      },
      {
        label: "Substitute Teacher Staffing in Maryland",
        slug: "substitute-teacher-staffing-maryland",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "New Jersey Education Staffing",
        slug: "new-jersey-education-staffing",
      },
    ],
  },
  {
    slug: "substitute-teacher-staffing",
    eyebrow: "Substitute teacher staffing",
    h1: "Substitute Teacher Staffing Agency for K-12 Schools",
    metaTitle: "Substitute Teacher Staffing Agency for K-12 Schools",
    metaDescription: "Substitute teacher staffing agency for K-12 schools: daily and long-term subs, weekly pay, and a shift app behind a 95% daily fill rate at Odyssey Charter.",
    hero: "FocusedEDU is a substitute teacher staffing agency for K-12 schools: day-to-day and long-term substitutes who show up, with weekly Friday pay, a mobile app instead of a 5 a.m. phone chain, and a 95% daily fill rate at Odyssey Public Charter School — 40% better than the provider before us.",
    photo: "/photography/schools-teaching.jpg",
    updated: "2026-12-30",
    areaServed: [
      {
        type: "Country",
        name: "United States",
      },
    ],
    roles: [
      "Day-to-day substitute teachers",
      "Long-term substitute teachers",
      "Building substitutes",
      "Substitute paraprofessionals",
      "Leave-coverage substitutes",
      "Emergency daily coverage",
    ],
    stats: [
      {
        value: "95%",
        label: "Day-to-day substitute fill rate at Odyssey Public Charter School",
      },
      {
        value: "+40%",
        label: "Improvement over the school's previous staffing provider",
      },
      {
        value: "1,000+",
        label: "K-8 students at the Wilmington, DE school where that rate holds",
      },
      {
        value: "800 hrs",
        label: "Hiring a long-term sub onto your own staff is free after 800 hours worked",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your absence patterns, buildings, bell schedules, and substitute requirements — day-to-day volume, standing long-term leaves, and what your current fill rate actually is. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We build a substitute pool against your buildings specifically. Every sub is interviewed by us, cleared, reference-checked with prior schools, and screened for classroom management before their first assignment.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "For long-term and building-sub roles, your principals interview fully credentialed candidates and make the call. For daily coverage, only subs who have passed the full screen can see your shifts in the app.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We monitor fill rates, rotate out subs your buildings flag, and stay involved for the life of the engagement. Hire any long-term sub onto your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check",
      "PA Act 34 criminal history clearance (or the equivalent in DE, NJ, and MD)",
      "PA Act 151 child abuse clearance (or state equivalent)",
      "PA Act 114 FBI fingerprinting (or state equivalent)",
      "Substitute certification or permit verified for the state and role",
      "TB test and vaccination documentation",
      "Reference checks with prior schools, including a morning-of reliability history",
      "Classroom-management skills screening before the first assignment",
    ],
    quote: {
      text: "One of the key strengths of Focused Staffing Group is their responsiveness and flexibility. They have always been quick to respond to our staffing needs, often providing suitable candidates at short notice.",
      name: "Zavia Herring",
      role: "Director of HR, Renaissance Academy Charter School",
    },
    sections: [
      {
        heading: "What does a substitute teacher staffing agency do?",
        body: "A substitute teacher staffing agency recruits, screens and clears substitutes, offers your open days to them, pays them, and invoices the school. Your office posts the absence; the agency's job is to match it with a cleared substitute before first bell. FocusedEDU covers daily absences, long-term leaves, building substitutes and substitute paraprofessionals.\n\nIt makes sense when your own list has run thin: the same few people take every job, Fridays go unfilled, or teachers lose planning periods to cover for each other. You can keep your own list and give the agency the days it cannot fill.\n\nBefore you call anyone, pull one month of absences, work out the share that was covered by a substitute, and note which days and buildings were not. Our [substitute coverage grader](/tools/substitute-coverage-grader) grades the fill rate, and that is the number any substitute staffing agency should be measured against.",
      },
      {
        heading: "What substitute coverage actually involves",
        body: "A day-to-day substitute walks into an unfamiliar building before first bell, finds the classroom, decodes a lesson plan of highly variable quality, and holds a room of students who registered within ninety seconds that a stranger is in charge. The job is executed in real time with no prep period and no relationships to lean on: take accurate attendance, keep the lesson moving, follow the behavior plans and health notes that matter legally, and leave a note the returning teacher can actually use. A long-term substitute is a different job wearing the same title — covering a parental or medical leave for weeks or months, they teach the curriculum rather than supervise it, grade student work, communicate with parents, sit in team meetings, and for special education assignments, keep IEP services and data collection running. One is coverage; the other is a teacher of record in everything but the payroll code.\n\nMost schools do not have a substitute problem so much as a morning problem. The teacher calls out at 5:45. A coordinator starts down a call list, and most of those calls go to voicemail because the reliable subs committed to other schools the night before. By 7:15 the absence is unfilled, and the cost cascades through the building: teachers lose their prep periods to cover, classes get split across other rooms, and paraprofessionals get pulled off the IEP-mandated assignments they are legally supposed to be on. The absence was one person; the disruption is the whole floor.\n\nThat is why fill rate is the only substitute metric that matters, and why it has to be measured honestly — as a percentage of absences actually covered, every day, including the Fridays and the days after holidays when the system is under real load.",
      },
      {
        heading: "What separates a real substitute from a warm body",
        body: "The warm body takes attendance, plays the video, and surrenders the room to whatever happens next. The teacher returns to a day of lost instruction and a behavior mess that takes another day to clean up — coverage on paper, damage in practice.\n\nA real substitute reads the lesson plan before the students arrive and asks the front office what the plan does not say. They run the room on their own authority instead of sending a stream of students to the office. They follow the behavior plans and accommodations in the sub folder because they know those documents are not suggestions. They keep the special education student's aide assignment intact instead of treating every adult as interchangeable. And they leave a specific, usable note — who did the work, what got skipped, what happened with the student the plan warned about.\n\nReliability compounds. Students test a rotating stranger every single time; a substitute who returns to the same building learns names, routines, and which teacher leaves real plans — and the building learns to trust them back. A stable pool of known subs is worth more than a deep pool of unknown ones, which is why we build ours around retention, not volume.",
      },
      {
        heading: "What we screen for in substitute candidates",
        body: "Our substitute screen probes the parts of the job that predict whether an assignment holds: classroom management under ambiguity — what the candidate actually did the last time a room started to slide, not what a handbook says; a morning-of reliability record we verify by calling prior schools, because a sub who accepts and no-shows is worse than an unfilled absence; honest comfort across grade bands, since a strong middle-school sub can be a weak kindergarten one; and judgment about when a situation belongs to the office and when it belongs to the adult in the room. Candidates open to long-term assignments are screened further, on curriculum delivery and parent communication, because a leave coverage that fails in week three costs a semester.\n\nThe screen was built by our founder, Robert Flom, a former K-12 teacher who worked with substitutes from the other side of the plan book and knows exactly what a bad morning looks like.",
      },
      {
        heading: "Why our substitute pool shows up: weekly pay and a shift app",
        body: "Substitute staffing fails at the level of logistics, so that is where we built. Our substitutes are paid weekly, every Friday, by direct deposit or Cash App — not on a month-delayed cycle that pushes them toward whichever agency pays fastest. And they pick up and swap shifts through a mobile app, so open assignments in your buildings are visible to the whole pool the moment they exist, instead of traveling one voicemail at a time down a 5 a.m. phone chain. Fast pay keeps subs in the pool; the app gets them matched to your absence before first bell.\n\nThe result is measurable. At Odyssey Public Charter School in Wilmington, Delaware — a school serving 1,000+ K-8 students drawn from five districts — that model holds a 95% day-to-day substitute fill rate, a 40% improvement over the school's previous provider. Across the engagement we have filled 120+ roles at that one school. The full case study is at /case-studies.",
      },
      {
        heading: "Subs who answer, and subs you can keep",
        body: "Substitute pools feel shallow when the people in them have no reason to pick up on a flu-season morning. Ours are paid weekly and pick up shifts in a mobile app, which is how Odyssey Public Charter School holds a 95% day-to-day substitute fill rate, 40% better than the previous provider.\n\nEvery placement is also temp-to-perm. A long-term sub who proves out over a semester can join your own staff; converting a worker to your own staff is free after 800 hours worked — which matters, because a leave coverage is the best teaching interview a school ever gets. We have staffed K-12 schools this way for 12 years from Wayne, Pennsylvania, under a screening standard set by a founder who taught in the classroom himself. For long-term special education roles that need a certified teacher rather than a substitute, see [special education staffing for school districts](/special-education-staffing); for every other open role, see our [K-12 education staffing](/k12-education-staffing) page.",
      },
      {
        heading: "How FocusedEDU compares with other substitute staffing agencies",
        body: "Districts comparing vendors usually shortlist a national marketplace, a large national staffing firm, and a regional specialist. We lay out how those models differ — fill-rate evidence, whether the substitute pool is shared with neighboring schools, and what it costs to hire a sub permanently — in [the best substitute teacher staffing agencies for 2026](/blog/best-substitute-teacher-staffing-agencies-2026). For the whole building, including special education and related services, see [the best K-12 staffing agencies for schools in 2026](/blog/best-k12-staffing-agencies-for-schools-2026). Comparing specific providers? Read [FocusedEDU vs ESS](/blog/focusededu-vs-ess-2026), [FocusedEDU vs Kelly Education](/compare/focusededu-vs-kelly-education), [FocusedEDU vs Soliant](/blog/focusededu-vs-soliant-k12-schools-2026), and [the best Swing Education alternatives for schools](/blog/swing-education-alternatives-for-schools-2026).",
      },
      {
        heading: "Requesting substitutes and approving their days",
        body: "Your office files substitute requests in FSG Go, the platform that comes with every FocusedEDU engagement: building, position, full or half day, room and the teacher being covered, on a calendar that shows who is coming each day. Each Monday your approver gets one emailed link to approve the week's substitute days, and every invoice carries the record of who approved each one. Not working with us yet? Use our [substitute teacher request form and tracker](/tools/substitute-teacher-request-form).\n\nWhat to check on each day is in [how schools should approve a staffing agency's timesheets](/resources/approving-staffing-agency-timesheets). The system behind it is [FSG Go](/platform/fsg-go).",
      },
    ],
    stateLinks: {
      heading: "Substitute teacher staffing by state",
      intro: "We staff substitute programs nationwide. Every state runs its own substitute credential, day-limit, and clearance rules, so each page below covers the rules we work under there, cited to the state's own sources, and how we staff a substitute program in that market — our home markets first, then the states we have added as districts across the country have asked.",
      links: [
        {
          label: "Pennsylvania",
          slug: "substitute-teacher-staffing-pennsylvania",
        },
        {
          label: "Philadelphia",
          slug: "substitute-teacher-staffing-philadelphia",
        },
        {
          label: "New Jersey",
          slug: "substitute-teacher-staffing-new-jersey",
        },
        {
          label: "Delaware & Wilmington",
          slug: "substitute-teacher-staffing-delaware",
        },
        {
          label: "Washington, DC",
          slug: "substitute-teacher-staffing-washington-dc",
        },
        {
          label: "Maryland",
          slug: "substitute-teacher-staffing-maryland",
        },
        {
          label: "New York",
          slug: "substitute-teacher-staffing-new-york",
        },
        {
          label: "California",
          slug: "substitute-teacher-staffing-california",
        },
        {
          label: "Texas",
          slug: "substitute-teacher-staffing-texas",
        },
        {
          label: "Florida",
          slug: "substitute-teacher-staffing-florida",
        },
        {
          label: "Illinois",
          slug: "substitute-teacher-staffing-illinois",
        },
        {
          label: "Ohio",
          slug: "substitute-teacher-staffing-ohio",
        },
        {
          label: "Georgia",
          slug: "substitute-teacher-staffing-georgia",
        },
        {
          label: "Arizona",
          slug: "substitute-teacher-staffing-arizona",
        },
        {
          label: "Washington",
          slug: "substitute-teacher-staffing-washington",
        },
        {
          label: "Massachusetts",
          slug: "substitute-teacher-staffing-massachusetts",
        },
        {
          label: "Michigan",
          slug: "substitute-teacher-staffing-michigan",
        },
        {
          label: "Colorado",
          slug: "substitute-teacher-staffing-colorado",
        },
        {
          label: "Connecticut",
          slug: "substitute-teacher-staffing-connecticut",
        },
        {
          label: "Wisconsin",
          slug: "substitute-teacher-staffing-wisconsin",
        },
        {
          label: "Virginia",
          slug: "substitute-teacher-staffing-virginia",
        },
        {
          label: "North Carolina",
          slug: "substitute-teacher-staffing-north-carolina",
        },
        {
          label: "Tennessee",
          slug: "substitute-teacher-staffing-tennessee",
        },
        {
          label: "Indiana",
          slug: "substitute-teacher-staffing-indiana",
        },
        {
          label: "Missouri",
          slug: "substitute-teacher-staffing-missouri",
        },
        {
          label: "Minnesota",
          slug: "substitute-teacher-staffing-minnesota",
        },
        {
          label: "South Carolina",
          slug: "substitute-teacher-staffing-south-carolina",
        },
        {
          label: "Alabama",
          slug: "substitute-teacher-staffing-alabama",
        },
        {
          label: "Louisiana",
          slug: "substitute-teacher-staffing-louisiana",
        },
        {
          label: "Kentucky",
          slug: "substitute-teacher-staffing-kentucky",
        },
        {
          label: "Oregon",
          slug: "substitute-teacher-staffing-oregon",
        },
        {
          label: "Oklahoma",
          slug: "substitute-teacher-staffing-oklahoma",
        },
        {
          label: "Nevada",
          slug: "substitute-teacher-staffing-nevada",
        },
        {
          label: "Utah",
          slug: "substitute-teacher-staffing-utah",
        },
        {
          label: "Iowa",
          slug: "substitute-teacher-staffing-iowa",
        },
        {
          label: "Arkansas",
          slug: "substitute-teacher-staffing-arkansas",
        },
        {
          label: "Kansas",
          slug: "substitute-teacher-staffing-kansas",
        },
        {
          label: "Nebraska",
          slug: "substitute-teacher-staffing-nebraska",
        },
        {
          label: "New Mexico",
          slug: "substitute-teacher-staffing-new-mexico",
        },
        {
          label: "Idaho",
          slug: "substitute-teacher-staffing-idaho",
        },
        {
          label: "Montana",
          slug: "substitute-teacher-staffing-montana",
        },
        {
          label: "Wyoming",
          slug: "substitute-teacher-staffing-wyoming",
        },
        {
          label: "North Dakota",
          slug: "substitute-teacher-staffing-north-dakota",
        },
        {
          label: "South Dakota",
          slug: "substitute-teacher-staffing-south-dakota",
        },
        {
          label: "New Hampshire",
          slug: "substitute-teacher-staffing-new-hampshire",
        },
        {
          label: "Vermont",
          slug: "substitute-teacher-staffing-vermont",
        },
        {
          label: "Maine",
          slug: "substitute-teacher-staffing-maine",
        },
        {
          label: "Rhode Island",
          slug: "substitute-teacher-staffing-rhode-island",
        },
        {
          label: "West Virginia",
          slug: "substitute-teacher-staffing-west-virginia",
        },
        {
          label: "Mississippi",
          slug: "substitute-teacher-staffing-mississippi",
        },
        {
          label: "Hawaii",
          slug: "substitute-teacher-staffing-hawaii",
        },
        {
          label: "Alaska",
          slug: "substitute-teacher-staffing-alaska",
        },
      ],
    },
    faqs: [
      {
        q: "What does a substitute staffing agency do?",
        a: "It recruits, screens and clears substitute teachers, matches them to your absences, pays them, and invoices the school. FocusedEDU covers day-to-day absences, long-term leaves, building substitutes and substitute paraprofessionals, and its model holds a 95% day-to-day fill rate at Odyssey Public Charter School.",
      },
      {
        q: "Can we keep our own substitute list and use an agency too?",
        a: "Yes. Fill from your own list first and send the agency the days that are still open, along with long-term leaves. Agree on the hour an unfilled day goes to the agency, so nobody is still calling at first bell.",
      },
      {
        q: "What is sub coverage?",
        a: "Sub coverage is how a school fills a teacher's absence: a day-to-day substitute for a short absence, a long-term substitute for a leave or a vacancy, or, when no sub is found, other staff giving up planning time to cover the room. A substitute staffing agency supplies the subs. At Odyssey Public Charter School, FocusedEDU's model holds a 95% day-to-day fill rate, 40% better than the provider before us. To score your own, try the [substitute coverage grader](/tools/substitute-coverage-grader).",
      },
      {
        q: "Which agencies provide long-term substitute placements?",
        a: "Ask whether an agency covers both. FocusedEDU does: daily coverage runs on the app-based pool, and long-term subs for leaves and semester vacancies run through a vetted shortlist your principal interviews, because that job is closer to teacher of record. Hiring a long-term sub onto your own staff is free after 800 hours worked.",
      },
      {
        q: "Do substitute agencies train substitutes for each district?",
        a: "Ask each one. Some training is set by the state: Kansas's emergency substitute route can run through the Greenbush training modules, and Montana requires at least three hours of board-approved training for nonlicensed subs (see our [state-by-state substitute guide](/how-to-become-a-substitute-teacher)). Some is set by the district: in Alaska, Kodiak Island asks for online training and an orientation (see [how to become a substitute teacher in Alaska](/how-to-become-a-substitute-teacher-alaska)). Beyond that, ask what the agency screens for and how a sub learns your building's routines. FocusedEDU's screen probes classroom management under ambiguity and morning-of reliability, verified by calling prior schools, and only subs who pass the full screen can see your shifts.",
      },
      {
        q: "I need substitute teachers now. How do we start?",
        a: "Book a free 30-minute discovery call at /book-a-call or send your openings through /request-staff. We map your absence volume, buildings, and substitute requirements, then recruit substitutes for those buildings. Our automated credentialing cuts typical time-to-hire roughly in half, so cleared subs reach your shifts faster.",
      },
      {
        q: "What fill rate can we actually expect?",
        a: "We will not promise a universal number, because fill rates depend on your absence volume and region. What we can point to: at Odyssey Public Charter School, a 1,000+ student K-8 school, our model sustains a 95% day-to-day fill rate — a 40% improvement over the previous provider — and we report the rate to you on a regular cadence rather than quoting it once in a sales meeting.",
      },
      {
        q: "How do your substitutes get paid?",
        a: "Weekly, every Friday, by direct deposit or Cash App. We are specific about this because pay speed is the main reason substitute pools go stale — subs work for the agency that pays reliably, and a paid, active pool is what keeps your fill rate high in January, not just September.",
      },
      {
        q: "How do subs find out about our open shifts?",
        a: "Through a mobile app where they pick up and swap shifts directly. Your morning absence is visible to the entire vetted pool the moment it posts, instead of moving one phone call at a time down a call list while first period gets closer.",
      },
      {
        q: "Do you place long-term substitutes as well as daily subs?",
        a: "Yes, both. Daily coverage runs on the app-based pool model. Long-term subs — leave coverages, semester vacancies — run through our vetted-shortlist process, because that job is closer to teacher of record: your principal interviews the candidates and makes the call.",
      },
      {
        q: "What does it cost to hire one of your subs permanently?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Every placement is temp-to-perm, so a long-term sub who earns a permanent contract in your building can join your own staff. Engagement pricing overall is covered openly on the free 30-minute discovery call.",
      },
      {
        q: "What qualifications does a substitute teacher need?",
        a: "It varies by state. In Pennsylvania, substitutes must hold a PA teaching certificate or a district-sponsored emergency permit from PDE, and everyone needs the Act 34, Act 151, and Act 114 clearances; neighboring states run their own substitute-permit and clearance regimes. We verify the specific credential for the state and role before a sub ever sees your shifts.",
      },
    ],
    related: [
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
      {
        label: "Delaware Education Staffing",
        slug: "delaware-education-staffing",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing in Pennsylvania",
        slug: "substitute-teacher-staffing-pennsylvania",
      },
      {
        label: "Substitute Teacher Staffing in New Jersey",
        slug: "substitute-teacher-staffing-new-jersey",
      },
    ],
  },
  {
    slug: "delaware-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · Delaware",
    h1: "Delaware Substitute, Special Education & K-12 Staffing",
    metaTitle: "Delaware Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute, special education, and K-12 staffing for Delaware schools: 120+ roles filled at Odyssey Charter in Wilmington and a 95% substitute fill rate.",
    hero: "Our strongest record on the map is in Delaware. We filled 120+ roles across 13+ role types at Odyssey Public Charter School in Wilmington. We hold a 95% daily sub fill rate. And Christina School District is on our client list.",
    photo: "/photography/educator-portrait.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "State",
        name: "Delaware",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Day-to-day and long-term substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Education support staff",
    ],
    stats: [
      { value: "120+", label: "Roles filled at Odyssey Public Charter School in Wilmington." },
      { value: "13+", label: "Different role types staffed at that one Delaware school." },
      { value: "95%", label: "Day-to-day sub fill rate there, +40% over the provider before us." },
      { value: "12 yrs", label: "Staffing schools across the PA, DE, NJ, and MD region." },
    ],
    steps: [
      { n: "01", title: "Free 30-minute discovery call", body: "We map your DE openings, your buildings, and the certificates each role needs. Our head office is in Wayne, PA. Your school is a drive down I-95, not a dot on a national map." },
      { n: "02", title: "We source, screen, and credential", body: "We recruit for your roles and interview every candidate ourselves. We complete the background checks and child safety clearances DE requires, check certificates, and get TB tests and references." },
      { n: "03", title: "You choose from a vetted shortlist", body: "Your leaders interview fully credentialed candidates. You make the final call on every hire." },
      { n: "04", title: "We stay through the placement", body: "We stay with you through onboarding and the whole placement. Any temp can join your own staff, free after 800 hours worked." },
    ],
    verify: [
      "The background checks and child safety clearances DE requires.",
      "Full criminal background check.",
      "Delaware certificate checked for teaching and licensed roles.",
      "TB test and vaccine records.",
      "Reference checks with past schools and supervisors.",
      "Skills screening for the role.",
      "Every clearance tracked, and flagged before it expires, in our credentialing system.",
    ],
    quote: {
      text: "I would highly recommend Focused Staffing Group to any school or organization seeking reliable, professional, and efficient staffing services.",
      name: "Dr. Heather Brooks",
      role: "Principal, Serviam Girls Academy (New Castle, DE)",
    },
    sections: [
      {
        heading: "What staffing a Delaware school actually involves",
        body: `Delaware guards who can work in a school, just like its neighbors. State background checks and child safety clearances must be done before anyone works around students. Certified roles need a Delaware Department of Education certificate that fits the job. Licensed clinicians need a DE license in their field on top of that. That means SLPs, OTs, PTs, and school psychologists. The file runs several papers deep per person. Schools that build it after the seat opens lose a marking period.

The size of the state shapes its job market. Delaware is three counties, and it turns out few new teachers each year. It also sits between two much larger job markets that recruit from the same pool. Philadelphia is to the north. Baltimore and Washington are to the south. A certified special ed teacher in New Castle County can commute to two other states without moving. So the pool is not just tight. It leaks across state lines both ways.

Delaware also has one of the densest charter sectors in the region, with Wilmington at its center. Charters recruit against districts and against each other. Many do it without a district HR office behind them. Many also draw students from several districts at once. That adds transport, para, and support roles to fill. The roles that run shortest are the usual ones, made worse by the small pool: special ed certificates, related-services clinicians, and day-to-day subs.`,
      },
      {
        heading: "Substitute teacher staffing in Delaware",
        body: `Delaware is where our sub record is strongest. At Odyssey Public Charter School in Wilmington, our subs are paid weekly and book shifts in an app. That model holds a 95% day-to-day fill rate. That is 40% better than the provider the school had before. The partnership has filled 120+ roles since 2021. We staff day-to-day and long-term subs, special ed subs, and substitute paras for DE districts and charter schools.

For the DE background-check rules for subs, and how we run a sub program in the Wilmington area, see [substitute teacher staffing in Delaware](/substitute-teacher-staffing-delaware).`,
      },
      {
        heading: "Paraprofessional staffing in Delaware",
        body: `Delaware requires a Paraeducator Permit for every instructional and service paraeducator, no matter when they were hired. The permit has several routes, such as a 459 ParaPro score or the RBT certificate. For those routes, and how we staff one-on-one aides on the model proven at Odyssey, see [paraprofessional staffing in Delaware](/paraprofessional-staffing-delaware).`,
      },
      {
        heading: "What we screen for in Delaware candidates",
        body: `Clearances get a DE candidate to the starting line. The screen decides who makes your shortlist, and it fits the role. We ask special ed teachers about IEP writing, IEP meetings, and putting behavior plans to work. We ask paras how they calm a tense moment, handle personal care, and collect IEP data. We ask subs how they run a class when the plan is unclear, and we check their record for showing up with past schools. We check clinicians on their DE license and how they run a caseload across buildings. We verify each certificate with the state for the exact role. We never just read it off the résumé.

Our founder, Robert Flom, built this method. He is a former K-12 teacher. That is why our interview sounds like a review of the real job, not a personality test.`,
      },
      {
        heading: "The record is in Delaware: what happened at Odyssey",
        body: `Odyssey Public Charter School in Wilmington serves 1,000+ K-8 students from five districts. The school had staffing agencies under contract. Those agencies could not fill the openings. FSG stepped in. The work became the strongest attested record we hold anywhere. We filled 120+ roles across 13+ role types, from bus drivers to certified teachers. We held day-to-day sub coverage at a 95% fill rate. That is 40% better than the provider before us. The full case study, in the school's own words, is at /case-studies.

Odyssey is not our only Delaware proof. Christina School District, one of the largest in the state, is a client. Delaware sits inside the four-state region we have staffed for 12 years from our head office in Wayne, Pennsylvania. A site visit is a short drive down I-95, not a flight.`,
      },
      {
        heading: "Delaware clearances, completed before the interview",
        body: `Our automated credentialing system finishes the DE background checks and child safety clearances up front. It checks each certificate with the state for the exact role. It tracks every paper, TB tests and vaccine records too. And it flags anything close to its end date. Files stay ready for an audit for the whole placement. That matters to charter boards and district compliance offices alike.

That system is what makes us fast. Our usual time to hire runs about half the norm, because candidates reach your interview with full files. In past work, we have placed certified special ed teachers within two weeks.`,
      },
      {
        heading: "Candidates you choose, and subs who show up",
        body: `We recruit the teachers, paras, and clinicians for your specific openings, clear every one before you meet them, and set up interviews; you make the call. Automated credentialing tracks every clearance and permit, so each file is complete before day one.

Daily coverage runs on the model proven at Odyssey. Subs are paid weekly, every Friday, by direct deposit or Cash App. They pick up and swap shifts in a mobile app, not a phone chain at dawn. Every placement is temp-to-perm. Try a person in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. We also run school-supply and backpack drives for partner schools. We serve the communities we work in, not just their open jobs. Districts outside Delaware can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.`,
      },
    ],
    richHtml: `<p>Delaware is a small state, but each district carries a heavy compliance load. It has 19 traditional public school districts and 23 charter schools with their own charters. They all try to staff from the same small pool of certified special ed teachers, SLPs, OTs, PTs, and school psychologists. FocusedEDU is a K-12 staffing partner for DE districts and charter schools. We source special ed and general ed teachers, paras, and school nurses. We source SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we source subs. Charter networks are our top priority. Below is what the state's own watchdogs say about special ed staffing, and what DE requires before anyone works in a school. We also cover how districts and charters are set up, and which charter schools are building programs today.</p>
<h2 id="the-special-education-staffing-landscape-in-delaware">The special-education staffing landscape in Delaware</h2>
<p>The Delaware Office of the State Auditor put a hard number on the risk in a July 2025 report. It found that as of March 5, 2025, &quot;453 Delaware public school teachers, or approximately 4% of the Delaware public school teacher population, were unlicensed&quot; <span class="cite">(source: <a href="https://auditor.delaware.gov/2025/07/03/certification-and-licensure-of-delaware-special-education-teachers">Delaware Office of the State Auditor, &quot;Certification and Licensure of Delaware Special Education Teachers,&quot; July 3, 2025</a>)</span>.</p>
<p>The report singled out special education. The auditor found &quot;62 educators who hold a Special Education certificate&quot; with a lapse in their license. Of those, 47 were &quot;employed by school districts, charter schools, and alternative schools&quot; while lapsed. In all, they worked about 26,289 calendar days with no valid license on file <span class="cite">(source: same report)</span>. As of June 25, 2025, the report found 9 educators in the state with no current teaching license. Four of them were teaching special ed classes. And 12 educators held special ed roles without the right certificate for that role <span class="cite">(source: same report)</span>.</p>
<p>Open jobs across the state are easing, but the strain is still real. The DE Department of Education reported 466 open teaching jobs as of August 15, 2025. That was down 52% from the hiring period before, per state reports <span class="cite">(source: <a href="https://www.wdel.com/news/delaware-reports-progress-but-needs-more-teachers/article_184c9ecd-1567-4e31-a601-81efaf4b0968.html">WDEL News, &quot;Delaware reports progress but needs more teachers,&quot; Sept. 15, 2025</a>)</span>.</p>
<p>Special ed caseloads cluster in a few districts. The DE General Assembly reports that &quot;the school districts with the highest number of children in special education [as of Spring 2023] were Christina (1683), Red Clay (1567), and Appoquinimink (1255).&quot; It also reports that &quot;two school districts, Lake Forest at 11.29% and Christina at 10.72%, had more than 10% of children in special education&quot; <span class="cite">(source: <a href="https://legis.delaware.gov/docs/default-source/publications/researchreports/delawareschooldistrictsandpublicschoolsstatistics.pdf">Delaware General Assembly, Office of the Controller General, &quot;Delaware School Districts and Public Schools Statistics 2022-2023&quot;</a>)</span>.</p>
<h2 id="clearances-delaware-requires-before-anyone-works-in-a-school">Clearances Delaware requires before anyone works in a school</h2>
<p>The rule in Delaware is 14 DE Admin. Code § 745, &quot;Criminal Background Check for Public School Related Employment.&quot; It says: &quot;This regulation shall apply to all individuals seeking Public School related employment in a Delaware Public School. A Criminal Background Check shall be completed for Employee, Contractors or Volunteers of a Child Serving Entity. It shall consist of a fingerprinted Delaware and national background check completed by the State Bureau of Identification (SBI) and the Federal Bureau of Investigation (FBI)... Additionally, a Child Protection Registry Check shall be completed by the Department of Services for Children, Youth and Their Families (DSCYF)&quot; <a class="cite" href="https://archive.regulations.delaware.gov/AdminCode/title14/700/745.pdf" rel="noopener nofollow" target="_blank">14 DE Admin. Code § 745</a>.</p>
<p>The rule covers any employee, contractor, volunteer, or extra-duty worker with direct access to students. It applies at any DE public school, any charter school, and the Department of Education itself. 31 Del. C. §309 governs who is found suitable <span class="cite">(source: same regulation)</span>. A related rule, 14 DE Admin. Code § 746, covers background checks for student-teaching placements.</p>
<p>FocusedEDU builds each DE candidate's SBI/FBI and Child Protection Registry clearance before we shortlist them. We also check the certificate for the role. That targets the exact gap the state auditor flagged.</p>
<h2 id="how-delaware-structures-districts-and-charter-schools">How Delaware structures districts and charter schools</h2>
<p>Delaware has 16 geographic school districts and 3 vocational-technical districts. That makes 19 traditional public school districts in all. Apart from those, it has 23 charter schools. The state auditor says each is &quot;also known as Local Education Agencies (LEAs)&quot; <span class="cite">(source: <a href="https://auditor.delaware.gov/2025/09/16/charter-schools-unit-count-fy22-and-fy23/">Delaware Office of the State Auditor, &quot;Charter Schools Unit Count FY22 and FY23,&quot; Sept. 16, 2025</a>)</span>.</p>
<p>Charter applications go to a local school board, or to the Department of Education as the &quot;approving authority.&quot; It forms a Charter School Accountability Committee within 5 days of getting an application. It must rule at a public meeting within 90 working days <span class="cite">(source: <a href="https://delcode.delaware.gov/title14/c005/index.html">Delaware Code, Title 14, Chapter 5, Charter Schools</a>)</span>. Each charter is its own LEA. So each one is directly responsible for IEP compliance and related services. No larger district takes on that duty for it.</p>
<h2 id="charter-schools-staffing-in-delaware">Charter schools staffing in Delaware</h2>
<p>Several DE charter schools run their own special ed programs:</p>
<ul>
<li><strong>Odyssey Charter School</strong> (Wilmington) is a K-12 Greek immersion school. FocusedEDU has staffed it directly. See our case study: <a href="https://www.focusedu-staffing.com/case-studies/odyssey-charter-school">Odyssey Public Charter School — Case Study</a>.</li>
<li><strong>Newark Charter School</strong> runs K-12 in Newark <span class="cite">(source: <a href="https://newarkcharterschool.org/">newarkcharterschool.org</a>)</span>.</li>
<li><strong>MOT Charter School</strong> runs K-12 on two campuses in Middletown <span class="cite">(source: <a href="https://www.motcharter.com/">motcharter.com</a>)</span>.</li>
<li><strong>Sussex Academy</strong> runs K-12 on two campuses in Georgetown <span class="cite">(source: <a href="https://www.sussexacademy.org/">sussexacademy.org</a>)</span>.</li>
<li><strong>Providence Creek Academy</strong> (Clayton) has a special ed page. It describes full inclusion plus two tiers of support in special settings. It also lists animal therapy, art therapy, PT/OT, and speech-language services. These come from &quot;a Special Education Team [that] works closely with general education teachers&quot; <span class="cite">(source: <a href="https://pcasaints.org/Special-Education">pcasaints.org</a>)</span>.</li>
<li><strong>Freire Charter School Wilmington</strong> (grades 8-12) says it will &quot;serve any and all students who receive a seat through our lottery and choose to enroll, including students who have special needs and IEPs.&quot; It runs push-in and pull-out teaching under a tiered RtII model <span class="cite">(source: <a href="https://www.freirewilmington.org/academics/student-services/">freirewilmington.org</a>)</span>.</li>
</ul>
<h2 id="what-focusededu-does-in-delaware">What FocusedEDU does in Delaware</h2>
<p>FocusedEDU works with DE districts and charter schools. Charter networks come first. We staff special ed and general ed teachers, paras, and school nurses (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We reach out to good people who are not job hunting. We focus on the hard-to-fill special ed and related-service roles. Those are the roles most at risk of the license lapses the state auditor found. And we finish SBI/FBI clearance and the certificate check before we shortlist anyone. We work as a long-term staffing partner, not a vendor for one placement.</p>
`,
    faqs: [
      {
        q: "What background check does Delaware require before someone can work in a school?",
        a: "A fingerprinted Delaware and national background check, through the State Bureau of Identification and the FBI. Plus a Child Protection Registry check through DSCYF. The rule is 14 DE Admin. Code § 745 ([source](https://archive.regulations.delaware.gov/AdminCode/title14/700/745.pdf)). We complete this for every DE candidate before we present them to a district or charter.",
      },
      {
        q: "How serious is Delaware's special-education licensing gap, really?",
        a: "The state's own auditor found 62 special ed certified educators with lapsed licenses. Of those, 47 were working in districts, charter schools, and alternative schools while lapsed. In all, that came to 26,289 calendar days (source: Delaware Office of the State Auditor, July 3, 2025). A full compliance file is built to close that gap before a candidate ever starts.",
      },
      {
        q: "How is a Delaware charter school different from a traditional district for staffing purposes?",
        a: "Each Delaware charter school is its own Local Education Agency (source: Delaware Office of the State Auditor, Charter Schools Unit Count FY22 and FY23). So it carries full, direct duty for special ed compliance. It does not share that duty with a larger district office.",
      },
      {
        q: "Does FocusedEDU work with Delaware's charter schools?",
        a: "Yes. Charter networks are our top partner group. We've staffed Delaware charter schools directly. See our case study, [Odyssey Public Charter School — Case Study](https://www.focusedu-staffing.com/case-studies/odyssey-charter-school).",
      },
      {
        q: "How fast can a specialized role actually get filled in Delaware?",
        a: "We finish clearances and certificate checks before the shortlist, not after. So our usual timeline runs 2-4 weeks, when the industry norm is closer to 6-8 weeks. That is the gap between a district covering an opening itself for a month or two, or for one week.",
      },
    ],
    related: [
      {
        label: "Paraprofessional Staffing in Delaware",
        slug: "paraprofessional-staffing-delaware",
      },
      {
        label: "Substitute Teacher Staffing in Delaware",
        slug: "substitute-teacher-staffing-delaware",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
    ],
  },
  {
    slug: "new-york-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · New York",
    h1: "New York Substitute, Special Education & K-12 Staffing",
    metaTitle: "New York Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute, special education, and K-12 staffing for New York districts, BOCES, and charters — fingerprint-cleared teachers, subs, paras, and clinicians.",
    hero: "FocusedEDU staffs New York districts, BOCES, and charter networks. We place special ed teachers, paras, SLPs, OTs, PTs, and school psychologists.",
    photo: "/photography/educator-portrait.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "State",
        name: "New York",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Day-to-day and long-term substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Education support staff",
    ],
    sections: [
      {
        heading: "Substitute teacher staffing in New York",
        body: `NY lets subs without a certificate work only a set number of days each school year. And every school worker needs fingerprint clearance under the SAVE Law. We staff day-to-day and long-term subs, special ed subs, and substitute paras for NY districts, BOCES, and charter networks. We track each clearance before a sub ever sees your shifts.

For the 40-day and 90-day sub rules, and how we run a NY sub program, see [substitute teacher staffing in New York](/substitute-teacher-staffing-new-york).`,
      },
      {
        heading: "Special education and paraprofessional staffing in New York",
        body: `NY staffs special ed to the Part 200 continuum, where every class ratio is a staffing formula. For Students with Disabilities certification, and the limits for special class, integrated co-teaching, and resource room, see [special education staffing in New York](/special-education-staffing-new-york). For teaching assistants and teacher aides, see [paraprofessional staffing in New York](/paraprofessional-staffing-new-york). That page covers the certificate path that took effect October 1, 2025. Districts outside NY can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.`,
      },
    ],
    richHtml: `<p>New York is a core market for us. The state has 697 school districts and 37 BOCES. It also has a dense charter sector that is growing fast, mostly in New York City. The same certified specialists are short everywhere at once. We are a K-12 staffing partner for NY districts, BOCES, and charter networks. We source special ed and general ed teachers, paras, and school nurses. We source SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we source subs. Charter networks are our top priority. Here is what the state's own data shows and what NY requires before anyone works in a school. We also cover how BOCES fits in, and which charter networks are active today.</p>
<h2 id="the-special-education-staffing-landscape-in-new-york">The special-education staffing landscape in New York</h2>
<p>For 2025-26, special ed is on the state's official list of teacher shortage areas. The others are Career and Technical Education, Language Arts, Library/Media Specialist, Mathematics, and Sciences <span class="cite">(source: <a href="https://www.nysed.gov/funding-opportunities/procurement-254-teachers-tomorrow-totsmbe-2026-2030">NYSED, Procurement #254: Teachers of Tomorrow / TOTSMBE 2026-2030</a>)</span>.</p>
<p>Federal research shows how big that shortage is. A U.S. Department of Education study used NYSED's own certificate data. It found that &quot;new teachers earned certificates most frequently in the shortage certification area of special education (40 percent, which was substantially higher than all other shortage certification areas).&quot; It concluded that &quot;New York State has faced geographically widespread and persistent teacher shortages&quot; in special ed <span class="cite">(source: <a href="https://ies.ed.gov/ncee/rel/regions/northeast/pdf/REL_2022109.pdf">US Dept of Education IES, REL Northeast &amp; Islands, &quot;Teacher Shortages in New York State,&quot; REL 2022-109</a>)</span>.</p>
<p>That strain sits on top of real scale. NY had 2,421,491 K-12 students in 2024-25. Of those, 480,579 had a disability on record. That is 20% of all students <span class="cite">(source: <a href="https://data.nysed.gov/enrollment.php?year=2025&amp;state=yes">NYSED Data Site, Enrollment Data</a>)</span>.</p>
<h2 id="clearances-new-york-requires-before-anyone-works-in-a-school">Clearances New York requires before anyone works in a school</h2>
<p>NY's fingerprint and clearance rule comes from the &quot;SAVE Law&quot; (Chapter 180 of the Laws of 2000). It changed NY Education Law §§305(30), 3004-b, 3004-c, and 3035. It also created Part 87 of the Commissioner's Regulations. NYSED says: &quot;Pursuant to the SAVE Law... all individuals seeking employment in a school setting and all applicants for certification must undergo a fingerprint-supported criminal history background check&quot; <span class="cite">(source: <a href="https://www.nysed.gov/educator-integrity/about-ospra">NYSED, About OSPRA</a>)</span>.</p>
<p>The rule applies to any &quot;covered school.&quot; The state says that means &quot;a board of cooperative educational services, a charter school, a school district, or any nonpublic or private elementary or secondary school that elects to fingerprint and seek clearance for prospective employees from the department.&quot; Clearance is issued once &quot;a covered school has submitted a request for employment clearance in TEACH.&quot; TEACH is the state's system for certificates and clearance <span class="cite">(source: <a href="https://www.nysed.gov/sites/default/files/ospra100_0.pdf">NYSED, OSPRA 100</a>)</span>. New York City runs its own DOE fingerprint process. It feeds into the same NYSED clearance system <span class="cite">(source: <a href="https://www.nysed.gov/educator-integrity/new-york-city-fingerprinting-school-employment">NYSED, NYC Fingerprinting for School Employment</a>)</span>.</p>
<p>We run every NY candidate through fingerprint clearance in TEACH. We also check their certificate. We do both before we shortlist anyone to a district, BOCES, or charter school.</p>
<h2 id="how-boces-fits-into-new-york-staffing">How BOCES fits into New York staffing</h2>
<p>NY shares regional services through Boards of Cooperative Educational Services (BOCES). NYSED says: &quot;There are currently 37 BOCES incorporating all but nine of the 697 school districts in New York State.&quot; They were formed so that &quot;small rural school districts to combine their resources to provide services that otherwise would have been uneconomical, inefficient, or unavailable&quot; <span class="cite">(source: <a href="http://www.p12.nysed.gov/mgtserv/boces/">NYSED, BOCES: P12</a>)</span>.</p>
<p>The NYSED primer on BOCES names special ed related services as a core shared service. It lists &quot;physical and occupational therapy for students with disabilities&quot; among the programs BOCES often deliver for member districts <span class="cite">(source: <a href="http://www.p12.nysed.gov/mgtserv/boces/primer.html">NYSED, BOCES: Primer</a>)</span>. Some small NY districts can't justify a full-time OT, PT, SLP, or school psychologist on their own staff. For them, the BOCES often hires or delivers that coverage, which moves from building to building. That is just the kind of need our outbound recruiting is built to fill.</p>
<h2 id="charter-networks-staffing-in-new-york">Charter networks staffing in New York</h2>
<p>Most NY charters are in New York City. The sector is now one of the largest in the country. SUNY's Charter Schools Institute alone authorizes at least 239 schools. They enrolled more than 117,000 students in 2024-25 <span class="cite">(source: <a href="https://www.newyorkcharters.org/data-reporting/fast-facts/">SUNY Charter Schools Institute, Fast Facts</a>)</span>. Active operators with many sites include:</p>
<ul>
<li><strong>Success Academy Charter Schools</strong> is the largest network in the state. It runs 59 K-12 schools across the Bronx, Brooklyn, Harlem, Manhattan, and Queens. Its special ed program, &quot;Sprint,&quot; covers Integrated Co-Teaching, speech therapy, OT, and Behavior Intervention Plans <span class="cite">(source: <a href="https://www.successacademies.org">successacademies.org</a>)</span>.</li>
<li><strong>KIPP NYC</strong> runs 18 schools: 9 in the Bronx, 2 in Brooklyn, and 7 in Manhattan. They serve 9,400 students <span class="cite">(source: <a href="https://www.kippnyc.org">kippnyc.org</a>)</span>.</li>
<li><strong>Uncommon Schools</strong> runs 26 NYC schools, mostly in Brooklyn areas such as Bed-Stuy, Brownsville, and Crown Heights <span class="cite">(source: <a href="https://www.uncommonschools.org">uncommonschools.org</a>)</span>.</li>
<li><strong>Achievement First</strong> runs 23 schools across Brooklyn and Queens <span class="cite">(source: <a href="https://www.achievementfirst.org/new-york/">achievementfirst.org</a>)</span>.</li>
<li><strong>Zeta Charter Schools</strong> runs schools in the South Bronx, in Inwood and Washington Heights in Manhattan, and in Queens areas such as Elmhurst and Flushing <span class="cite">(source: <a href="https://www.zetaschools.org">zetaschools.org</a>)</span>.</li>
<li><strong>Democracy Prep Public Schools</strong> runs 10 schools that serve 3,500 students <span class="cite">(source: <a href="https://www.democracyprep.org">democracyprep.org</a>)</span>.</li>
</ul>
<h2 id="what-focusededu-does-in-new-york">What FocusedEDU does in New York</h2>
<p>FocusedEDU works with NY districts, BOCES, and charter networks. Charter networks come first. We staff special ed and general ed teachers, paras, and school nurses (RN/LPN). We staff SLPs, OTs, PTs, school psychologists, and BCBAs and RBTs for school programs. And we staff subs. We reach out to good people who are not job hunting. We focus on special ed roles. Those make up 40% of all shortage-area certificates earned by new NY teachers <span class="cite">(source: REL 2022-109)</span>. And we finish fingerprint clearance in TEACH and the certificate check before we shortlist anyone. We work as a long-term staffing partner, not a vendor for one opening.</p>
`,
    faqs: [
      {
        q: "What clearance does New York require before someone can work in a school?",
        a: "A criminal history background check backed by fingerprints, under the SAVE Law. It runs through the NYSED TEACH system. Every \"covered school\" needs it: school districts, BOCES, charter schools, and nonpublic schools that take part (source: NYSED, About OSPRA). We clear every NY candidate through TEACH before we present them to a school.",
      },
      {
        q: "Do New York's BOCES use outside staffing partners for special education?",
        a: "BOCES exist to deliver shared services that single districts can't staff well alone. These include related services like OT and PT (source: NYSED, BOCES Primer). That need moves from building to building. Our related-service staffing is built to support it.",
      },
      {
        q: "How large is New York's special-education teacher shortage, really?",
        a: "Federal research used NYSED's own data. Of all new NY teachers who earned a shortage-area certificate, 40% did so in special ed. That was \"substantially higher than all other shortage certification areas\" (source: REL 2022-109). Special ed is still on the state's official shortage list for 2025-26 (source: NYSED, Procurement #254).",
      },
      {
        q: "Does FocusedEDU work with New York City's charter networks?",
        a: "Yes. Charter networks are our top partner group. New York City is home to some of the largest charter operators in the country. Our credentialing platform is built to clear NY candidates through TEACH fast, across every campus a network runs.",
      },
      {
        q: "What should a New York district or charter network look for in a staffing partner?",
        a: "The NY shortage is centered on special ed. So look for a partner that focuses on those roles, not general sub coverage. Look for one that reaches out to candidates directly instead of waiting for applicants. And look for one that has each candidate's TEACH clearance and certificate checked before your team sees a resume.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing in New York",
        slug: "special-education-staffing-new-york",
      },
      {
        label: "Paraprofessional Staffing in New York",
        slug: "paraprofessional-staffing-new-york",
      },
      {
        label: "Substitute Teacher Staffing in New York",
        slug: "substitute-teacher-staffing-new-york",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
    ],
  },
  {
    slug: "philadelphia-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · Philadelphia",
    h1: "Philadelphia Education Staffing",
    metaTitle: "Philadelphia Education Staffing Agency",
    metaDescription: "Philadelphia-area schools staffed from our Main Line headquarters — Act 34/151/114-cleared teachers, paras, and clinicians, 12 years in K-12.",
    hero: "An education staffing partner 30 minutes from your building: headquartered on the Main Line in Wayne, PA, staffing Philadelphia-area schools with Act 34, 151, and 114-cleared teachers, paras, and clinicians for 12 years.",
    photo: "/photography/hero-classroom.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "City",
        name: "Philadelphia, PA",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "1:1 aides",
      "Day-to-day and long-term substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
    ],
    stats: [
      {
        value: "30 min",
        label: "From our Wayne, PA headquarters to Philadelphia schools",
      },
      {
        value: "3",
        label: "PA-required clearances (Acts 34, 151, 114) tracked per candidate",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "12 yrs",
        label: "Staffing schools from the Main Line",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your openings, buildings, and PA certification requirements. We are 30 minutes away, so the follow-up can be a site visit, not a video call.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We recruit Philadelphia-area candidates against your roles, interview each one, and complete Act 34, 151, and 114 clearances, certification verification, TB tests, and references.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your principals and directors interview fully cleared candidates and make the final call on every hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We stay involved through onboarding and the life of the placement, and any temp can convert to your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Act 34 Pennsylvania criminal history clearance",
      "Act 151 Pennsylvania child abuse clearance",
      "Act 114 FBI fingerprint-based background check",
      "PA certification verified for teaching and licensed roles",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    quote: {
      text: "Focused Staffing Group has consistently provided us with high quality special education teachers, paraprofessionals, personal care assistants, and related service providers who have demonstrated professionalism, expertise, and a genuine commitment to the education and well-being of our students.",
      name: "David Weathington, MSW, LSW, Ed.D",
      role: "CEO, Buttonwood Farms / Delta School (Philadelphia)",
    },
    sections: [
      {
        heading: "What staffing a Philadelphia school actually involves",
        body: "Philadelphia is one of the most charter-dense cities in the country: a large district, dozens of charter operators, cyber charters, and private special education schools, all hiring from the same pool of certified educators at the same time of year. The pool looks deep — the region produces a steady stream of education graduates from its universities — but every one of those graduates fields multiple offers without extending their commute, so for any single school the market behaves like a shortage. A candidate who interviews with you on Tuesday has two other offers by Friday, and the school that moves slowest loses.\n\nBefore anyone starts, Pennsylvania's clearance regime applies in full: the Act 34 state criminal history check, the Act 151 child abuse clearance, and the Act 114 FBI fingerprint check — required for teachers, paras, substitutes, and support staff alike, and subject to the state's renewal cycle. Teaching roles need PDE certification matched to subject and grade band, and substitutes need a PA certificate or a district-sponsored emergency permit. Three clearances per person, assembled while the candidate is being courted by two other schools, is precisely where Philadelphia hires die.\n\nThe hardest seats to fill are the ones the city has the most of. Special education roles — certified SPED teachers, 1:1 paraprofessionals, personal care assistants — dominate vacancy lists across the district, the charters, and the private special education schools, and related-services clinicians are stretched across buildings everywhere. Those categories are the real test of a Philadelphia staffing partner.",
      },
      {
        heading: "Substitute teacher staffing in Philadelphia",
        body: "Philadelphia district, charter, and independent schools use us for day-to-day and long-term substitutes, special education subs, and substitute paraprofessionals, every one carrying current Act 34, 151, and 114 clearances. Our substitutes are paid weekly, every Friday, and pick up shifts in a mobile app, the model behind a 95% day-to-day fill rate at Odyssey Public Charter School. For Pennsylvania's substitute permit rules and how we staff a Philadelphia substitute program, see [substitute teacher staffing in Philadelphia](/substitute-teacher-staffing-philadelphia).",
      },
      {
        heading: "What we screen for in Philadelphia candidates",
        body: "Every Philadelphia-area candidate passes a role-matched screen after the clearance file is complete. Special education teachers are probed on IEP writing and meeting experience, behavior-plan implementation, and the data-collection habits that survive an audit; paraprofessionals and personal care assistants on de-escalation, honest comfort with personal-care duties, and reliability history we verify with prior schools; substitutes on classroom management under ambiguity; clinicians on PA licensure and caseload management across buildings. PDE certification is verified with the state for the specific role.\n\nThe screen was designed by our founder, Robert Flom, a former K-12 teacher — so candidates are evaluated on how they operate inside a school building, not on how they interview.",
      },
      {
        heading: "Thirty minutes away, with clients across the metro",
        body: "FSG is headquartered at 175 Strafford Avenue in Wayne, Pennsylvania — on the Main Line, about 30 minutes from Philadelphia schools. That proximity is operational, not decorative: a placement issue gets an in-person visit, a discovery call can end with us walking your building, and the candidates we recruit actually live in the neighborhoods your students do.\n\nThe metro track record is specific and checkable. Chester Community Charter — one of the largest charter schools in Pennsylvania, in Delaware County — is a client. So is First Philadelphia Preparatory Charter School. And The Delta School in Philadelphia is where David Weathington, its CEO, attested to the quality of the special education teachers, paraprofessionals, personal care assistants, and related service providers we placed; his words are on this page. We have staffed schools from Wayne for 12 years, under a vetting standard set by a founder who taught in K-12 classrooms himself.",
      },
      {
        heading: "Acts 34, 151, and 114, handled before you meet anyone",
        body: "Pennsylvania requires three clearances for anyone working in a school: the Act 34 Pennsylvania State Police criminal history check, the Act 151 child abuse clearance, and the Act 114 FBI fingerprint-based background check. Our automated credentialing system completes all three for every candidate up front, verifies PDE certification for the specific role, tracks TB tests and vaccination documentation, and flags any clearance approaching its renewal date — so files stay audit-ready for the life of the placement.\n\nIn a market where candidates hold multiple offers, that system is the difference between winning and losing the hire: typical time-to-hire runs roughly half the norm because the paperwork is finished before your interview, and in past engagements we have placed certified special education teachers within two weeks.",
      },
      {
        heading: "A real shortlist in a city full of competitors",
        body: "In a charter-dense city, every school is recruiting from the same small pool of certified SPED teachers. We recruit against your specific openings, screen and clear every candidate, and set up interviews; you meet the candidates and make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.\n\nEvery placement is temp-to-perm — evaluate a teacher or para in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked. Daily coverage runs on our substitute model: weekly Friday pay by direct deposit or Cash App and a mobile app for picking up and swapping shifts, the same model that holds a 95% daily fill rate at Odyssey Public Charter School, 30 minutes down I-95 (case study at /case-studies). We also run school-supply and backpack drives for partner schools each year. Schools outside the Philadelphia area can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.",
      },
    ],
    faqs: [
      {
        q: "Where around Philadelphia does FSG staff schools?",
        a: "Across the metro: Philadelphia itself, Delaware County, the Main Line, Montgomery County, Chester County, and Bucks County. Our headquarters in Wayne is about 30 minutes from Philadelphia schools, and metro clients include Chester Community Charter, First Philadelphia Preparatory Charter School, and The Delta School in Philadelphia.",
      },
      {
        q: "Do you work with Philadelphia charter schools?",
        a: "Yes. Chester Community Charter, one of the largest charters in Pennsylvania, is a client, and our flagship engagement is at a charter school — Odyssey Public Charter in Wilmington, 30 minutes down I-95, where we filled 120+ roles. We understand hiring without a district HR apparatus behind you.",
      },
      {
        q: "Do candidates arrive with PA clearances complete?",
        a: "Yes. Every candidate we present has the Act 34 criminal history clearance, Act 151 child abuse clearance, and Act 114 FBI fingerprinting complete and tracked in our credentialing system, along with PDE certification verification, TB test, and vaccination documentation.",
      },
      {
        q: "Can you fill special education and paraprofessional roles?",
        a: "That is the deepest part of our practice. The Delta School's CEO has attested to the quality of the special education teachers, paraprofessionals, personal care assistants, and related service providers we placed, and in past engagements we have placed certified special education teachers within two weeks.",
      },
      {
        q: "What does temp-to-perm cost?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Evaluate a teacher, para, or clinician in your building first, then decide whether to hire them onto your own staff. Engagement pricing is covered openly on the free 30-minute discovery call.",
      },
      {
        q: "What clearances do Philadelphia school staff need?",
        a: "The same three Pennsylvania requires statewide: the Act 34 state criminal history check, the Act 151 child abuse clearance, and the Act 114 FBI fingerprint check, renewed on the state's cycle. Teaching roles additionally need PDE certification for the subject and grade band. Our credentialing system completes and tracks all of it before you meet a candidate.",
      },
    ],
    related: [
      {
        label: "Special Education Staffing in Pennsylvania",
        slug: "special-education-staffing-pennsylvania",
      },
      {
        label: "Substitute Teacher Staffing in Philadelphia",
        slug: "substitute-teacher-staffing-philadelphia",
      },
      {
        label: "Pennsylvania K-12 Education Staffing",
        slug: "pennsylvania-education-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
    ],
  },
  {
    slug: "education-staffing-agency-cost",
    eyebrow: "Education staffing",
    h1: "How Much Does a Teacher Staffing Agency Cost?",
    metaTitle: "How Much Does a Teacher Staffing Agency Cost?",
    metaDescription: "What a teacher staffing agency's bill rate covers, where extra fees hide, what to ask first. Hiring onto your staff: free after 800 hours worked.",
    hero: "An honest answer instead of a rate card: how education staffing pricing actually works, which contract terms quietly move the total, and the parts of our own model we can state flatly — converting a worker to your own staff is free after 800 hours worked, and candidates are never charged.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-22",
    stats: [
      {
        value: "800 hrs",
        label: "Converting any FSG temp to your own staff is free after 800 hours worked",
      },
      {
        value: "Free",
        label: "30-minute discovery call, where we quote real rates for your roles",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools from Wayne, PA",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your roles, buildings, and requirements, and quote real rates for your specific situation — role by role, in plain terms. No obligation, and no rate games later.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "The screening, clearances, certification verification, and references your bill rate pays for all happen before you meet a candidate — you are never billed for our recruiting process itself.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "You pay for people who work in your buildings, not for résumés. Your team interviews fully credentialed candidates and makes every final call.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "Onboarding, coverage questions, replacements — included in the engagement. And when you want to hire a placement onto your own staff, that conversion is free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check — a real cost inside any honest bill rate",
      "State-required clearances — in PA, Act 34 criminal history, Act 151 child abuse, Act 114 FBI fingerprinting",
      "Equivalent clearances for DE, NJ, and MD placements",
      "State certification verified for every certificated role",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
    ],
    quote: {
      text: "We are thrilled that we can transition our contract employee to permanent status without a buyout fee. The experience has been outstanding.",
      name: "Kelly Hamm",
      role: "HR Director, Lotus School for Excellence (Aurora, CO)",
    },
    sections: [
      {
        heading: "What do teacher recruitment agencies charge?",
        body: "Teacher recruitment agencies charge in one of three ways: an hourly bill rate for temporary and long-term placements, which is the educator's pay rate plus the agency's markup; a one-time placement fee for direct hires, often a flat fee or a share of first-year salary; or a conversion charge when a school hires a temp permanently. At FocusedEDU every placement is temp-to-perm, and converting a worker to your own staff is free after 800 hours worked.\n\nThe markup is the gap between what the school pays per hour and what the educator receives. It covers recruiting, screening, clearances, certification checks, insurance and the agency's margin, and it rises with scarcity: a certified special education teacher or a licensed SLP costs more than a day-to-day substitute. Before you compare quotes, ask each agency for four things in writing: the bill rate per role, what the markup covers, any minimum hours or assignment length, and the fee to hire the person permanently. FocusedEDU quotes your actual roles on a free 30-minute discovery call.",
      },
      {
        heading: "How education staffing pricing actually works",
        body: "Most education staffing runs on an hourly bill rate: the school pays the agency an hourly figure for each hour a placed educator works. That rate is not the educator's wage — it is that pay plus everything the agency does to put them in your building. Inside a typical bill rate sit the educator's pay; the agency's insurance; the cost of recruiting, screening, clearances, and credentialing; and the agency's operating margin. Agencies that employ the people they place also carry payroll taxes in the rate, so ask each one which model it uses. When a school compares a bill rate to a teacher's hourly salary and concludes the agency is expensive, it is usually comparing the full cost of filling a role to a number that excludes most of it.\n\nLong-term and permanent-track placements are sometimes priced differently — a flat placement fee, or a rate structured against the role's salary rather than hours worked — and direct-hire searches in education typically work that way. Both models are legitimate; what matters is that the structure is stated plainly, in writing, before the engagement starts.\n\nWe are not going to publish a rate card on this page, and you should be suspicious of any agency that does: real rates depend on the role, the certification it requires, the region's market, and the length of the assignment. What we will do is quote your actual roles, at real numbers, on a free 30-minute discovery call.",
      },
      {
        heading: "What moves the rate up or down",
        body: "Bill rates track scarcity. A certified special education teacher costs more than a general day-to-day substitute for the same reason they are harder to hire directly: fewer people hold the credential, and every school in the region wants them. Licensed clinicians — SLPs, OTs, school psychologists — sit at the top of the range in most markets because the license is the bottleneck. Region matters too: the same role prices differently in a metro market than a rural one, because the educator's wage expectations and the depth of the pool differ. Assignment length cuts the other way — a semester-long commitment is generally more efficient than day-to-day coverage, because the recruiting cost amortizes over more hours.\n\nClearance and compliance costs are the part schools most often forget. Every person an agency places has been background-checked, cleared, TB-tested, certification-verified, and reference-checked before day one — in Pennsylvania that means the Act 34, 151, and 114 clearances per person — and those costs exist whether the candidate ultimately works one day or one year. An agency quoting a rate that could not possibly cover real screening is telling you what it skips.",
      },
      {
        heading: "The costs that hide in the contract",
        body: "The hourly rate is the visible number; the contract terms are where totals quietly move. The largest hidden cost in education staffing is the conversion term — the buyout an agency charges when a school wants to hire a placed educator permanently. Buyouts commonly run to thousands of dollars per hire, and they invert the school's incentives: the better the placement, the more it costs to keep them. Other terms worth reading twice: replacement provisions when a placement fails early, minimum-hour commitments, and who pays when a clearance or credential needs renewing mid-year.",
      },
      {
        heading: "What FSG attests about its own pricing",
        body: "Here is what we can state flatly, because each is how our engagements are structured. The discovery call is free — 30 minutes, no obligation, and you leave with real rates for your actual roles. Candidates are never charged: educators pay nothing to be recruited, screened, or placed by FSG, ever. Temp-to-perm has one written term: evaluate a teacher, para, or clinician in your building, and converting a worker to your own staff is free after 800 hours worked.\n\nSchools pay for hours worked and placements made — not for searches, shortlists, or the screening behind them. If we present ten candidates and you hire one, you pay for the one who works in your building.",
      },
      {
        heading: "How to compare agency quotes honestly",
        body: "When you have quotes in hand, compare totals, not hourly rates. Ask each vendor: what is inside the bill rate — who is the employer of record, and who carries payroll taxes, workers' comp, and liability insurance? What does it cost to hire a placement permanently, in writing? What are the replacement terms when a placement fails in week three? How is fill rate defined and reported? A vendor with a low hourly rate and a five-figure buyout is frequently the expensive option over a school year; a vendor who cannot answer the employer-of-record question is offloading risk onto you.\n\nWe built this page because the question in its title deserves a straight answer, and most of the industry answers it with a contact form. FSG has staffed K-12 schools for 12 years from Wayne, Pennsylvania, under a founder who taught in the classroom; the record — 120+ roles filled at one school, a 95% substitute fill rate, certified special education teachers placed within two weeks — is on this site and checkable. The rates are one call away.",
      },
      {
        heading: "What to look for on the invoice itself",
        body: "The contract sets the terms; the invoice shows whether you were billed for what happened. Ask that every line name the person, role, building, dates and hours, carry your purchase order and account codes, and come with the record of who approved each day.\n\nOur checklist is [what a staffing agency invoice to a school should show](/resources/what-a-staffing-agency-invoice-should-show). FocusedEDU's invoices come from [FSG Go](/platform/fsg-go).",
      },
    ],
    faqs: [
      {
        q: "How much does it cost to hire a teacher?",
        a: "It depends on the route. Hiring directly costs the salary and benefits on your district's schedule plus the time it takes to recruit, clear and onboard someone. An agency bills an hourly rate that bundles the worker's pay with recruiting, clearances and payroll, and its contract sets what it costs to hire that person onto your staff; at FocusedEDU that is free after 800 hours worked. Leaving the job open has a cost too: our [vacancy cost calculator](/tools/vacancy-cost-per-week) shows what an open position costs each week.",
      },
      {
        q: "How do you model K-12 staffing costs?",
        a: "Put three columns side by side for each hard-to-fill role: a direct hire (salary schedule, benefits, recruiting time), an agency placement (bill rate times hours, plus the written conversion terms), and the vacancy itself (coverage by other staff, missed services and the weeks it stays open). Compare them over the same school year. The [vacancy cost calculator](/tools/vacancy-cost-per-week) fills in the vacancy column.",
      },
      {
        q: "What do teacher recruitment agencies charge?",
        a: "Teacher recruitment agencies charge in one of three ways: an hourly bill rate for temporary and long-term placements, which is the educator's pay rate plus the agency's markup; a one-time placement fee for direct hires, often a flat fee or a share of first-year salary; or a conversion charge when a school hires a temp permanently. At FocusedEDU every placement is temp-to-perm, and converting a worker to your own staff is free after 800 hours worked.",
      },
      {
        q: "What does temp-to-perm conversion cost with FSG?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Every FSG placement is temp-to-perm: evaluate the educator in your building first, then decide whether to hire them onto your own staff.",
      },
      {
        q: "Do you charge schools a search fee?",
        a: "No. You pay only for hours worked and placements made — never for the search, the shortlist, or the screening behind it. Exact rates depend on the role and region, and we quote them plainly on the free 30-minute discovery call.",
      },
      {
        q: "Are candidates ever charged?",
        a: "Never. Educators pay nothing to be recruited, screened, credentialed, or placed by FSG. Any staffing firm charging candidates a fee for placement is one you and your educators should walk away from.",
      },
      {
        q: "What does an education staffing bill rate actually include?",
        a: "Typically the educator's pay, the agency's insurance, the cost of recruiting, screening and clearances, and the agency's margin. Agencies that employ the people they place also carry payroll taxes in the rate. Comparing a bill rate to a salary figure alone understates what direct employment actually costs a district.",
      },
      {
        q: "Why won't you publish your rates on this page?",
        a: "Because a published number would either mislead you or pad our margin. Real rates depend on the role, the certification it requires, the region, and the assignment length — a certified SPED teacher and a day-to-day sub are different markets. We quote your actual roles at real numbers on the discovery call, free, in 30 minutes.",
      },
      {
        q: "Is a staffing agency more expensive than hiring directly?",
        a: "Per hour, usually — the bill rate covers employment costs a salary figure hides, plus the agency's margin. Per vacancy, often not: an unfilled special education seat generates compensatory-services exposure, substitute churn, and administrator hours that rarely get costed. The honest comparison is agency cost versus the full cost of the seat staying empty, and it depends on how hard the role is to fill.",
      },
    ],
    related: [
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
      {
        label: "Education Staffing RFP Experience",
        slug: "education-staffing-rfp-experience",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
    ],
  },
  {
    slug: "washington-dc-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · Washington, DC",
    h1: "Washington, DC Substitute, Special Education & K-12 Staffing",
    metaTitle: "Washington DC Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute, SPED, and K-12 staffing for DC schools: every certified SPED role at IDEA PCS filled, 100% retention, 4 candidates per opening at Cesar Chavez.",
    hero: "Two DC public charter schools have partnered with us since 2022. At IDEA Public Charter School we filled 100% of open certified special education roles with 100% retention, two weeks from request to filled. At Cesar Chavez Public Charter School we present four qualified candidates per opening.",
    photo: "/photography/schools-teaching.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "City",
        name: "Washington, DC",
      },
    ],
    roles: [
      "Special education teachers",
      "Dedicated and one-on-one aides",
      "Paraprofessionals",
      "Subject-certified long-term substitutes",
      "Day-to-day substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "BCBAs",
      "RBTs",
    ],
    stats: [
      {
        value: "100%",
        label: "Certified SPED roles filled at IDEA Public Charter School",
      },
      {
        value: "100%",
        label: "Retention of the educators placed at IDEA",
      },
      {
        value: "4",
        label: "Qualified candidates per opening at Cesar Chavez Public Charter School",
      },
      {
        value: "2 wks",
        label: "From request to filled at IDEA",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your open roles, campuses, and OSSE credentialing requirements. Both of our DC partnerships started here, and you leave with a straight read on whether we can help.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We recruit against your roles, interview every candidate ourselves, and complete the District's required criminal background check, FBI fingerprinting, and child-protection and sex-offender registry screening, plus OSSE credential verification for the specific role.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your leaders interview fully credentialed candidates. At Cesar Chavez that has meant an average of four qualified people per opening — a choice, not a scramble.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We stay involved through onboarding and the life of the placement, and any temp can convert to your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "District-required criminal background check and FBI fingerprinting",
      "Child-protection register and National Sex Offender Registry screening",
      "OSSE credential verification for the specific teaching role",
      "DC Health licensure verified for SLPs, OTs, PTs, and school psychologists",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    sections: [
      {
        heading: "What staffing a DC school actually involves",
        body: "The District credentials educators through OSSE, and school employment is gated before anyone works around students: a criminal background check with FBI fingerprinting, child-protection and sex-offender registry screening, and — for certificated roles — an OSSE credential matched to the position. Licensed clinicians need DC Health licensure in their discipline on top of that. The file runs several documents deep per person, and assembling it after a vacancy opens is how a school loses a quarter.\n\nDC's labor market has a shape you do not find in a state. It is a single jurisdiction wedged between Maryland and Virginia, which means the educator living twenty minutes from your building may hold credentials in a different jurisdiction entirely, and reciprocity is the first question rather than the last. The candidate pool is genuinely regional; the credentialing is not.\n\nThe sector is also unusually charter-heavy. Roughly half of DC's public school students attend public charters, spread across dozens of independent LEAs that each recruit on their own — most without a central district HR apparatus behind them. That structure multiplies the number of employers fishing the same water and puts small schools in direct competition with DCPS for the same special education teachers, aides, and long-term subs.",
      },
      {
        heading: "Substitute teacher staffing in Washington, DC",
        body: "DC charter LEAs and DCPS schools use us for substitute teachers, subject-certified long-term substitutes, special education subs, and one-on-one aides. At Cesar Chavez Public Charter School we present an average of four qualified candidates per opening, including subject-certified long-term subs; at IDEA Public Charter School we fill substitute and certified special education roles alongside each other.\n\nFor DC's substitute requirements and the background-check rules every school adult must clear, see [substitute teacher staffing in Washington, DC](/substitute-teacher-staffing-washington-dc).",
      },
      {
        heading: "Special education and paraprofessional staffing in Washington, DC",
        body: "DC special education runs on hard clocks — a 60-day evaluation timeline and transition planning from age 14 — and every charter LEA owns its own compliance. For who may teach special education in DCPS versus charter LEAs, see [special education staffing in Washington, DC](/special-education-staffing-washington-dc). For dedicated and one-on-one aides and the employment-history review DC requires of contracted providers, see [paraprofessional staffing in Washington, DC](/paraprofessional-staffing-washington-dc).",
      },
      {
        heading: "The record is in DC: IDEA and Cesar Chavez",
        body: "Two of our four published case studies are DC public charter schools, both partners since 2022.\n\nIDEA Public Charter School was not only short on special education teachers, substitutes, and one-on-one aides — it was fighting an uphill reputation in the local talent market, and the agencies already under contract could not move the needle. Rather than recruit around the problem, we built a campaign around the real experiences of the contractors we had placed there, and let satisfied educators tell the story. The result: 100% of open certified special education teacher roles filled, 100% retention of the educators placed, and roles filled within two weeks of the request. The partnership has held since. The full case study is at /case-studies/idea-public-charter-school.\n\nCesar Chavez Public Charter School runs a rigorous college-prep program with a public-policy curriculum for 414 students in grades 6–12 — an environment that demands well-matched educators, not whoever is available. We recruited against the school's openings and sourced deep enough to present, on average, four qualified candidates per opening across dedicated aides, special education teachers, and subject-certified long-term substitutes. The full case study is at /case-studies/cesar-chavez-public-charter-school.",
      },
      {
        heading: "What we screen for in DC candidates",
        body: "Clearances get a candidate to the starting line; the screen decides who reaches your shortlist. It is matched to the role: special education teachers on IEP writing, meeting experience, and behavior-plan implementation; dedicated and one-on-one aides on de-escalation, personal-care comfort, and IEP data collection; subject-certified long-term substitutes on holding a course through a full marking period rather than covering a day; clinicians on DC licensure and multi-campus caseload management.\n\nThe methodology was built by our founder, Robert Flom, a former K-12 teacher — which is why the interview sounds like a case review of the job rather than a personality screen. Credentials are verified for the specific role, not read off a résumé.",
      },
      {
        heading: "A shortlist you choose from, and temp-to-perm",
        body: "In a charter sector this dense, every LEA is recruiting from the same small pool of certified teachers and clinicians. We recruit the teachers, aides, and clinicians for your specific openings, clear every one before you meet them, and set up interviews; you make the call.\n\nThat is the mechanism behind the Chavez number. Four qualified candidates per opening is not a sourcing trick; it is what happens when recruiting starts from the school's actual openings instead of whoever happens to be available. And every placement is temp-to-perm — evaluate a professional in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked.",
      },
      {
        heading: "Clearances completed before the interview",
        body: "Our automated credentialing system completes the District's background check, fingerprinting, and registry screening up front, verifies the OSSE credential for the specific role, confirms DC Health licensure for clinicians, and tracks every document — TB tests and vaccination records included — flagging anything approaching expiration. Files stay audit-ready for the life of the placement, which matters to charter boards and LEA compliance officers alike.\n\nThat system is the mechanism behind the speed: typical time-to-hire runs roughly half the norm because candidates reach your interview with complete files. At IDEA, that meant two weeks from request to filled. Schools outside DC can start with [special education staffing for school districts](/special-education-staffing) or our national [K-12 education staffing](/k12-education-staffing) page.",
      },
      {
        heading: "DC schools by the numbers, and nearby metros",
        body: "DC Public Schools has 117 schools and 51,904 students (source: [NCES, District of Columbia Public Schools](https://nces.ed.gov/ccd/districtsearch/district_detail.asp?ID2=1100030); schools from the 2025-26 directory, students from 2024-25). The public charter schools described above sit beside it, each its own LEA. So a DC principal competes for the same substitutes and aides with every campus in the city, and with Maryland systems a short drive away.\n\nFor substitutes, DCPS asks for 60 or more college credit hours in lieu of a degree, plus 1-2 years of experience working with students in a classroom (source: [DCPS, Substitute Teachers](https://dcps.dc.gov/page/dcps-substitute-teachers)). For paraprofessionals in Title I programs, the federal standard in [34 CFR 200.58](https://www.ecfr.gov/current/title-34/section-200.58) applies. See [substitute teacher staffing in Washington, DC](/substitute-teacher-staffing-washington-dc) and [paraprofessional staffing in Washington, DC](/paraprofessional-staffing-washington-dc) for the full rules. We also staff nearby [Baltimore schools](/baltimore-education-staffing). To start, [send a staffing request](/request-staff).",
      },
    ],
    richHtml: "<p>Washington, DC runs one of the most decentralized special-education compliance structures in the country — DCPS is one LEA, and every one of the city&#39;s charter networks is its own separate LEA, each carrying full IDEA responsibility on its own. FocusedEDU is a specialized K-12 staffing partner working with DCPS and DC&#39;s charter LEAs to source special-education teachers, general-education teachers, paraprofessionals, school nurses, SLPs, OTs, PTs, school psychologists, BCBAs/RBTs for school-based programs, and substitutes — with charter networks as our highest priority. Here&#39;s what OSSE&#39;s own data says about the shortage, what DC requires before anyone works in a school, how the DCPS/charter LEA structure actually works, and which charter operators are active today.</p>\n<h2 id=\"the-special-education-staffing-landscape-in-dc\">The special-education staffing landscape in DC</h2>\n<p>Special education is DC&#39;s single hardest subject area to staff. OSSE&#39;s own Educator Workforce Report found that in SY2023-24, &quot;LEAs and SPAs reported 8 percent of the city&#39;s 1,140 special education FTEs as vacant, making it the subject area with the highest vacancy rate&quot; — against a 4% overall citywide vacancy rate that same year <span class=\"cite\">(source: OSSE, District of Columbia Educator Workforce Report, Oct. 2024, p.17, <a href=\"https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/2024%20Educator%20Workforce%20Report%20(Oct%2028).pdf\">https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/2024%20Educator%20Workforce%20Report%20(Oct%2028).pdf</a>)</span>. The same report found a direct link between disability caseload and staffing quality: &quot;a 10 percentage point increase in the rate of students with disabilities at a school was associated with a 4.8 percentage point decrease in the rate of in-field teachers&quot; — a statistically significant finding <a class=\"cite\" href=\"https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/2024%20Educator%20Workforce%20Report%20%28Oct%2028%29.pdf#page=15\" rel=\"noopener nofollow\" target=\"_blank\">same report, p. 15</a>. The share of DC teachers actually assigned to special education has also been shrinking: elementary special-education assignment fell from 18% of teachers in SY2021-22 to 12% in SY2023-24, and secondary fell from 21% to 15% over the same window <a class=\"cite\" href=\"https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/2024%20Educator%20Workforce%20Report%20%28Oct%2028%29.pdf#page=12\" rel=\"noopener nofollow\" target=\"_blank\">same report, p. 12</a>. That&#39;s happening in a city that otherwise runs a favorable 11.3-to-1 student-teacher ratio, notably lower than the national average of 15-to-1, across 254 public schools and roughly 98,800 students <a class=\"cite\" href=\"https://osse.dc.gov/sites/default/files/dc/sites/osse/page_content/attachments/2024%20Educator%20Workforce%20Report%20%28Oct%2028%29.pdf#page=7\" rel=\"noopener nofollow\" target=\"_blank\">same report, p. 7</a>.</p>\n<h2 id=\"clearances-dc-requires-before-anyone-works-in-a-school\">Clearances DC requires before anyone works in a school</h2>\n<p>DC&#39;s background-check regime runs through DC Code Title 4, Chapter 15 (the Criminal Background Checks for the Protection of Children Act of 2004) and Title 38, Chapter 9A. Every LEA and contracted service provider must &quot;[conduct] a criminal background check of the applicant in accordance with the requirements of Chapter 15 of Title 4&quot; and check the U.S. DOJ&#39;s National Sex Offender Public Registry <a class=\"cite\" href=\"https://code.dccouncil.gov/us/dc/council/code/sections/38-951.03\" rel=\"noopener nofollow\" target=\"_blank\">DC Code §38-951.03</a>. The mechanism itself is FBI fingerprint-based: applicants, employees, and volunteers &quot;shall submit to a criminal background check by means of fingerprint and National Criminal Information Center checks conducted by the Mayor and the FBI&quot; <a class=\"cite\" href=\"https://code.dccouncil.gov/us/dc/council/code/sections/4-1501.05\" rel=\"noopener nofollow\" target=\"_blank\">DC Code §4-1501.05</a>. The 2022 &quot;Educator Background Check Streamlining Amendment Act&quot; (D.C. Law 24-317) updated the regime to require review of each former employer over the preceding 7 years, or the applicant&#39;s last 3 employers, whichever is longer, plus the sex-offender-registry check <a class=\"cite\" href=\"https://code.dccouncil.gov/us/dc/council/laws/24-317\" rel=\"noopener nofollow\" target=\"_blank\">D.C. Law 24-317</a>. OSSE&#39;s own implementing page confirms: &quot;All applicants applying for an educator credential issued by the District of Columbia&#39;s Office of the State Superintendent of Education (OSSE)&quot; must submit an FBI Identity History Summary Check <span class=\"cite\">(source: OSSE, How to Obtain an FBI IHSC, <a href=\"https://osse.dc.gov/page/how-obtain-fbi-identity-history-summary-check-ihsc\">https://osse.dc.gov/page/how-obtain-fbi-identity-history-summary-check-ihsc</a>)</span>, and DCPS&#39;s own page states plainly that &quot;all current and prospective DCPS employees, program partners, contractors, student teachers, interns, and volunteers must complete a criminal background check before providing services to any DCPS student, school, or office,&quot; with clearances expiring two years from issue <span class=\"cite\">(source: DCPS, Fingerprinting and ID Badge Processes, <a href=\"https://dcps.dc.gov/page/dcps-fingerprinting-background-check-and-id-badge-processes-and-requirements\">https://dcps.dc.gov/page/dcps-fingerprinting-background-check-and-id-badge-processes-and-requirements</a>)</span>.</p>\n<p>FocusedEDU completes FBI fingerprint-based clearance and certification verification for every DC candidate before that candidate is ever shortlisted to a DCPS school or a charter LEA.</p>\n<h2 id=\"how-dcps-and-dc39s-charter-leas-are-structured\">How DCPS and DC&#39;s charter LEAs are structured</h2>\n<p>DC&#39;s structure is unusually decentralized for special-education purposes. OSSE defines it directly: &quot;District of Columbia Public Schools (DCPS) is its own LEA, and each charter network is its own LEA. Each LEA creates its own set of policies and helps ensure the on-the-ground implementation of federal and state policies&quot; <span class=\"cite\">(source: OSSE, Educator Workforce Report, Oct. 2024, Glossary, p.5)</span>. The DC Public Charter School Board (DC PCSB), which describes itself as &quot;an independent DC government agency and the sole authorizer of public charter schools in our nation&#39;s capital&quot; <span class=\"cite\">(source: DC PCSB, About Us, <a href=\"https://dcpcsb.org/about-us\">https://dcpcsb.org/about-us</a>)</span>, reported as of July 2025 that it &quot;provides oversight to 133 public charter schools, which are managed by 66 independently run nonprofit organizations called local education agencies,&quot; serving 47,525 students — 48% of all DC public school students <span class=\"cite\">(source: DC PCSB, Public Charter School Data, <a href=\"https://dcpcsb.org/about-us/public-charter-school-data\">https://dcpcsb.org/about-us/public-charter-school-data</a>)</span>. For a network operating multiple campuses, that means special-education compliance — Child Find, evaluations, IEP development, related-service delivery — sits with the network itself, not with a larger authorizing district, at every one of its schools.</p>\n<h2 id=\"charter-networks-staffing-in-dc\">Charter networks staffing in DC</h2>\n<p>With charter schools serving roughly half the city&#39;s public-school population, DC has one of the country&#39;s densest concentrations of multi-site charter operators:</p>\n<ul>\n<li><strong>KIPP DC</strong> serves 7,300 students across 22 schools and 8 campuses, PreK3-12 <span class=\"cite\">(source: <a href=\"https://www.kippdc.org/about-kipp-dc/\">https://www.kippdc.org/about-kipp-dc/</a>)</span>.</li>\n<li><strong>Friendship Public Charter School</strong> operates 15 campuses across the DC area, PK3-12 <span class=\"cite\">(source: <a href=\"https://www.friendshipschools.org/\">https://www.friendshipschools.org/</a>)</span>.</li>\n<li><strong>DC Prep</strong> operates in Wards 5, 7, and 8, grades PK3-8 <span class=\"cite\">(source: <a href=\"https://www.dcprep.org/\">https://www.dcprep.org/</a>)</span>.</li>\n<li><strong>Two Rivers Public Charter School</strong> runs three campuses in Northeast DC, Pre-K through grade 8 <span class=\"cite\">(source: <a href=\"https://www.tworiverspcs.org/who-we-are/our-schools/\">https://www.tworiverspcs.org/who-we-are/our-schools/</a>)</span>.</li>\n<li><strong>Center City Public Charter Schools</strong> operates six campuses across DC neighborhoods including Petworth, Shaw, and Capitol Hill <span class=\"cite\">(source: <a href=\"https://centercitypcs.org/about/locations/\">https://centercitypcs.org/about/locations/</a>)</span>.</li>\n<li><strong>Achievement Prep</strong> operates a unified campus in Ward 8 serving PK3 through middle grades <span class=\"cite\">(source: <a href=\"https://achievementprep.org/\">https://achievementprep.org/</a>)</span>.</li>\n</ul>\n<p>FocusedEDU has staffed DC public charter schools directly — see our case studies: <a href=\"https://www.focusedu-staffing.com/case-studies/idea-public-charter-school\">IDEA Public Charter School — Case Study</a> and <a href=\"https://www.focusedu-staffing.com/case-studies/cesar-chavez-public-charter-school\">Cesar Chavez Public Charter School — Case Study</a>.</p>\n<h2 id=\"what-focusededu-does-in-dc\">What FocusedEDU does in DC</h2>\n<p>FocusedEDU works with DCPS and DC&#39;s charter LEAs — charter networks are our highest priority — to staff special-education teachers, general-education teachers, paraprofessionals, school nurses (RN/LPN), SLPs, OTs, PTs, school psychologists, BCBAs/RBTs for school-based programs, and substitutes. We source through outbound recruiting of passive candidates, specialize in the special-education and related-service roles carrying DC&#39;s highest vacancy rate, and complete FBI fingerprint clearance and certification verification before a candidate is ever shortlisted. We work as a long-term staffing partner across a network&#39;s campuses, not a single-school, single-placement vendor.</p>\n",
    faqs: [
      {
        q: "What background check does DC require before someone can work in a school?",
        a: "An FBI fingerprint-based criminal background check plus a National Sex Offender Registry review, required of every LEA and contracted service provider under DC Code Title 4, Chapter 15 and Title 38, Chapter 9A (DC Code §§38-951.03: 4-1501.05). FocusedEDU completes this for every DC candidate before presenting them to a school.",
      },
      {
        q: "Why is special education DC's hardest role to staff?",
        a: "OSSE's own workforce data shows special education carrying an 8% vacancy rate on 1,140 FTEs citywide — double the 4% overall vacancy rate — and the share of teachers assigned to special education has been shrinking, not growing, since SY2021-22 (source: OSSE, Educator Workforce Report, Oct. 2024).",
      },
      {
        q: "Since every DC charter network is its own LEA, who's actually responsible for special-education compliance?",
        a: "The charter network itself — OSSE defines DCPS and \"each charter network\" as its own separate LEA, each fully responsible for Child Find, evaluations, IEPs, and related-service delivery at every one of its campuses (source: OSSE, Educator Workforce Report, Glossary).",
      },
      {
        q: "Does FocusedEDU work with DC's charter schools?",
        a: "Yes — charter networks are our highest-priority partner segment. DC PCSB oversees 133 public charter schools serving 48% of the city's public-school students (source: DC PCSB, Public Charter School Data, July 2025), and we've staffed DC charter LEAs directly — see our case studies on IDEA Public Charter School and Cesar Chavez Public Charter School.",
      },
      {
        q: "How fast can a hard-to-fill role actually get placed in DC?",
        a: "Because clearance and certification verification are completed before a candidate is shortlisted, our typical timeline runs 2-4 weeks against an industry norm closer to 6-8 weeks — meaningful given how far special-education vacancy rates in DC outpace every other subject (source: OSSE, Educator Workforce Report, Oct. 2024).",
      },
    ],
    related: [
      {
        label: "Special Education Staffing in Washington, DC",
        slug: "special-education-staffing-washington-dc",
      },
      {
        label: "Paraprofessional Staffing in Washington, DC",
        slug: "paraprofessional-staffing-washington-dc",
      },
      {
        label: "Substitute Teacher Staffing in Washington, DC",
        slug: "substitute-teacher-staffing-washington-dc",
      },
      {
        label: "Maryland Special Education Staffing",
        slug: "maryland-special-education-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
    ],
  },
  {
    slug: "colorado-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · Colorado",
    h1: "Colorado Substitute, Special Education & K-12 Staffing",
    metaTitle: "Colorado Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute, special education, and K-12 staffing for Colorado schools — CDE-licensed teachers, subs, paras, and clinicians, founded by a former teacher.",
    hero: "We staff Colorado schools with CDE-licensed teachers, paraprofessionals, substitutes, and clinicians — and when you want to keep one, converting a worker to your own staff is free after 800 hours worked. Lotus School for Excellence in Aurora is a Colorado client.",
    photo: "/photography/about-classroom.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "State",
        name: "Colorado",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Day-to-day and long-term substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Education support staff",
    ],
    stats: [
      {
        value: "800 hrs",
        label: "Keeping someone on your own staff is free after 800 hours worked",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "12 yrs",
        label: "Staffing K-12 schools, founded by a former classroom teacher",
      },
      {
        value: "4",
        label: "Qualified candidates per opening, on average, at Cesar Chavez Public Charter School",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your open roles, buildings, and Colorado licensure requirements, and you leave with a straight read on whether we can help. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We recruit against your roles, interview every candidate ourselves, and complete Colorado's fingerprint-based background check, CDE licensure verification for the specific role, and clinician licensure checks before you see a name.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your administrators interview fully credentialed candidates and make the final call on every hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We stay involved through onboarding and the life of the placement — and if you want to keep someone, converting them to your own staff is free after 800 hours worked.",
      },
    ],
    verify: [
      "Colorado fingerprint-based criminal background check",
      "CDE licensure verified for the specific teaching or special services role",
      "State licensure verified for SLPs, OTs, PTs, and school psychologists",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    quote: {
      text: "We are thrilled that we can transition our contract employee to permanent status without a buyout fee. The experience has been outstanding.",
      name: "Kelly Hamm",
      role: "HR Director, Lotus School for Excellence (Aurora, CO)",
    },
    sections: [
      {
        heading: "What staffing a Colorado school actually involves",
        body: "Colorado licenses educators through the Department of Education, and school employment is gated before anyone works around students: a fingerprint-based criminal background check, CDE licensure or authorization matched to the specific role, and — for special services providers like school psychologists, SLPs, OTs, and PTs — the discipline-specific credential on top of it. The file runs several documents deep per person, and assembling it after the vacancy opens is how a school loses a quarter.\n\nThe Front Range concentrates most of the state's demand into a corridor where Denver, Aurora, Jefferson County, Cherry Creek, and a dense charter sector all recruit from the same metro pool — while districts on the Western Slope and the Eastern Plains compete for educators who have to be willing to relocate. It is effectively two different hiring problems inside one licensure regime, and a national vendor treating Colorado as a single territory tends to serve neither well.\n\nThe shortage categories are the familiar ones, sharpened by cost of living along the corridor: special education certifications, related-services clinicians, and reliable day-to-day substitutes.",
      },
      {
        heading: "Substitute teacher staffing in Colorado",
        body: "We staff day-to-day and long-term substitutes for Colorado schools alongside licensed teachers, paraprofessionals, and clinicians. Our substitutes are paid weekly, every Friday, and pick up shifts in a mobile app — the model behind a 95% day-to-day substitute fill rate at Odyssey Public Charter School — and a long-term sub who proves out can join your own staff, free after 800 hours worked. See how the model works on our [substitute teacher staffing](/substitute-teacher-staffing) page.",
      },
      {
        heading: "Keeping the person you want",
        body: "Before you sign any staffing contract, read what it takes to keep someone. You bring in a contract educator, they work out, and the contract decides what converting them to your staff involves.\n\nOur term is plain: every placement is temp-to-perm, and converting a worker to your own staff is free after 800 hours worked. Evaluate a professional in your building through a real marking period, then decide. Kelly Hamm, HR Director at Lotus School for Excellence in Aurora, wrote us a reference letter in October 2024. That letter, and seven others from named school leaders, are published in full at /references.",
      },
      {
        heading: "What we screen for in Colorado candidates",
        body: "Clearances get a candidate to the starting line; the screen decides who reaches your shortlist. It is matched to the role: special education teachers on IEP writing, meeting experience, and behavior-plan implementation; paraprofessionals on de-escalation, personal-care comfort, and IEP data collection; substitutes on classroom management under ambiguity and a morning-of reliability record we verify with prior schools; clinicians on Colorado licensure and multi-building caseload management.\n\nThe methodology was built by our founder, Robert Flom, a former K-12 teacher — which is why the interview sounds like a case review of the job rather than a personality screen. Licensure is verified with the state for the specific role, not read off a résumé.",
      },
      {
        heading: "A shortlist you choose from",
        body: "Along the Front Range, every district and charter is recruiting from the same metro pool. We recruit the teachers, paras, and clinicians for your specific openings, clear every one before you meet them, and set up interviews; you make the call. At Cesar Chavez Public Charter School we present four qualified candidates per opening on average.\n\nWe also run school-supply and backpack drives for partner schools, because we staff the communities we work in, not just the payrolls.",
      },
      {
        heading: "Clearances completed before the interview",
        body: "Our automated credentialing system completes Colorado's fingerprint-based background check up front, verifies CDE licensure for the specific role, confirms discipline licensure for clinicians, and tracks every document — TB tests and vaccination records included — flagging anything approaching expiration. Files stay audit-ready for the life of the placement, which matters to charter boards and district compliance offices alike.\n\nThat system is the mechanism behind the speed: typical time-to-hire runs roughly half the norm because candidates reach your interview with complete files, and in past engagements we have placed certified special education teachers within two weeks. For the national picture, see [special education staffing for school districts](/special-education-staffing) and our [K-12 education staffing](/k12-education-staffing) page.",
      },
    ],
    faqs: [
      {
        q: "Does FSG staff Colorado schools?",
        a: "Yes. Lotus School for Excellence in Aurora is a Colorado client, and its HR Director wrote us a reference letter in October 2024 describing the experience as outstanding. That letter is published in full at /references.",
      },
      {
        q: "What does it cost to hire one of your contract educators permanently in Colorado?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Every placement is temp-to-perm, so you can evaluate a professional in your building before you decide to hire them.",
      },
      {
        q: "Do candidates arrive with Colorado clearances complete?",
        a: "Yes. Our credentialing system completes and tracks Colorado's fingerprint-based criminal background check, CDE licensure verification for the specific role, discipline licensure for clinicians, and TB and vaccination documentation before any candidate reaches your shortlist.",
      },
      {
        q: "Do you staff outside the Denver metro?",
        a: "Yes. Front Range hiring and Western Slope or Eastern Plains hiring are genuinely different problems — one is a crowded metro pool, the other requires candidates willing to relocate — and we scope them differently rather than treating the state as a single territory. We will tell you honestly on the discovery call what a given role looks like in your part of the state.",
      },
      {
        q: "How fast can you fill Colorado openings?",
        a: "Automated credentialing cuts typical time-to-hire roughly in half because the paperwork is complete before interviews begin, and certified special education teachers have been placed within two weeks in past engagements. We quote realistic per-role timelines on the free 30-minute discovery call.",
      },
    ],
    related: [
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Education Staffing Agency Cost",
        slug: "education-staffing-agency-cost",
      },
      {
        label: "K-12 Education Staffing",
        slug: "k12-education-staffing",
      },
    ],
  },
  {
    slug: "north-carolina-education-staffing",
    parent: { label: "K-12 Education Staffing Agency", slug: "k12-education-staffing" },
    eyebrow: "Education staffing · North Carolina",
    h1: "North Carolina Substitute, Special Education & K-12 Staffing",
    metaTitle: "North Carolina Substitute, Special Ed & K-12 Staffing Agency",
    metaDescription: "Substitute, SPED, and K-12 staffing for North Carolina schools — NCDPI-licensed teachers, subs, and paras. Charlotte-Mecklenburg Schools is a client.",
    hero: "We staff North Carolina schools with NCDPI-licensed teachers, paraprofessionals, substitutes, and clinicians — screened by a firm founded by a former K-12 teacher. Charlotte-Mecklenburg Schools, one of the largest districts in the state, is a client.",
    photo: "/photography/hero-classroom.jpg",
    updated: "2026-12-10",
    areaServed: [
      {
        type: "State",
        name: "North Carolina",
      },
    ],
    roles: [
      "Special education teachers",
      "Paraprofessionals",
      "Day-to-day and long-term substitutes",
      "School psychologists",
      "SLPs",
      "OTs",
      "PTs",
      "BCBAs",
      "RBTs",
      "Education support staff",
    ],
    stats: [
      {
        value: "12 yrs",
        label: "Staffing K-12 schools, founded by a former classroom teacher",
      },
      {
        value: "½",
        label: "Automated credentialing cuts typical time-to-hire roughly in half",
      },
      {
        value: "800 hrs",
        label: "Converting a worker to your own staff is free after 800 hours worked",
      },
      {
        value: "4",
        label: "Qualified candidates per opening, on average, at Cesar Chavez Public Charter School",
      },
    ],
    steps: [
      {
        n: "01",
        title: "Free 30-minute discovery call",
        body: "We map your open roles, schools, and North Carolina licensure requirements, and you leave with a straight read on whether we can help. No obligation.",
      },
      {
        n: "02",
        title: "We source, screen, and credential",
        body: "We recruit against your roles, interview every candidate ourselves, and complete criminal background checks, NCDPI licensure verification for the specific role, and clinician licensure checks before you see a name.",
      },
      {
        n: "03",
        title: "You choose from a vetted shortlist",
        body: "Your administrators interview fully credentialed candidates and make the final call on every hire.",
      },
      {
        n: "04",
        title: "We stay through the placement",
        body: "We stay involved through onboarding and the life of the placement, and any temp can convert to your own staff, free after 800 hours worked.",
      },
    ],
    verify: [
      "Full criminal background check",
      "NCDPI licensure verified for the specific teaching role",
      "State licensure verified for SLPs, OTs, PTs, and school psychologists",
      "TB test and vaccination documentation",
      "Reference checks with prior schools and supervisors",
      "Role-specific skills screening",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    sections: [
      {
        heading: "What staffing a North Carolina school actually involves",
        body: "North Carolina licenses educators through the Department of Public Instruction, and school employment is gated before anyone works around students: a criminal background check, an NCDPI license or permit matched to the specific role, and — for school psychologists, SLPs, OTs, and PTs — the discipline-specific credential on top of it. The file runs several documents deep per person, and assembling it after a vacancy opens is how a school loses a quarter.\n\nThe state's hiring problem is really several problems. Charlotte and the Triangle are large, fast-growing metro markets where districts compete against each other and against a substantial charter sector for the same candidates. Rural districts in the east and the mountain counties face the opposite issue: a shallow local pool and candidates who would need to relocate. A vendor that treats North Carolina as one territory tends to serve the metros adequately and the rural districts not at all.\n\nThe categories that run shortest are the familiar ones: special education licensure, related-services clinicians, and reliable day-to-day substitute coverage.",
      },
      {
        heading: "Substitute teacher staffing in North Carolina",
        body: "We staff day-to-day and long-term substitutes for North Carolina schools alongside licensed teachers, paraprofessionals, and clinicians, screened by a firm founded by a former K-12 teacher. Our substitutes are paid weekly, every Friday, and pick up shifts in a mobile app — the model behind a 95% day-to-day substitute fill rate at Odyssey Public Charter School. See how the model works on our [substitute teacher staffing](/substitute-teacher-staffing) page.",
      },
      {
        heading: "What we screen for in North Carolina candidates",
        body: "Clearances get a candidate to the starting line; the screen decides who reaches your shortlist. It is matched to the role: special education teachers on IEP writing, meeting experience, and behavior-plan implementation; paraprofessionals on de-escalation, personal-care comfort, and IEP data collection; substitutes on classroom management under ambiguity and a morning-of reliability record we verify with prior schools; clinicians on North Carolina licensure and multi-building caseload management.\n\nThe methodology was built by our founder, Robert Flom, a former K-12 teacher — which is why the interview sounds like a case review of the job rather than a personality screen. Licensure is verified with the state for the specific role, not read off a résumé.",
      },
      {
        heading: "A shortlist you choose from",
        body: "In a metro like Charlotte or the Triangle, districts and charters recruit from the same pool. We recruit the teachers, paras, and clinicians for your specific openings, clear every one before you meet them, and set up interviews; you make the call.\n\nCharlotte-Mecklenburg Schools, one of the largest districts in the state, is a Focused Staffing Group client. And every placement is temp-to-perm — evaluate a professional in your building, then hire them onto your own staff; converting a worker to your own staff is free after 800 hours worked.",
      },
      {
        heading: "Clearances completed before the interview",
        body: "Our automated credentialing system completes background checks up front, verifies NCDPI licensure for the specific role, confirms discipline licensure for clinicians, and tracks every document — TB tests and vaccination records included — flagging anything approaching expiration. Files stay audit-ready for the life of the placement, which matters to charter boards and district compliance offices alike.\n\nThat system is the mechanism behind the speed: typical time-to-hire runs roughly half the norm because candidates reach your interview with complete files, and in past engagements we have placed certified special education teachers within two weeks.",
      },
      {
        heading: "What our clients put in writing",
        body: "We would rather show you letters than adjectives. Eight school leaders — superintendents, HR directors, principals, and CEOs — have written references for us, and we publish them in full, with names and schools attached, at /references.\n\nThe outcomes behind them are documented too: 120+ roles across 13+ role types at Odyssey Public Charter School in Delaware with a 95% day-to-day substitute fill rate; 100% of certified special education roles filled with 100% retention at IDEA Public Charter School in Washington, DC; four qualified candidates per opening at Cesar Chavez Public Charter School. Those case studies are at /case-studies. For the national picture, see [special education staffing for school districts](/special-education-staffing) and our [K-12 education staffing](/k12-education-staffing) page.",
      },
    ],
    faqs: [
      {
        q: "Does FSG staff North Carolina schools?",
        a: "Yes. Charlotte-Mecklenburg Schools, one of the largest districts in the state, is a Focused Staffing Group client. We staff special education teachers, paraprofessionals, substitutes, and related-services clinicians across the state.",
      },
      {
        q: "Do candidates arrive with North Carolina clearances complete?",
        a: "Yes. Our credentialing system completes and tracks the criminal background check, NCDPI licensure verification for the specific role, discipline licensure for clinicians, and TB and vaccination documentation before any candidate reaches your shortlist.",
      },
      {
        q: "Do you staff rural North Carolina districts?",
        a: "Yes, and we scope them differently. A shallow local pool with candidates who would need to relocate is a different problem from a crowded metro market, and pretending otherwise is how vendors overpromise. We will tell you honestly on the discovery call what a given role looks like in your county.",
      },
      {
        q: "What does it cost to hire one of your contract educators permanently?",
        a: "Converting a worker to your own staff is free after 800 hours worked. Every placement is temp-to-perm, so you can evaluate a professional in your building through a real marking period before committing.",
      },
      {
        q: "How fast can you fill North Carolina openings?",
        a: "Automated credentialing cuts typical time-to-hire roughly in half because the paperwork is complete before interviews begin, and certified special education teachers have been placed within two weeks in past engagements. We quote realistic per-role timelines on the free 30-minute discovery call.",
      },
    ],
    related: [
      {
        label: "Substitute Teacher Staffing",
        slug: "substitute-teacher-staffing",
      },
      {
        label: "Special Education Staffing",
        slug: "special-education-staffing",
      },
      {
        label: "Paraprofessional Staffing",
        slug: "paraprofessional-staffing",
      },
      {
        label: "School District Staffing Vendor",
        slug: "school-district-staffing-vendor",
      },
    ],
  },
];

/**
 * State pages and national hubs gain a block of links to the metro pages (2026-12-07). A page that
 * gains the block changed that day, so its sitemap date moves with it.
 */
function withMetroLinks(p: ServicePage): ServicePage {
  const metroLinks = metroLinksFor(p.slug);
  if (!metroLinks) return p;
  return { ...p, metroLinks, updated: p.updated > METROS_UPDATED ? p.updated : METROS_UPDATED };
}

export const servicePages: ServicePage[] = [
  ...corePages,
  ...substituteStatePages,
  ...substituteStatePagesNationalA,
  ...substituteStatePagesNationalB,
  ...substituteStatePagesNationalC,
  ...substituteStatePagesNationalD,
  ...substituteStatePagesNationalE,
  ...substituteStatePagesNationalF,
  ...substituteStatePagesNationalG,
  ...substituteStatePagesNationalH,
  ...substituteStatePagesNationalI,
  ...spedParaStatePages,
  ...metroPages,
].map(withMetroLinks);

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}
