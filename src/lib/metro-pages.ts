/**
 * Metro pages (2026-12-07): "<metro> staffing agency for substitutes, paraprofessionals and special
 * education". Google localizes the head terms ("substitute teacher staffing agency", "paraprofessional
 * agency"), so a buyer in Newark or Denver is shown city pages first. Rendered by app/[service]/page.tsx
 * like every other service page.
 *
 * URL pattern: /<metro>-education-staffing, the pattern the two city pages already on the site use
 * (/philadelphia-education-staffing, /washington-dc-education-staffing). Change METRO_SUFFIX to move all
 * of them at once.
 *
 * Rules for this file:
 * - FocusedEDU facts are the approved ones used across the site, worded as the state pages word them
 *   (one client per region; temp-to-perm at no cost; weekly Friday pay and the shift app; credentialing
 *   in half the time; the 95% fill rate is Odyssey Public Charter School's, in Wilmington, Delaware).
 *   Client names appear only where a live page already names them. No new numbers, names or rates.
 * - People we place are contractors. Never write that they are on our payroll or work "for" us as staff.
 * - Every state rule and every school or student count comes from a page opened on 2026-12-07 and is
 *   linked inline. School counts are NCES's (2025-26 directory); student counts are NCES's (2024-25).
 *   SOURCES-1207.md at the repo root (untracked) lists each claim with the sentence relied on.
 * - Washington, DC has no page here: /washington-dc-education-staffing already is the DC city page.
 * - This is the buyer's path. One short block points job seekers to /candidates; nothing more.
 */
import type { ServiceLink, ServicePage } from "./service-pages";
import { ODYSSEY_STATS } from "./substitute-state-pages";

export const METROS_UPDATED = "2026-12-07";
const METRO_SUFFIX = "education-staffing";

const K12_HUB = { label: "K-12 Staffing Agency", slug: "k12-education-staffing" };
const src = (label: string, url: string) => `(source: [${label}](${url}))`;
/** NCES district page. Its school count is the 2025-26 directory's; its student count is from 2024-25. */
const ncesSrc = (name: string, id: string) => `(source: [NCES, ${name}](${nces(id)}); schools 2025-26, students 2024-25)`;
const nces = (id: string) => `https://nces.ed.gov/ccd/districtsearch/district_detail.asp?ID2=${id}`;

const SRC = {
  cfrPara: "https://www.ecfr.gov/current/title-34/section-200.58",
  cfrPersonnel: "https://www.ecfr.gov/current/title-34/section-300.156",
  paCspg13:
    "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits",
  paChecks: "https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/background-checks",
  paCh14: "https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/022/chapter14/s14.105.html",
  njSubs: "https://www.nj.gov/education/certification/substitutes/",
  njLimits: "https://www.nj.gov/education/broadcasts/2023/oct/11/SubstituteCertificationServiceLimits.pdf",
  njParaMemo: "https://www.nj.gov/education/broadcasts/2025/sep/17/BiannualReportingofParaprofessionalStaff.pdf",
  njCrim: "https://www.nj.gov/education/crimhist/",
  njCharter: "https://www.nj.gov/education/chartsch/",
  nySub: "https://www.nysed.gov/teaching-initiatives/substitute-teaching",
  nyTa: "https://www.nysed.gov/teaching-initiatives/teaching-assistant",
  nyOspra: "https://www.nysed.gov/educator-integrity/about-ospra",
  nyPrints: "https://www.nysed.gov/educator-integrity/who-must-be-fingerprinted-charts",
  nycGlance: "https://www.schools.nyc.gov/about-us/reports/doe-data-at-a-glance",
  nycPara:
    "https://www.schools.nyc.gov/careers/other-jobs-in-schools/paraprofessionals-and-substitute-paraprofessionals",
  mdSubNote: "https://mgaleg.maryland.gov/2010rs/fnotes/bil_0000/hb0760.pdf",
  mdComar: "https://regs.maryland.gov/us/md/exec/comar/13A.07.12.01",
  mdHistory: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&section=6-113.2",
  mdCharter: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&section=9-102",
  de1202: "https://delcode.delaware.gov/title14/c012/sc01/index.html",
  de745: "https://archive.regulations.delaware.gov/AdminCode/title14/700/745.shtml",
  de1517: "https://archive.regulations.delaware.gov/AdminCode/title14/1500/1517.shtml",
  deCharterLaw: "https://delcode.delaware.gov/title14/c005/index.html",
  deAuditor: "https://auditor.delaware.gov/2025/09/16/charter-schools-unit-count-fy22-and-fy23/",
  ncFaq: "https://www.dpi.nc.gov/educators/educators-licensure/forms-and-faqs",
  nc332: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_115C/GS_115C-332.html",
  nc3321: "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_115C/GS_115C-332.1.html",
  ncCharter: "https://www.dpi.nc.gov/students-families/alternative-choices/charter-schools",
  coSub: "https://www.cde.state.co.us/node/2416",
};

// ─────────────────────────── shared building blocks ───────────────────────────

const METRO_ROLES = [
  "Day-to-day substitute teachers",
  "Long-term substitute teachers",
  "Building substitutes",
  "Paraprofessionals",
  "1:1 aides",
  "Substitute paraprofessionals",
  "Special education teachers",
  "SLPs",
  "OTs",
  "PTs",
  "School psychologists",
  "BCBAs and RBTs",
];

const METRO_STEPS = [
  {
    n: "01",
    title: "Free 30-minute discovery call",
    body: "We map your open roles, buildings and schedules: daily absences, long-term leaves, aide seats and special education vacancies. No cost, no obligation.",
  },
  {
    n: "02",
    title: "We source, screen, and credential",
    body: "Every candidate is interviewed by us, cleared, reference-checked with prior schools and screened for the role before their name reaches your desk.",
  },
  {
    n: "03",
    title: "You choose from a vetted shortlist",
    body: "Your principals and directors interview fully cleared candidates and make every final call. For daily coverage, only substitutes who have passed the full screen can see your shifts in the app.",
  },
  {
    n: "04",
    title: "We stay through the placement",
    body: "We stay involved for the life of the placement. Hire any substitute or paraprofessional permanently at no conversion fee.",
  },
];

/** The federal Title I and IDEA standards, used where no state rule was opened or the state adds none. */
const federalPara = (state: string) =>
  `${state} paraprofessionals who give instructional support in Title I programs must meet the federal standard. That is a high school diploma or its equivalent, plus one of three things: two years of study at a college, an associate's or higher degree, or a formal state or local academic assessment in reading, writing and mathematics. The rule does not cover people whose duties are only non-instructional, such as "providing personal care services" ${src("34 CFR 200.58", SRC.cfrPara)}. For special education, federal rules allow "paraprofessionals and assistants who are appropriately trained and supervised" to assist in providing special education and related services ${src("34 CFR 300.156", SRC.cfrPersonnel)}. Your Title I or HR office confirms which assessment it accepts, and we screen to it.`;

type StateKey = "NY" | "NJ" | "PA" | "MD" | "DE" | "NC" | "CO";

type StateBlock = {
  name: string;
  /** The state's own pages, shown in the related cards and named in the last section. */
  pages: ServiceLink[];
  subHeading: string;
  sub: string;
  subShort: string;
  paraHeading: string;
  para: string;
  paraShort: string;
  clearHeading: string;
  clear: string;
  verify: string[];
  stats: { value: string; label: string }[];
  quote: { text: string; name: string; role: string };
};

const STATES: Record<StateKey, StateBlock> = {
  PA: {
    name: "Pennsylvania",
    pages: [
      { label: "Substitute Teacher Staffing in Pennsylvania", slug: "substitute-teacher-staffing-pennsylvania" },
      { label: "Paraprofessional Staffing in Pennsylvania", slug: "paraprofessional-staffing-pennsylvania" },
      { label: "Special Education Staffing in Pennsylvania", slug: "special-education-staffing-pennsylvania" },
      { label: "Pennsylvania Substitute, Special Ed & K-12 Staffing", slug: "pennsylvania-education-staffing" },
    ],
    subHeading: "What Pennsylvania requires of a substitute",
    sub: `A Pennsylvania substitute needs a Pennsylvania teaching certificate or an emergency permit that the school asks the Pennsylvania Department of Education (PDE) to issue. A Type 06 permit covers day-to-day work. If one substitute covers the same teacher for more than 20 days, PDE requires a Type 04 long-term substitute permit. PDE adds that "the 20-day limitation is not cumulative." Most emergency permits need a transcript showing at least a bachelor's degree. The school requests the permit, not the agency, and that includes substitutes an agency supplies ${src("PDE, CSPG 13, Emergency Permits", SRC.paCspg13)}. We prepare each candidate's permit file, so your certification office submits a complete request.`,
    subShort:
      "A Pennsylvania teaching certificate, or an emergency permit the school requests from PDE: a Type 06 for day-to-day work, or a Type 04 once one substitute covers the same teacher for more than 20 days. Most emergency permits need a bachelor's degree transcript. Every substitute also needs current Act 34, Act 151 and Act 114 clearances.",
    paraHeading: "What Pennsylvania requires of a paraprofessional",
    para: `Pennsylvania sets the standard for instructional paraprofessionals who work with students with disabilities in 22 Pa. Code § 14.105. Each one must have completed at least two years of postsecondary study, hold an associate degree or higher, or meet a rigorous standard of quality shown on a state or local assessment. Each must also complete 20 hours of staff development every school year. A personal care assistant gives one-to-one support and may support more than one student, "but not at the same time" ${src("22 Pa. Code § 14.105", SRC.paCh14)}. Paraprofessionals in Title I programs must also meet the federal standard in [34 CFR 200.58](${SRC.cfrPara}). Tell us what the IEP calls for and we recruit to it.`,
    paraShort:
      "Under 22 Pa. Code § 14.105, an instructional paraprofessional who works with students with disabilities needs at least two years of postsecondary study, an associate degree or higher, or a passing state or local assessment, plus 20 hours of staff development every school year. Act 34, Act 151 and Act 114 clearances apply as well.",
    clearHeading: "Clearance checks before day one in Pennsylvania",
    clear: `Pennsylvania requires three background reports for people who work in schools: the Act 34 Pennsylvania State Police criminal history report, the Act 151 child abuse history clearance and the Act 114 FBI fingerprint report. PDE says each report "cannot be more than five (5) years old at the time of hire," and the rule reaches contractors as well as school staff ${src("PDE, Background Checks", SRC.paChecks)}. Our credentialing system tracks all three for every person we place and flags each one before it ages out. The file is complete before anyone reaches your interview or sees your shifts.`,
    verify: [
      "Act 34 Pennsylvania State Police criminal history report",
      "Act 151 Pennsylvania child abuse history clearance",
      "Act 114 FBI fingerprint-based criminal history report",
      "PA certificate, or a complete Type 06 / Type 04 emergency permit file for your certification office",
      "Chapter 14 qualification route verified for instructional paraprofessionals",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "One of the key strengths of Focused Staffing Group is their responsiveness and flexibility. They have always been quick to respond to our staffing needs, often providing suitable candidates at short notice.",
      name: "Zavia Herring",
      role: "Director of HR, Renaissance Academy Charter School",
    },
  },
  NJ: {
    name: "New Jersey",
    pages: [
      { label: "Substitute Teacher Staffing in New Jersey", slug: "substitute-teacher-staffing-new-jersey" },
      { label: "Paraprofessional Staffing in New Jersey", slug: "paraprofessional-staffing-new-jersey" },
      { label: "Special Education Staffing in New Jersey", slug: "special-education-staffing-new-jersey" },
      { label: "New Jersey Substitute, Special Ed & K-12 Staffing", slug: "new-jersey-education-staffing" },
    ],
    subHeading: "What New Jersey requires of a substitute",
    sub: `A New Jersey substitute needs a substitute credential or a New Jersey teaching certificate. The credential requires "Completion of 30 semester-hour credits at an accredited college or university," a sponsoring district or organization, and an approved criminal history record check ${src("NJDOE, Substitute Credential", SRC.njSubs)}. The state cut the credit rule from 60 to 30 in 2023. A credential holder may serve 20 days in one classroom. The district may ask for 20 more, so the limit is 40 days in one classroom ${src("NJDOE memo, Substitute Certification Service Limits, October 11, 2023", SRC.njLimits)}. We count days served per classroom for every substitute and flag the assignment before the limit.`,
    subShort:
      "A substitute credential or a New Jersey teaching certificate. The credential takes 30 semester-hour credits at an accredited college, a sponsoring district and an approved criminal history record check. A credential holder may serve 20 days in one classroom, or 40 with an extension the district requests.",
    paraHeading: "What New Jersey requires for paraprofessionals",
    para: `New Jersey asks districts, charter schools and renaissance schools to keep a list of their paraprofessional staff, to send each special education classroom aide job description to the County Office of Education for approval, and to file a Statement of Assurance by September 30 and January 31 each school year ${src("NJDOE, Biannual Reporting of Paraprofessional Staff, September 17, 2025", SRC.njParaMemo)}. Paraprofessionals who give instructional support in Title I programs must meet the federal standard: a high school diploma or its equivalent, plus two years of study at a college, an associate's or higher degree, or a formal state or local academic assessment ${src("34 CFR 200.58", SRC.cfrPara)}. We keep each aide's file ready for your HR office and your county filing.`,
    paraShort:
      "Schools keep a list of their paraprofessional staff, have each special education classroom aide job description approved by the County Office of Education, and file a Statement of Assurance by September 30 and January 31. Title I instructional paraprofessionals must meet the federal standard in 34 CFR 200.58. Every aide clears the state's criminal history review.",
    clearHeading: "Clearance checks before day one in New Jersey",
    clear: `New Jersey's Office of Student Protection runs criminal background checks, through the New Jersey State Police and the FBI, on applicants for public schools, private schools for students with disabilities, charter schools and nonpublic schools, and on authorized vendors ${src("NJDOE, Office of Student Protection", SRC.njCrim)}. Every person we place clears that review before a first day. Our credentialing system keeps the approval on file with the credential and flags anything close to expiring.`,
    verify: [
      "New Jersey substitute credential (30 semester-hour credits) or a NJ certificate",
      "Criminal history record check approval from the Office of Student Protection",
      "Service-limit tracking per classroom: 20 days, 40 with an approved extension",
      "Sponsoring district or organization confirmed for the credential application",
      "Title I qualification route verified for instructional paraprofessionals",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every credential and clearance tracked and expiration-flagged",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "Focused Staffing Group has consistently matched us with exceptional talent who have made a significant impact on our student learning experience. The quality of the candidates they have sourced for us has been nothing short of exceptional.",
      name: "Erin D. Murphy-Richardson",
      role: "Superintendent, The Barack Obama Green Charter Schools (Plainfield, NJ)",
    },
  },
  NY: {
    name: "New York",
    pages: [
      { label: "Substitute Teacher Staffing in New York", slug: "substitute-teacher-staffing-new-york" },
      { label: "Paraprofessional Staffing in New York", slug: "paraprofessional-staffing-new-york" },
      { label: "Special Education Staffing in New York", slug: "special-education-staffing-new-york" },
      { label: "New York Substitute, Special Ed & K-12 Staffing", slug: "new-york-education-staffing" },
    ],
    subHeading: "What New York requires of a substitute",
    sub: `New York sorts substitutes into three groups. A substitute with a valid teaching certificate can work "in any capacity, for any number of days." So can a substitute who is working toward certification at a rate of at least six semester hours a year. A substitute with no certificate who is not working toward one can work for "no more than 40 days in a school or BOCES in a school year." That can reach 90 days if the superintendent certifies that a good faith recruitment search found no certified candidate ${src("NYSED, Substitute Teaching", SRC.nySub)}. We record each substitute's group and count days per school, so a long leave goes to someone who can finish it.`,
    subShort:
      "It depends on the substitute. A certified teacher, or a substitute taking at least six semester hours a year toward certification, can work any number of days. A substitute with no certificate who is not working toward one is limited to 40 days in a school in a school year, or 90 with the superintendent's certification. Everyone needs fingerprint clearance.",
    paraHeading: "What New York requires of a teaching assistant",
    para: `In New York a teaching assistant holds a state certificate. The certificates changed on October 1, 2025. The older TA Level I, II and III titles are being phased out, and new applicants apply for the Initial TA, TA Pre-Professional or TA Professional certificate ${src("NYSED, Teaching Assistant Certificates", SRC.nyTa)}. We match the certificate to the duties your program expects.`,
    paraShort:
      "A teaching assistant holds a New York State certificate. Since October 1, 2025, new applicants apply for the Initial TA, TA Pre-Professional or TA Professional certificate, which replace the older Level I, II and III titles. Fingerprint clearance is required.",
    clearHeading: "Clearance checks before day one in New York",
    clear: `New York's SAVE Law requires a fingerprint-supported criminal history background check for people who work in schools and for every applicant for certification ${src("NYSED, Office of School Personnel Review and Accountability", SRC.nyOspra)}. NYSED's chart applies the same rule to the people a contract service provider places within a school ${src("NYSED, Who Must Be Fingerprinted", SRC.nyPrints)}. We complete clearance before we present anyone, and our credentialing system tracks it for the life of the placement.`,
    verify: [
      "SAVE Law fingerprint-supported criminal history clearance",
      "Certification status recorded: certified, working toward certification, or uncertified",
      "Days worked per school tracked against the 40-day limit for uncertified substitutes",
      "Superintendent certification prepared for service beyond 40 days",
      "Teaching assistant certificate level verified for the assignment",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "Each one of these professionals is a pleasure to work with. They are always professional, friendly, and have our students' best interests at the forefront of their work.",
      name: "Tracy H. Foedisch",
      role: "Hiring & Support Manager, Hope Community Charter School (Camden, NJ)",
    },
  },
  MD: {
    name: "Maryland",
    pages: [
      { label: "Substitute Teacher Staffing in Maryland", slug: "substitute-teacher-staffing-maryland" },
      { label: "Paraprofessional Staffing in Maryland", slug: "paraprofessional-staffing-maryland" },
      { label: "Maryland Substitute, Special Ed & K-12 Staffing", slug: "maryland-special-education-staffing" },
    ],
    subHeading: "What Maryland requires of a substitute",
    sub: `Maryland has no state certificate for substitutes. "Qualifications for substitute teachers are established by local boards of education," so each school system sets its own ${src("Maryland Department of Legislative Services, Fiscal and Policy Note, HB 760 (2010)", SRC.mdSubNote)}. Two rules apply statewide. The Maryland State Department of Education keeps an electronic database of substitute teachers who have been disqualified, and a school system checks it before it takes on a substitute ${src("COMAR 13A.07.12.01", SRC.mdComar)}. State law also requires an employment history review, reaching back 10 years, for anyone who will have direct contact with minors. It says "A contracting agency shall conduct an employment history review of an applicant" ${src("Md. Code, Education § 6-113.2", SRC.mdHistory)}. We complete that review before we present anyone.`,
    subShort:
      "No state certificate. Each local board of education sets its own substitute qualifications. Statewide, a school system checks every substitute against the state's database of disqualified substitutes, and state law requires a 10-year employment history review for anyone who will have direct contact with minors.",
    paraHeading: "What Maryland requires of a paraprofessional",
    para: federalPara("Maryland"),
    paraShort:
      "Instructional paraprofessionals in Title I programs must meet the federal standard in 34 CFR 200.58: a high school diploma or its equivalent, plus two years of college, an associate's or higher degree, or a formal academic assessment. Maryland's employment history review applies to aides as well.",
    clearHeading: "Clearance checks before day one in Maryland",
    clear: `Before a first day in a Maryland school, we check each person against the state's database of disqualified substitutes, complete the 10-year employment history review that state law puts on contracting agencies, collect the signed records release and written statement the law asks for, and complete the criminal background check to the hiring school system's standard. Our credentialing system keeps the file audit-ready for your HR office.`,
    verify: [
      "Checked against MSDE's database of disqualified substitute teachers (COMAR 13A.07.12.01)",
      "Employment history review of former school employers, prior 10 years (Education § 6-113.2)",
      "Signed records-release consent and written statement",
      "The local school system's own substitute qualifications verified",
      "Criminal background check to the hiring school system's standard",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "I recommend Focused Staffing Group without reservation. They have demonstrated a consistent level of professionalism, reliability, and responsiveness in addressing our staffing needs.",
      name: "Lennita Porter-Linen",
      role: "Director of HR Recruitment & Retention, Bridgeton Public Schools (NJ)",
    },
  },
  DE: {
    name: "Delaware",
    pages: [
      { label: "Substitute Teacher Staffing in Delaware", slug: "substitute-teacher-staffing-delaware" },
      { label: "Paraprofessional Staffing in Delaware", slug: "paraprofessional-staffing-delaware" },
      { label: "Delaware Substitute, Special Ed & K-12 Staffing", slug: "delaware-education-staffing" },
    ],
    subHeading: "What Delaware requires of a substitute",
    sub: `Delaware does not license substitute teachers under its educator licensure law. The statute says "the term 'educator' does not include substitute teachers" ${src("14 Del. C. § 1202", SRC.de1202)}. In practice that leaves substitute qualifications to each district and charter school. We verify each substitute against the rules of the school they will serve, not a generic checklist.`,
    subShort:
      "Delaware's educator licensure law does not cover substitute teachers, so each district and charter school sets its own substitute qualifications. Every substitute must clear a fingerprinted state and national background check and a Child Protection Registry check.",
    paraHeading: "What Delaware requires of a paraeducator",
    para: `Delaware requires a Paraeducator Permit under 14 DE Admin. Code 1517. A person qualifies for an instructional permit with a high school diploma and a score of 459 or higher on the ParaPro Assessment, with 60 semester hours of college, with an associate's degree or higher, or with a Registered Behavior Technician or Applied Behavior Analysis Technician certificate. A service permit takes a high school diploma. Renewal takes 15 clock hours of professional development ${src("14 DE Admin. Code 1517", SRC.de1517)}. We document the permit route for every paraeducator before you meet them.`,
    paraShort:
      "A Paraeducator Permit under 14 DE Admin. Code 1517. An instructional permit takes a high school diploma and a ParaPro score of 459 or higher, or 60 semester hours of college, or an associate's degree or higher, or an RBT or ABAT certificate. A service permit takes a high school diploma.",
    clearHeading: "Clearance checks before day one in Delaware",
    clear: `Delaware requires "a fingerprinted Delaware and national background check completed by the SBI and the FBI" and a Child Protection Registry check completed by the Department of Services for Children, Youth and Their Families for people who work in its public schools ${src("14 DE Admin. Code 745", SRC.de745)}. Our credentialing system completes and tracks all three checks for every person we place, so the file is ready before a first assignment.`,
    verify: [
      "Fingerprinted Delaware criminal background check through the State Bureau of Identification",
      "National FBI criminal background check",
      "Child Protection Registry check through DSCYF",
      "Paraeducator Permit route documented for instructional and service paraeducators",
      "District or charter substitute qualifications verified",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: [
      { value: "95%", label: "Day-to-day substitute fill rate at Odyssey Public Charter School, Wilmington" },
      { value: "+40%", label: "Improvement over the school's previous staffing provider" },
      { value: "120+", label: "Roles filled at Odyssey since 2021" },
      { value: "13+", label: "Distinct role types staffed at that one Delaware school" },
    ],
    quote: {
      text: "Their innovative temp-to-perm clause has allowed us to assess the suitability of referred professionals before making permanent hiring decisions, all at no cost to the school. This flexibility has been instrumental in ensuring our staffing needs are met with the highest level of quality.",
      name: "Elias Pappas",
      role: "CEO, Odyssey Charter School (Wilmington, DE)",
    },
  },
  NC: {
    name: "North Carolina",
    pages: [
      { label: "Substitute Teacher Staffing in North Carolina", slug: "substitute-teacher-staffing-north-carolina" },
      { label: "North Carolina Substitute, Special Ed & K-12 Staffing", slug: "north-carolina-education-staffing" },
    ],
    subHeading: "What North Carolina requires of a substitute",
    sub: `North Carolina requires no state license to substitute. The Department of Public Instruction says: "A state professional educator's license is not required to substitute teach. Contact each LEA in which you would like to teach to learn about the requirements for substitutes" ${src("NC DPI, Licensure Forms and FAQs", SRC.ncFaq)}. So each district and charter school sets its own substitute requirements. We verify every substitute against the rules of the school system they will serve.`,
    subShort:
      "No state license. The Department of Public Instruction says a state professional educator's license is not required to substitute teach, and each LEA sets its own requirements. Substitutes are covered by the local board's criminal history check policy.",
    paraHeading: "What North Carolina requires of a paraprofessional",
    para: federalPara("North Carolina"),
    paraShort:
      "Instructional paraprofessionals in Title I programs must meet the federal standard in 34 CFR 200.58: a high school diploma or its equivalent, plus two years of college, an associate's or higher degree, or a formal academic assessment. Your school system's HR office confirms anything it adds.",
    clearHeading: "Clearance checks before day one in North Carolina",
    clear: `State law makes each local board adopt a criminal history check policy for school personnel. The law's definition includes substitute teachers and the people a contractor sends to do school personnel work with "significant access to students" ${src("N.C. Gen. Stat. § 115C-332", SRC.nc332)}. A second law covers contract personnel whose work "involves direct interaction with students": they are checked against sex offender registries each year ${src("N.C. Gen. Stat. § 115C-332.1", SRC.nc3321)}. We complete both before we present anyone.`,
    verify: [
      "The hiring LEA's own substitute qualifications verified",
      "Criminal history check completed under the local board's G.S. 115C-332 policy",
      "Annual sex offender registry check for contract personnel (G.S. 115C-332.1)",
      "North Carolina educator license verified where the assignment needs one",
      "Title I qualification route verified for instructional paraprofessionals",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "Each one of these professionals is a pleasure to work with. They are always professional, friendly, and have our students' best interests at the forefront of their work.",
      name: "Tracy H. Foedisch",
      role: "Hiring & Support Manager, Hope Community Charter School (Camden, NJ)",
    },
  },
  CO: {
    name: "Colorado",
    pages: [
      { label: "Substitute Teacher Staffing in Colorado", slug: "substitute-teacher-staffing-colorado" },
      { label: "Colorado Substitute, Special Ed & K-12 Staffing", slug: "colorado-education-staffing" },
    ],
    subHeading: "What Colorado requires of a substitute",
    sub: `Colorado substitutes hold a substitute authorization from the Colorado Department of Education (CDE). CDE issues three: 1-year, 3-year and 5-year. The 1-year authorization takes a high school diploma or its equivalent and successful experience working with children. The 3-year takes a bachelor's or higher degree. The 5-year takes a current or past teacher license from Colorado or another state. Each one needs a fingerprint-based criminal history check on file with CDE, and each lets the holder substitute in "a Colorado public school district, BOCES, charter school or CDE-approved facility school" ${src("CDE, Become a Substitute / Guest Teacher", SRC.coSub)}. We tell each candidate which authorization fits, and we track its end date.`,
    subShort:
      "A substitute authorization from the Colorado Department of Education. The 1-year authorization takes a high school diploma and experience working with children, the 3-year takes a bachelor's degree, and the 5-year takes a current or past teacher license. Each needs a fingerprint-based criminal history check on file with CDE.",
    paraHeading: "What Colorado requires of a paraprofessional",
    para: federalPara("Colorado"),
    paraShort:
      "Instructional paraprofessionals in Title I programs must meet the federal standard in 34 CFR 200.58: a high school diploma or its equivalent, plus two years of college, an associate's or higher degree, or a formal academic assessment. Your district or charter HR office confirms anything it adds.",
    clearHeading: "Clearance checks before day one in Colorado",
    clear: `Every Colorado substitute authorization requires "a current fingerprint-based criminal history report/background check on file with CDE" ${src("CDE, Become a Substitute / Guest Teacher", SRC.coSub)}. We confirm the authorization and the check for every substitute and track the end date. For paraprofessionals and aides, we complete the background check your district or charter school requires before a first day.`,
    verify: [
      "CDE substitute authorization (1-year, 3-year or 5-year) verified and tracked to its end date",
      "Fingerprint-based criminal history check on file with CDE",
      "Bachelor's degree on transcript for 3-year authorizations",
      "Any further background check the hiring district or charter requires",
      "Title I qualification route verified for instructional paraprofessionals",
      "TB test and vaccination documentation",
      "Reference checks with prior schools",
      "Every clearance tracked and expiration-flagged in our credentialing system",
    ],
    stats: ODYSSEY_STATS,
    quote: {
      text: "We are thrilled that we can transition our contract employee to permanent status without a buyout fee. The experience has been outstanding.",
      name: "Kelly Hamm",
      role: "HR Director, Lotus School for Excellence (Aurora, CO)",
    },
  },
};

// ─────────────────────────────── the metros ───────────────────────────────

type Metro = {
  /** Slug stem; the page lives at /<key>-education-staffing. */
  key: string;
  state: StateKey;
  /** Short name for the search title. */
  title: string;
  /** Name used in the H1, in sentences and on link cards. */
  place: string;
  /** Short name for FAQ questions and headings. */
  city: string;
  cities: string[];
  photo: string;
  /** The local picture: districts and charter sector, each count linked to its source. */
  local: string;
  /** Approved FocusedEDU facts for this market, as the live state page words them. */
  record: string;
  /** Extra local rule placed after the state paraprofessional rule (New York City only). */
  paraLocal?: string;
  paraLocalShort?: string;
  /** Other metro pages nearby. `slug` is a full slug, so existing city pages can be named. */
  siblings: ServiceLink[];
  jobCities: string[];
};

const slugOf = (key: string) => `${key}-${METRO_SUFFIX}`;
const sib = (label: string, key: string): ServiceLink => ({ label, slug: slugOf(key) });
const PHILADELPHIA: ServiceLink = { label: "Philadelphia", slug: "philadelphia-education-staffing" };
const WASHINGTON_DC: ServiceLink = { label: "Washington, DC", slug: "washington-dc-education-staffing" };

const NJ_CHARTER = `Charter schools sit beside the districts. In New Jersey a charter school "operates as its own Local Education Agency (LEA) under a charter granted by the Commissioner," and the state counted 84 operating charter schools as of October 2025 ${src("NJDOE, Charter Schools", SRC.njCharter)}. Each one fills its own absences and aide seats.`;
const NJ_RECORD =
  "New Jersey schools are part of our track record. Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield, and Hope Community Charter School in Camden have each put their recommendation in writing (see /references).";
const PA_RECORD =
  "We are a Pennsylvania firm, headquartered at 175 Strafford Avenue in Wayne. Our PA clients include Chester Community Charter, Chambersburg Area SD, and First PA.";
const PA_CHARTER =
  "Charter schools in Pennsylvania are their own local education agencies; NCES lists each one as a separate district.";

const METROS: Metro[] = [
  {
    key: "new-york-city",
    state: "NY",
    title: "NYC",
    place: "New York City",
    city: "New York City",
    cities: ["New York, NY"],
    photo: "/photography/hero-classroom.jpg",
    local: `New York City Public Schools calls itself the largest school district in the United States. In 2025-26 it counted 884,644 students in the city's school system, 1,599 schools within the district and 285 charter schools, with 150,854 students enrolled in charters ${src("NYC Public Schools, DOE Data at a Glance", SRC.nycGlance)}.\n\nThat scale is the staffing problem. Every school in the city draws on the same pool of certified teachers, teaching assistants and aides, and the person you interview on Tuesday has other offers by Friday. A principal or HR director here needs cover that is confirmed before first bell, and aides who stay in the seat an IEP assigns.`,
    record:
      "We staff New York school districts, BOCES, and charter networks. Charter networks are our top partner group, and our credentialing platform is built to clear New York candidates through TEACH fast, across every campus a network runs.",
    paraLocal: `New York City adds its own steps for its district schools. A substitute paraprofessional needs a high school diploma or GED and must be nominated by a school principal. To become a full-time paraprofessional, a person "must first become a substitute paraprofessional, and serve at least 25 days in that role," and must hold the New York State Teaching Assistant certificate ${src("NYC Public Schools, Paraprofessionals and Substitute Paraprofessionals", SRC.nycPara)}. Charter schools and private special education schools come to us for the same seats: classroom paraprofessionals, 1:1 aides and substitute paraprofessionals.`,
    paraLocalShort:
      " In New York City's district schools, a substitute paraprofessional needs a high school diploma or GED and a principal's nomination, and a full-time paraprofessional must first serve at least 25 days as a substitute paraprofessional and hold the state Teaching Assistant certificate.",
    siblings: [sib("Buffalo", "buffalo"), sib("Newark and North Jersey", "newark-north-jersey"), sib("Jersey City", "jersey-city")],
    jobCities: ["New York", "Brooklyn", "Bronx", "Queens", "Staten Island"],
  },
  {
    key: "newark-north-jersey",
    state: "NJ",
    title: "Newark",
    place: "Newark and North Jersey",
    city: "Newark",
    cities: ["Newark, NJ", "Paterson, NJ", "Elizabeth, NJ"],
    photo: "/photography/about-classroom.jpg",
    local: `Newark Public School District has 65 schools and 44,199 students ${ncesSrc("Newark Public School District", "3411340")}. Paterson Public School District has 42 schools and 24,291 students ${ncesSrc("Paterson Public School District", "3412690")}. Elizabeth Public Schools has 37 schools and 28,454 students ${ncesSrc("Elizabeth Public Schools", "3404590")}.\n\n${NJ_CHARTER} With that many buildings inside a short drive, a reliable substitute or aide in North Jersey can choose among schools every morning. The school that confirms first, and whose people are paid on time, gets the cover.`,
    record: NJ_RECORD,
    siblings: [sib("Jersey City", "jersey-city"), sib("Trenton and Central Jersey", "trenton-central-jersey"), sib("Camden and South Jersey", "camden-south-jersey"), sib("New York City", "new-york-city")],
    jobCities: ["Newark", "Paterson", "Elizabeth", "East Orange", "Irvington", "Passaic"],
  },
  {
    key: "jersey-city",
    state: "NJ",
    title: "Jersey City",
    place: "Jersey City",
    city: "Jersey City",
    cities: ["Jersey City, NJ"],
    photo: "/photography/schools-teaching.jpg",
    local: `Jersey City Public Schools has 39 schools and 25,951 students in Hudson County ${ncesSrc("Jersey City Public Schools", "3407830")}.\n\n${NJ_CHARTER} Jersey City sits across the river from New York City, so its schools compete for substitutes and aides with two job markets at once. A person who is cleared, reliable and good with students has choices on both sides of the Hudson. Schools here need cover that is confirmed the night before, and aides who are matched to the seat an IEP assigns.`,
    record: NJ_RECORD,
    siblings: [sib("Newark and North Jersey", "newark-north-jersey"), sib("New York City", "new-york-city"), sib("Trenton and Central Jersey", "trenton-central-jersey")],
    jobCities: ["Jersey City", "Bayonne", "Hoboken", "Union City"],
  },
  {
    key: "trenton-central-jersey",
    state: "NJ",
    title: "Trenton",
    place: "Trenton and Central Jersey",
    city: "Trenton",
    cities: ["Trenton, NJ"],
    photo: "/photography/educators-support.jpg",
    local: `Trenton Public School District has 25 schools and 15,964 students in Mercer County ${ncesSrc("Trenton Public School District", "3416290")}.\n\n${NJ_CHARTER} Central Jersey schools sit between the New York and Philadelphia job markets, and candidates here can commute to either. A long leave in Trenton also runs into New Jersey's day limits fast, so someone has to count days in each classroom from the first morning.`,
    record: `${NJ_RECORD} We serve New Jersey from just across the river in Wayne, Pennsylvania.`,
    siblings: [sib("Newark and North Jersey", "newark-north-jersey"), sib("Camden and South Jersey", "camden-south-jersey"), PHILADELPHIA, sib("Allentown and the Lehigh Valley", "allentown-lehigh-valley")],
    jobCities: ["Trenton", "Plainfield", "New Brunswick", "Hamilton", "Princeton"],
  },
  {
    key: "camden-south-jersey",
    state: "NJ",
    title: "Camden",
    place: "Camden and South Jersey",
    city: "Camden",
    cities: ["Camden, NJ"],
    photo: "/photography/classroom-lesson.jpg",
    local: `Camden City School District has 16 schools and 7,074 students ${ncesSrc("Camden City School District", "3402640")}. NCES also lists charter school operators in Camden as their own districts, and New Jersey's paraprofessional reporting rules name districts, charter schools and renaissance schools alike.\n\n${NJ_CHARTER} South Jersey schools share one more pressure: Philadelphia is across the bridge, and its schools recruit the same certified teachers, substitutes and aides.`,
    record:
      "South Jersey schools are part of our track record. Hope Community Charter School in Camden and Bridgeton Public Schools have each put their recommendation in writing, alongside The Barack Obama Green Charter Schools in Plainfield (see /references). We serve the area from just across the river in Wayne, Pennsylvania.",
    siblings: [PHILADELPHIA, sib("Trenton and Central Jersey", "trenton-central-jersey"), sib("Wilmington, Delaware", "wilmington-delaware"), sib("Newark and North Jersey", "newark-north-jersey")],
    jobCities: ["Camden", "Bridgeton", "Vineland", "Cherry Hill", "Atlantic City", "Pennsauken"],
  },
  {
    key: "pittsburgh",
    state: "PA",
    title: "Pittsburgh",
    place: "Pittsburgh",
    city: "Pittsburgh",
    cities: ["Pittsburgh, PA"],
    photo: "/photography/schools-teaching.jpg",
    local: `Pittsburgh's city district, listed by NCES as Pittsburgh SD, has 56 schools and 19,571 students in Allegheny County ${ncesSrc("Pittsburgh SD", "4219170")}. NCES also lists an Intermediate Unit for the city, Pittsburgh-Mt Oliver IU 2. ${PA_CHARTER}\n\nFor a principal, the count that matters is smaller: the teachers out tomorrow, the leave that starts next month, and the 1:1 aide seat an IEP says must be filled. Pennsylvania's permit rules and its three clearances sit behind those seats.`,
    record: PA_RECORD,
    siblings: [sib("Harrisburg and Central Pennsylvania", "harrisburg-central-pennsylvania"), sib("Allentown and the Lehigh Valley", "allentown-lehigh-valley"), PHILADELPHIA, sib("Buffalo", "buffalo")],
    jobCities: ["Pittsburgh", "Wilmerding", "McKeesport", "Penn Hills"],
  },
  {
    key: "harrisburg-central-pennsylvania",
    state: "PA",
    title: "Harrisburg",
    place: "Harrisburg and Central Pennsylvania",
    city: "Harrisburg",
    cities: ["Harrisburg, PA"],
    photo: "/photography/educators-support.jpg",
    local: `Harrisburg's city district, listed by NCES as Harrisburg City SD, has 12 schools and 6,578 students in Dauphin County ${ncesSrc("Harrisburg City SD", "4211580")}. ${PA_CHARTER}\n\nCentral Pennsylvania districts are spread out. A substitute pool that looks deep on a map is thin once you count who will drive to a given building by 7:30. Schools here need a pool recruited for their own buildings, and paperwork that is done before the first call-out.`,
    record: PA_RECORD,
    siblings: [sib("Pittsburgh", "pittsburgh"), sib("Allentown and the Lehigh Valley", "allentown-lehigh-valley"), PHILADELPHIA, sib("Baltimore", "baltimore")],
    jobCities: ["Harrisburg", "Chambersburg", "Lancaster", "York", "Carlisle"],
  },
  {
    key: "allentown-lehigh-valley",
    state: "PA",
    title: "Allentown",
    place: "Allentown and the Lehigh Valley",
    city: "Allentown",
    cities: ["Allentown, PA", "Bethlehem, PA", "Easton, PA"],
    photo: "/photography/about-classroom.jpg",
    local: `Three districts anchor the Lehigh Valley. Allentown City SD has 23 schools and 16,769 students in Lehigh County ${ncesSrc("Allentown City SD", "4202280")}. Bethlehem Area SD has 22 schools and 12,769 students ${ncesSrc("Bethlehem Area SD", "4203570")}. Easton Area SD has 9 schools and 7,928 students ${ncesSrc("Easton Area SD", "4208850")}. ${PA_CHARTER}\n\nThe three sit close together, so they call the same substitutes on the same mornings.`,
    record: PA_RECORD,
    siblings: [PHILADELPHIA, sib("Harrisburg and Central Pennsylvania", "harrisburg-central-pennsylvania"), sib("Trenton and Central Jersey", "trenton-central-jersey"), sib("Pittsburgh", "pittsburgh")],
    jobCities: ["Allentown", "Bethlehem", "Easton"],
  },
  {
    key: "baltimore",
    state: "MD",
    title: "Baltimore",
    place: "Baltimore",
    city: "Baltimore",
    cities: ["Baltimore, MD"],
    photo: "/photography/classroom-lesson.jpg",
    local: `Baltimore City Public Schools has 150 schools and 76,807 students ${ncesSrc("Baltimore City Public Schools", "2400090")}. Baltimore City has public charter schools as well; our [Maryland page](/maryland-special-education-staffing) gives the state's count and its source. Maryland law defines a public charter school as a public school "to which parents choose to send their children" ${src("Md. Code, Education § 9-102", SRC.mdCharter)}.\n\nMaryland leaves substitute rules to each school system, so the first question in Baltimore is always which system's rules apply. The second is how fast a person can be cleared. A staffing agency here has to carry both answers for every candidate.`,
    record:
      "Frederick County Public Schools is on our client list. Charter networks are our highest-priority partner segment, and we staff charters alongside county school systems.",
    siblings: [WASHINGTON_DC, sib("Wilmington, Delaware", "wilmington-delaware"), sib("Harrisburg and Central Pennsylvania", "harrisburg-central-pennsylvania")],
    jobCities: ["Baltimore", "Towson", "Columbia"],
  },
  {
    key: "wilmington-delaware",
    state: "DE",
    title: "Wilmington, DE",
    place: "Wilmington, Delaware",
    city: "Wilmington",
    cities: ["Wilmington, DE"],
    photo: "/photography/educator-portrait.jpg",
    local: `Wilmington sits in New Castle County, and four of the county's school districts are these. Christina School District has 29 schools and 12,954 students ${ncesSrc("Christina School District", "1000200")}. Red Clay Consolidated has 27 schools and 14,444 students ${ncesSrc("Red Clay Consolidated School District", "1001300")}. Brandywine has 16 schools and 10,349 students ${ncesSrc("Brandywine School District", "1001240")}. Colonial has 15 schools and 8,575 students ${ncesSrc("Colonial School District", "1000230")}.\n\nDelaware also has 23 charter schools, each its own local education agency ${src("Delaware Office of the State Auditor, September 16, 2025", SRC.deAuditor)}. State law calls a charter school "a public school" that "operates independently of any school board" ${src("14 Del. C. § 503", SRC.deCharterLaw)}. All of them call the same substitutes on the same mornings.`,
    record:
      "Wilmington is where our record is strongest. We have staffed Odyssey Public Charter School in Wilmington since 2021: 120+ placements across 13+ role types. Christina School District, Brandywine School District, and Odyssey Charter School are on our client list, and Serviam Girls Academy in New Castle has recommended us in writing (see /references).",
    siblings: [PHILADELPHIA, sib("Camden and South Jersey", "camden-south-jersey"), sib("Baltimore", "baltimore")],
    jobCities: ["Wilmington", "Newark", "New Castle", "Bear"],
  },
  {
    key: "charlotte",
    state: "NC",
    title: "Charlotte",
    place: "Charlotte",
    city: "Charlotte",
    cities: ["Charlotte, NC"],
    photo: "/photography/educators-support.jpg",
    local: `Charlotte-Mecklenburg Schools has 185 schools and 147,299 students ${ncesSrc("Charlotte-Mecklenburg Schools", "3702970")}. Charter schools serve the city too. North Carolina's Department of Public Instruction describes them as "public schools of choice operated by independent non-profit boards of directors" ${src("NC DPI, Charter Schools", SRC.ncCharter)}.\n\nIn a system this size, absences are a daily fact, and each charter board fills its own. The schools that get cover are the ones whose openings reach a cleared pool first.`,
    record: "We already staff in North Carolina: Charlotte-Mecklenburg Schools, one of the largest districts in the state, is a client.",
    siblings: [sib("Raleigh-Durham", "raleigh-durham")],
    jobCities: ["Charlotte", "Concord", "Gastonia", "Matthews"],
  },
  {
    key: "raleigh-durham",
    state: "NC",
    title: "Raleigh-Durham",
    place: "Raleigh-Durham",
    city: "Raleigh-Durham",
    cities: ["Raleigh, NC", "Durham, NC"],
    photo: "/photography/hero-classroom.jpg",
    local: `Two school systems anchor the Triangle. The Wake County system, listed by NCES as Wake County Schools, has 202 schools and 163,325 students ${ncesSrc("Wake County Schools", "3704720")}. Durham Public Schools has 57 schools and 31,865 students ${ncesSrc("Durham Public Schools", "3701260")}. Charter schools serve the area too. North Carolina's Department of Public Instruction describes them as "public schools of choice operated by independent non-profit boards of directors" ${src("NC DPI, Charter Schools", SRC.ncCharter)}.\n\nNorth Carolina lets each school system write its own substitute rules, so a substitute cleared for one county is not ready for the next until someone checks. That checking is our job, not yours.`,
    record: "We already staff in North Carolina: Charlotte-Mecklenburg Schools, one of the largest districts in the state, is a client.",
    siblings: [sib("Charlotte", "charlotte")],
    jobCities: ["Raleigh", "Durham", "Cary", "Chapel Hill"],
  },
  {
    key: "denver",
    state: "CO",
    title: "Denver",
    place: "Denver",
    city: "Denver",
    cities: ["Denver, CO"],
    photo: "/photography/about-classroom.jpg",
    local: `Denver's public school district, listed by NCES as School District No. 1 in the County of Denver, has 191 schools and 90,471 students ${ncesSrc("School District No. 1 in the County of Denver", "0803360")}.\n\nColorado makes substitute licensing simple and statewide: one authorization works in any district, BOCES or charter school. That moves the whole problem to supply. Along the Front Range, every district and charter school calls the same authorized substitutes on the same morning, and a reliable substitute commits to whoever confirmed first and pays on time.`,
    record:
      "We already staff in Colorado. Lotus School for Excellence in Aurora is a client, and its HR director, Kelly Hamm, has recommended us in writing (see /references).",
    siblings: [],
    jobCities: ["Denver", "Aurora", "Brighton", "Henderson", "Lakewood"],
  },
  {
    key: "buffalo",
    state: "NY",
    title: "Buffalo",
    place: "Buffalo",
    city: "Buffalo",
    cities: ["Buffalo, NY"],
    photo: "/photography/classroom-lesson.jpg",
    local: `Buffalo City School District has 62 schools and 30,077 students in Erie County ${ncesSrc("Buffalo City School District", "3605850")}. Buffalo also has charter schools; NCES lists each one as its own district.\n\nNew York's substitute rules put a clock on every uncertified substitute, counted per school or BOCES. For a Buffalo principal covering a long leave, that clock is the difference between a calm semester and a scramble in November. Someone has to know who is certified, who is working toward it, and how many days each person has left.`,
    record: "We staff New York school districts, BOCES, and charter networks, and we track substitute days per school and per BOCES because the 40-day limit is counted that way.",
    siblings: [sib("New York City", "new-york-city"), sib("Pittsburgh", "pittsburgh")],
    jobCities: ["Buffalo", "Cheektowaga", "Niagara Falls"],
  },
];

// ─────────────────────────────── page builder ───────────────────────────────

const linkList = (links: ServiceLink[]) => {
  const parts = links.map((l) => `[${l.label}](/${l.slug})`);
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
};

function buildMetro(m: Metro): ServicePage {
  const st = STATES[m.state];
  const slug = slugOf(m.key);
  const nearby = m.siblings.length
    ? ` Nearby markets we staff: ${linkList(m.siblings.map((s) => ({ ...s, label: `${s.label} school staffing` })))}.`
    : "";

  return {
    slug,
    eyebrow: `K-12 staffing agency · ${m.place}`,
    h1: `${m.place} Staffing Agency for Substitutes, Paraprofessionals and Special Education`,
    metaTitle: `${m.title} Substitute & Paraprofessional Staffing Agency | FocusedEDU`,
    titleAbsolute: true,
    metaDescription: `Substitutes, paraprofessionals and special education staff for ${m.place} schools. One client per region. Temp-to-perm at no cost.`,
    hero: `FocusedEDU is a K-12 staffing agency that supplies substitute teachers, paraprofessionals and special education staff to district, charter and private special education schools in ${m.place}, with one client per region and temp-to-perm at no cost. To start, book a free 30-minute discovery call or send a staffing request, and our team responds within 48 hours.`,
    photo: m.photo,
    photoAlt: `An educator working with students in a ${m.city} classroom`,
    updated: METROS_UPDATED,
    areaServed: m.cities.map((name) => ({ type: "City" as const, name })),
    parent: K12_HUB,
    roles: METRO_ROLES,
    stats: st.stats,
    steps: METRO_STEPS,
    verify: st.verify,
    quote: st.quote,
    jobPlaces: { label: m.place, places: m.jobCities.map((city) => ({ city, region: m.state })) },
    sections: [
      { heading: `Schools in ${m.place}`, body: m.local },
      {
        heading: `Roles and settings we staff in ${m.city}`,
        body: `We staff three kinds of school in ${m.place}. School districts ask us for daily absence cover, long-term substitutes for leaves, and aides for the seats an IEP assigns. Charter schools ask for the same, with a smaller HR office behind them. Private special education schools ask for special education teachers, 1:1 aides and related-services staff such as SLPs, OTs, PTs and school psychologists.\n\nEach role has its own page: [substitute teacher staffing](/substitute-teacher-staffing), [paraprofessional staffing](/paraprofessional-staffing), [special education staffing for school districts](/special-education-staffing) and [related services staffing](/related-services-staffing). ${m.record}`,
      },
      {
        heading: `How supply works for ${m.city} schools`,
        body: `Our substitutes and paraprofessionals are paid weekly, every Friday, by direct deposit or Cash App, and they pick up and swap shifts through a mobile app. So your absence reaches the whole vetted pool the moment it posts. At Odyssey Public Charter School in Wilmington, Delaware, that model holds a 95% day-to-day substitute fill rate, a 40%+ improvement over the school's previous provider.\n\nThree commitments come with it. One client per region: the pool we recruit for your schools is not presented to the school down the road. Credentialing in half the time: our automated credentialing tracks every clearance and credential, and cuts typical time-to-hire roughly in half. Temp-to-perm at no cost: a substitute or paraprofessional who proves out in your building converts to your payroll with no conversion fee and no buyout. In past engagements we have placed certified special education teachers within two weeks. FocusedEDU has staffed K-12 schools for 12 years, under a screening standard built by our founder, Robert Flom, a former K-12 teacher.`,
      },
      { heading: st.subHeading, body: st.sub },
      { heading: st.paraHeading, body: m.paraLocal ? `${st.para}\n\n${m.paraLocal}` : st.para },
      { heading: st.clearHeading, body: st.clear },
      {
        heading: `Looking for work in ${m.city}?`,
        body: `This page is for schools. If you are a substitute or paraprofessional looking for work in ${m.place}, see open roles and apply on our [candidates page](/candidates).`,
      },
      {
        heading: `Next step for ${m.city} schools`,
        body: `Tell us the roles, the buildings and the start dates. [Send a staffing request](/request-staff) or [book a discovery call](/book-a-call). For the full ${st.name} rules, see ${linkList(st.pages)}.${nearby} Every metro we staff is listed on our [K-12 staffing agency](/k12-education-staffing) page.`,
      },
    ],
    faqs: [
      {
        q: `Which agencies supply paraprofessionals to charter schools in ${m.city}?`,
        a: `FocusedEDU does. We supply paraprofessionals, 1:1 aides and substitute paraprofessionals to charter schools, school districts and private special education schools in ${m.place}. Charter networks are our highest-priority partner segment. We work with one client per region, so the aides we recruit near your campus are presented only to you.`,
      },
      {
        q: `How fast can we get a long-term substitute in ${m.city}?`,
        a: `Timing depends on how many of a candidate's clearances are already current. Our automated credentialing cuts typical time-to-hire roughly in half, and in past engagements we have placed certified special education teachers within two weeks. Send the leave dates and the subject through /request-staff and our team responds within 48 hours.`,
      },
      { q: `What does ${st.name} require of a substitute teacher in ${m.city}?`, a: st.subShort },
      {
        q: `What does ${st.name} require of a paraprofessional in ${m.city}?`,
        a: `${st.paraShort}${m.paraLocalShort ?? ""}`,
      },
      {
        q: `Can a ${m.city} school hire one of your substitutes or paraprofessionals permanently?`,
        a: "Yes, at no cost. Every FocusedEDU placement is temp-to-perm with no conversion fee and no buyout.",
      },
    ],
    related: [
      ...st.pages,
      ...m.siblings.map((s) => ({ ...s, label: `${s.label} School Staffing` })),
      { label: "Substitute Teacher Staffing", slug: "substitute-teacher-staffing" },
      { label: "Paraprofessional Staffing", slug: "paraprofessional-staffing" },
      { label: "Special Education Staffing", slug: "special-education-staffing" },
      K12_HUB,
    ],
  };
}

export const metroPages: ServicePage[] = METROS.map(buildMetro);

// ───────────────────── links from state pages and national hubs ─────────────────────

const metroLink = (m: Metro): ServiceLink => ({ label: m.place, slug: slugOf(m.key) });
const inState = (s: StateKey) => METROS.filter((m) => m.state === s).map(metroLink);

/** Every metro page, plus the two city pages that predate this file. */
export const ALL_METRO_LINKS: ServiceLink[] = [
  ...METROS.slice(0, 5).map(metroLink),
  PHILADELPHIA,
  ...METROS.slice(5, 10).map(metroLink),
  WASHINGTON_DC,
  ...METROS.slice(10).map(metroLink),
];

/** The state pages (substitute, paraprofessional, special education, general) that link to each state's metros. */
const STATE_PAGE_SLUGS: Record<StateKey, string[]> = {
  PA: [
    "substitute-teacher-staffing-pennsylvania",
    "paraprofessional-staffing-pennsylvania",
    "special-education-staffing-pennsylvania",
    "pennsylvania-education-staffing",
  ],
  NJ: [
    "substitute-teacher-staffing-new-jersey",
    "paraprofessional-staffing-new-jersey",
    "special-education-staffing-new-jersey",
    "new-jersey-education-staffing",
  ],
  NY: [
    "substitute-teacher-staffing-new-york",
    "paraprofessional-staffing-new-york",
    "special-education-staffing-new-york",
    "new-york-education-staffing",
  ],
  MD: ["substitute-teacher-staffing-maryland", "paraprofessional-staffing-maryland", "maryland-special-education-staffing"],
  DE: ["substitute-teacher-staffing-delaware", "paraprofessional-staffing-delaware", "delaware-education-staffing"],
  NC: ["substitute-teacher-staffing-north-carolina", "north-carolina-education-staffing"],
  CO: ["substitute-teacher-staffing-colorado", "colorado-education-staffing"],
};

const HUB_SLUGS = ["substitute-teacher-staffing", "paraprofessional-staffing", "k12-education-staffing"];

/** The metro link block for an existing page, or undefined when the page gets none. */
export function metroLinksFor(slug: string): ServicePage["metroLinks"] {
  if (HUB_SLUGS.includes(slug)) {
    return {
      heading: "School staffing by metro area",
      intro:
        "Each metro page names the local districts and charter sector, the state's substitute and paraprofessional rules with their sources, and the clearance checks done before day one.",
      links: ALL_METRO_LINKS,
    };
  }
  for (const key of Object.keys(STATE_PAGE_SLUGS) as StateKey[]) {
    if (!STATE_PAGE_SLUGS[key].includes(slug)) continue;
    const links = key === "PA" ? [PHILADELPHIA, ...inState(key)] : inState(key);
    return {
      heading: `Metro areas we staff in ${STATES[key].name}`,
      intro: `Each page covers the local districts and charter sector, what ${STATES[key].name} requires of substitutes and paraprofessionals, and how to request staff.`,
      links,
    };
  }
  return undefined;
}

/** For llms.txt and llms-full.txt: one entry per metro page. */
export const metroIndex = METROS.map((m) => ({ place: m.place, state: STATES[m.state].name, slug: slugOf(m.key) }));
