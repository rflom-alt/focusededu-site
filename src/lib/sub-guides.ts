/**
 * "How to become a substitute teacher in <state>" — candidate-facing guides.
 *
 * Search Console (Dec 2026) showed dozens of "how to become a substitute teacher in <state>" and
 * "<state> substitute teacher requirements" queries landing on our agency-facing state pages. These
 * pages answer the person who wants to substitute, then point them to FocusedEDU's openings.
 *
 * Rules for this file:
 * - Every requirement comes from the state's own education agency page, rule or statute, read on
 *   CHECKED (notes: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/<state>.md). Fees and
 *   processing times appear only where the official page states them. If a source stops loading,
 *   remove the detail rather than re-sourcing it from a third party.
 * - People FocusedEDU places work as independent contractors: never "employee", benefits, overtime or PTO.
 * - Conversion to a school's own staff is free only after 800 hours worked. No exclusivity or guarantees.
 * - Body strings may carry [label](url) links; they are rendered by linkifyPaths.
 */
export const CHECKED = "2026-12-22";
export const CHECKED_LABEL = "December 22, 2026";
export const HUB_SLUG = "how-to-become-a-substitute-teacher";

export type SubGuide = {
  slug: string;
  state: string;
  /** The agency-facing state page this guide pairs with. */
  staffingSlug: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line summary for the hub table. */
  credential: string;
  minEducation: string;
  /** Answer-first paragraph under the H1. */
  answer: string;
  glance: { label: string; value: string }[];
  steps: { title: string; body: string }[];
  /** Extra sections (limits, special cases). */
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const g = (state: string) => `how-to-become-a-substitute-teacher-${state.toLowerCase().replace(/\s+/g, "-")}`;
const s = (state: string) => `substitute-teacher-staffing-${state.toLowerCase().replace(/\s+/g, "-")}`;

const agencyFaq = (state: string, extra: string) => ({
  q: `Can I substitute in ${state} through an agency like FocusedEDU?`,
  a: `Yes. ${extra} FocusedEDU places substitutes with partner schools as independent contractors, pays weekly every Friday by direct deposit, Cash App or check, and lets you pick shifts in a mobile app. [Join our talent network](https://apply.focused-staffing.com/talent-network) or [see open jobs](/jobs).`,
});

export const subGuides: SubGuide[] = [
  // ───────────────────────────── Oregon ─────────────────────────────
  {
    slug: g("Oregon"),
    state: "Oregon",
    staffingSlug: s("Oregon"),
    metaTitle: "How to Become a Substitute Teacher in Oregon (2026)",
    metaDescription:
      "Oregon's three TSPC substitute licenses, who needs district sponsorship, fingerprints, fees ($182 license) and the 10-day limit, step by step. Checked Dec 2026.",
    credential: "TSPC Substitute, Restricted Substitute or District Substitute Teaching License",
    minEducation: "Bachelor's degree (Substitute, Restricted); no degree minimum for District Substitute",
    answer:
      "To become a substitute teacher in Oregon you need a license from the Teacher Standards and Practices Commission (TSPC). With a bachelor's degree plus a teaching license from another state or a completed Oregon teacher preparation program, you can apply for the Substitute Teaching License on your own. Without those, an Oregon school district has to sponsor you: the Restricted Substitute license needs a bachelor's degree, and the District Substitute license has no degree minimum but is valid only in the sponsoring district. Every applicant is at least 18, meets TSPC's civil rights and professional ethics requirement, and is fingerprinted for TSPC.",
    glance: [
      { label: "Who issues it", value: "Teacher Standards and Practices Commission (TSPC)" },
      { label: "Licenses", value: "Substitute Teaching License; Restricted Substitute (district-sponsored); District Substitute (district-sponsored, that district only)" },
      { label: "Education", value: "Substitute: bachelor's plus an out-of-state license or Oregon prep program. Restricted: bachelor's. District: no degree minimum, one of the district routes" },
      { label: "Background check", value: "Fingerprints for TSPC through Fieldprint, run by Oregon State Police and the FBI" },
      { label: "Fees (TSPC schedule)", value: "$182 license ($247 Substitute license for out-of-state applicants), $61 fingerprint clearance plus $12.50 to Fieldprint, plus $15 in eLicensing fees" },
      { label: "Valid for", value: "Substitute: 3 years, renewable. Restricted and District: first license to June 30; a renewal with the same sponsor runs to June 30 of the third school year" },
      { label: "Apply at", value: "[TSPC eLicensing](https://apps.oregon.gov/TSPC/eLicense)" },
    ],
    steps: [
      { title: "Pick the license you qualify for", body: "If you hold a bachelor's degree and either a non-provisional teaching license from another state or a completed Oregon preparation program, apply for the Substitute Teaching License. Otherwise you need district sponsorship for the Restricted Substitute (bachelor's degree) or District Substitute license." },
      { title: "Line up a sponsoring district if you need one", body: "TSPC's instruction is to contact an Oregon school district about sponsorship before you apply: \"Your employing school district must submit a letter to our office requesting the license.\" District Substitute routes include being in a teacher preparation program, student teaching in the district, a year as an instructional or educational assistant there, or being a community member the district selects and TSPC's Executive Director approves." },
      { title: "Apply and pay in TSPC eLicensing", body: "Create an account in [TSPC eLicensing](https://apps.oregon.gov/TSPC/eLicense), complete the application, answer the character questions, and pay. TSPC fees are non-refundable." },
      { title: "Get fingerprinted for TSPC", body: "TSPC emails a Fieldprint code within 5 to 7 days. Fingerprints already cleared for a district or the state education department are not accepted; they must be taken for TSPC. TSPC says police results take approximately up to four weeks." },
      { title: "Meet the civil rights and ethics requirement", body: "All three licenses require TSPC's U.S. and Oregon civil rights and professional ethics requirement, and applicants must be 18 or older." },
      { title: "Start taking assignments", body: "Once the license issues, you can accept assignments within its limits: up to one academic school year per assignment on the Substitute license, and no more than 10 consecutive days per assignment on the Restricted and District Substitute licenses." },
    ],
    sections: [
      { heading: "Oregon's assignment limits", body: "On the standard Substitute Teaching License, \"The length of any one assignment may not exceed one academic school year.\" On the Restricted and District Substitute licenses, any single assignment \"may not exceed 10 days consecutively under any circumstances\" (OAR 584-210-0150 and 584-210-0151). If you want long-term leave coverage, the standard license is the one to aim for." },
    ],
    faqs: [
      { q: "Do I need a degree to substitute teach in Oregon?", a: "For the Substitute and Restricted Substitute licenses, yes, a bachelor's degree. The District Substitute license has no degree minimum, but you must qualify through one of the sponsoring district's routes, such as a year as an instructional assistant in that district, and you can only sub in that district." },
      { q: "How much does an Oregon substitute license cost?", a: "TSPC's fee schedule (rules in effect April 7, 2025) lists $182 for the license, $247 for a Substitute license for an out-of-state applicant, $61 for fingerprint clearance and $12.50 paid to Fieldprint, plus $15 in eLicensing fees ($5 portal, $10 license system). Fees are non-refundable." },
      { q: "How long does it take?", a: "TSPC does not state an overall processing time. Its fingerprinting page says the Fieldprint code arrives by email within 5 to 7 days and police results take approximately up to four weeks." },
      agencyFaq("Oregon", "You still need your own TSPC license, and Oregon law lets the state require fingerprints of school contractors and the people they assign who have direct, unsupervised contact with students (ORS 326.603)."),
    ],
    sources: [
      { label: "TSPC, First Time License: Substitute Teaching in Oregon", url: "https://www.oregon.gov/tspc/LIC/Pages/First-Time-License.aspx" },
      { label: "TSPC, Substitute Teaching in Oregon (PDF, rules in effect 7/1/2023)", url: "https://www.oregon.gov/tspc/LIC/Documents/Substitute%20Teaching%20in%20Oregon%207.2023.pdf" },
      { label: "OAR 584-210-0140, -0150, -0151", url: "https://secure.sos.state.or.us/oard/displayDivisionRules.action?selectedDivision=2662" },
      { label: "TSPC, Fingerprinting", url: "https://www.oregon.gov/tspc/LIC/Pages/Fingerprinting.aspx" },
      { label: "TSPC, Fees", url: "https://www.oregon.gov/tspc/LIC/Pages/Fees.aspx" },
      { label: "ORS 326.603 and 342.223", url: "https://www.oregonlegislature.gov/bills_laws/ors/ors326.html" },
    ],
  },

  // ───────────────────────────── Indiana ─────────────────────────────
  {
    slug: g("Indiana"),
    state: "Indiana",
    staffingSlug: s("Indiana"),
    metaTitle: "How to Become a Substitute Teacher in Indiana (2026)",
    metaDescription:
      "Indiana's Substitute Permit: age 18, high school diploma, hired by a school or agency first, $15 fee in LVIS, 3 years. Every step, from IDOE's own pages.",
    credential: "IDOE Substitute Permit",
    minEducation: "High school diploma or equivalency, age 18",
    answer:
      "Indiana substitutes need a Substitute Permit from the Indiana Department of Education (IDOE). You must be at least 18, hold a high school diploma or high school equivalency, and be hired first, by a school or a substitute agency. You then apply and pay in LVIS, the state's licensing system, and the school's superintendent or designee verifies and approves the permit. The fee is $15 plus a 70-cent processing fee, the permit lasts three years from the day you pay, and your school runs the background checks.",
    glance: [
      { label: "Who issues it", value: "Indiana Department of Education, Office of Educator Licensing" },
      { label: "Credential", value: "Substitute Permit (the school employer recommends you; the superintendent approves)" },
      { label: "Education", value: "High school diploma or high school equivalency certificate; age 18 or older" },
      { label: "Background check", value: "Expanded criminal history check and Indiana child protection index check, run by the school" },
      { label: "Fee", value: "$15.00 plus a $0.70 processing fee, paid in LVIS" },
      { label: "Valid for", value: "3 years from the date you pay; not renewable (apply for a new permit)" },
      { label: "Apply at", value: "[LVIS](https://license.doe.in.gov/), signing in with Access Indiana" },
    ],
    steps: [
      { title: "Get hired by a school or substitute agency", body: "IDOE: \"Each school employer will recommend individuals for Substitute Permits through the application process.\" Each employer runs its own screening and can set qualifications above the state minimum." },
      { title: "Start the application in LVIS", body: "Sign in to [LVIS](https://license.doe.in.gov/) with Access Indiana, choose Start an Application, Apply for a New License, then Substitute Teacher. Select the school district you will work for and enter the hiring official, or, if you were hired by a substitute agency, the agency's name." },
      { title: "Answer the legal questions and submit", body: "Answer the three legal questions (attach legal documents if you answer yes). Otherwise IDOE's instructions say documentation is optional for substitute permits." },
      { title: "Pay the fee", body: "Pay $15 plus the 70-cent processing fee through the state's payment portal. Your three years of validity start on the day you pay." },
      { title: "Your superintendent approves it", body: "\"The superintendent or his/her designee will verify the applicant's employment and application through LVIS.\" The permit is valid only for the employer that requested it, unless that employer has a reciprocity agreement." },
      { title: "Clear the school's background checks", body: "Indiana law requires the school to run an expanded criminal history check no later than 30 days after your start date and an expanded child protection index check no later than 60 days after (IC 20-26-5-10). The school may require fingerprints, and you pay for the checks unless the school agrees to." },
    ],
    sections: [
      { heading: "Training Indiana subs may need", body: "IDOE says suicide prevention training does not apply to substitute permit applicants, and child abuse and neglect training may be required by your school. Ask your employer which trainings it requires before your first day." },
    ],
    faqs: [
      { q: "Do I need a college degree to substitute in Indiana?", a: "No. The state minimum for a Substitute Permit is a high school diploma or equivalency and age 18, though each school can require more." },
      { q: "How much does an Indiana substitute permit cost?", a: "$15.00 plus a 70-cent processing fee, paid in LVIS. Your school may also ask you to pay for background checks." },
      { q: "Does an Indiana substitute permit renew?", a: "No. It is valid for three years from the day you pay, and then you apply for a new permit." },
      agencyFaq("Indiana", "IDOE's own instructions cover substitutes hired by a substitute agency: you name the agency in your LVIS application."),
    ],
    sources: [
      { label: "IDOE, Substitute Permits", url: "https://www.in.gov/doe/educators/educator-licensing/substitute-permits/" },
      { label: "IDOE, Substitute Permit step-by-step instructions (PDF)", url: "https://www.in.gov/doe/files/Substitute-Permit-done.pdf" },
      { label: "IDOE, LVIS", url: "https://www.in.gov/doe/educators/educator-licensing/lvis/" },
      { label: "IDOE, Suicide prevention training", url: "https://www.in.gov/doe/educators/educator-licensing/suicide-prevention-training/" },
      { label: "IDOE, Child abuse and neglect training", url: "https://www.in.gov/doe/educators/educator-licensing/child-abuse-and-neglect-training/" },
      { label: "Indiana Code Title 20 (2026), IC 20-26-5-10", url: "https://iga.in.gov/ic/2026/Title_20.pdf" },
    ],
  },

  // ───────────────────────────── Washington ─────────────────────────────
  {
    slug: g("Washington"),
    state: "Washington",
    staffingSlug: s("Washington"),
    metaTitle: "How to Become a Substitute Teacher in Washington State (2026)",
    metaDescription:
      "Washington's substitute certificate ($81, lifetime) vs the emergency certificate a district requests ($63), fingerprints and how to apply in E-Certification.",
    credential: "OSPI Substitute Teacher certificate or Emergency Substitute Teacher certificate",
    minEducation: "Bachelor's plus teacher prep (Substitute); no state minimum stated (Emergency)",
    answer:
      "To substitute teach in Washington State you need a certificate from OSPI. If you have a bachelor's degree and completed a teacher preparation program, hold a full out-of-state certificate with three years of experience, or hold or once held a regular Washington certificate, you can apply for the Substitute Teacher certificate yourself: it costs $81 and is valid for life. If you don't qualify, a district, approved private school or educational service district that has run short of qualified substitutes can request an Emergency Substitute Teacher certificate for you ($63), valid only with that employer for up to two school years. Either way you need a Washington State Patrol and FBI fingerprint check unless you already have a valid Washington certificate on record.",
    glance: [
      { label: "Who issues it", value: "OSPI, under PESB rules (WAC 181-79A)" },
      { label: "Certificates", value: "Substitute Teacher (you apply); Emergency Substitute Teacher (your employer requests it, teacher role only)" },
      { label: "Education", value: "Substitute: bachelor's plus an approved prep program, or a full out-of-state certificate with 3 years' experience, or a current or past regular Washington certificate. Emergency: no state minimum stated" },
      { label: "Background check", value: "WSP and FBI fingerprints ($50 plus the fingerprint site's fee); results valid 2 years from FBI clearance" },
      { label: "Fees", value: "Substitute $81; Emergency Substitute $63; non-refundable" },
      { label: "Valid for", value: "Substitute: life. Emergency: up to two school years, with the requesting employer only" },
      { label: "Apply at", value: "[E-Certification in EDS](https://eds.ospi.k12.wa.us/MyAccount.aspx)" },
    ],
    steps: [
      { title: "Check which certificate fits", body: "With a bachelor's degree and a completed teacher preparation program (or the out-of-state or Washington certificate routes), you apply for the Substitute Teacher certificate. Without them, you need an employer to request an Emergency Substitute Teacher certificate." },
      { title: "For an emergency certificate, get an employer to request it", body: "OSPI: \"Application initiated by an employing school district and completed by the educator.\" A district, approved private school or ESD may request it when it has exhausted, or expects to exhaust, its list of qualified substitutes." },
      { title: "Create an EDS account and apply in E-Certification", body: "Log in to [EDS](https://eds.ospi.k12.wa.us/MyAccount.aspx), open E-Certification, complete the application and pay the non-refundable fee: $81 for the Substitute certificate or $63 for the Emergency Substitute certificate." },
      { title: "Get fingerprinted", body: "If you have no valid Washington fingerprint record, complete the Washington State Patrol and FBI fingerprint check ($50, plus any fee the fingerprinting site charges). Results are valid for two years from FBI clearance." },
      { title: "Accept assignments within the limits", body: "The Substitute certificate allows up to 180 days in any one assignment per school year. The Emergency certificate covers the teacher role only, with the employer that requested it." },
    ],
    sections: [],
    faqs: [
      { q: "Can I substitute in Washington without a teaching degree?", a: "Possibly, through the Emergency Substitute Teacher certificate, which a district, approved private school or ESD requests when it runs short of qualified substitutes. OSPI and the rule state no education minimum for it; the employer decides whom to request it for." },
      { q: "How much does a Washington substitute certificate cost?", a: "$81 for the Substitute Teacher certificate and $63 for the Emergency Substitute certificate, plus $50 for the fingerprint check and any fee the fingerprinting site charges. OSPI fees are non-refundable." },
      { q: "Does a Washington substitute certificate expire?", a: "The Substitute Teacher certificate is valid for life. The Emergency Substitute certificate is valid for up to two school years and can be reissued if your employer requests it." },
      agencyFaq("Washington", "You still need an OSPI certificate; an emergency certificate is requested by the district, approved private school or ESD that will use you."),
    ],
    sources: [
      { label: "OSPI, Substitute Certificates", url: "https://ospi.k12.wa.us/certification/substitute-limited-certificates/substitute-certificates" },
      { label: "OSPI, How to apply for a certificate", url: "https://ospi.k12.wa.us/certification/how-apply-certificate" },
      { label: "OSPI, Certification fee schedule", url: "https://ospi.k12.wa.us/certification/how-apply-certificate/professional-certification-fee-schedule" },
      { label: "OSPI, Fingerprints and background checks", url: "https://ospi.k12.wa.us/certification/fingerprints-background-checks" },
      { label: "OSPI, Fingerprint records FAQ", url: "https://ospi.k12.wa.us/certification/fingerprints-background-checks/fingerprint-records-frequently-asked-questions" },
      { label: "WAC 181-79A-232 (substitute certificate)", url: "https://app.leg.wa.gov/WAC/default.aspx?cite=181-79A-232" },
      { label: "WAC 181-79A-231 (limited certificates)", url: "https://app.leg.wa.gov/WAC/default.aspx?cite=181-79A-231" },
    ],
  },

  // ───────────────────────────── Oklahoma ─────────────────────────────
  {
    slug: g("Oklahoma"),
    state: "Oklahoma",
    staffingSlug: s("Oklahoma"),
    metaTitle: "How to Become a Substitute Teacher in Oklahoma (2026)",
    metaDescription:
      "Oklahoma has no state sub license: districts hire, OSBI/FBI fingerprints are required, and your education sets your yearly day cap (135, 145 or unlimited).",
    credential: "No state substitute license; districts hire",
    minEducation: "No state minimum; education sets the yearly day cap",
    answer:
      "Oklahoma has no state substitute teacher license. School districts hire substitutes, set their pay and requirements, and may contract with outside providers. What state law does require is a national fingerprint-based background check through the OSBI and the FBI (a district's board may choose whether to require a new one from a substitute it employed in the last year), and a yearly cap on substitute days that depends on your education: 135 school days with no degree or certificate, 145 with a bachelor's degree or a lapsed or expired certificate, and no cap with a valid Oklahoma teaching certificate. Substitutes hired on a monthly or annual basis must hold a certificate, and a district can ask the State Board of Education to waive the day cap.",
    glance: [
      { label: "Who sets the rules", value: "Each school district, within 70 O.S. § 6-105" },
      { label: "Credential", value: "None for substitutes at state level" },
      { label: "Education", value: "No state minimum. Day cap per year: 135 (no degree), 145 (bachelor's or lapsed certificate), unlimited (valid certificate)" },
      { label: "Background check", value: "National fingerprint check through OSBI and FBI (70 O.S. § 5-142)" },
      { label: "Fingerprint fee (OSDE)", value: "$58.25 through IdentoGO, or $59.00 for cards taken at a sheriff or police office and mailed to OSDE; you pay unless the district reimburses you (70 O.S. § 5-142)" },
      { label: "Timing", value: "OSDE: application processing 7 to 10 days; IdentoGO card scans 4 to 6 weeks" },
      { label: "Apply at", value: "A school district (or a provider it uses); fingerprints at [IdentoGO](https://ok.state.identogo.com/)" },
    ],
    steps: [
      { title: "Apply to a district or a provider it uses", body: "Districts hire substitutes directly and, under 70 O.S. § 6-105, may contract with outside providers. Each district sets its own requirements and the most days an uncertified sub can stay in one assignment." },
      { title: "Get the background check form from the district", body: "The district gives you the National Criminal History Record Check form." },
      { title: "Register for fingerprints", body: "Register at [IdentoGO](https://ok.state.identogo.com/) with service code 2B7KRR (school district employment). OSDE lists the fee as $58.25 for live scan. After your appointment, take the fingerprint receipt to the district, which sends it to OSDE with the form." },
      { title: "Wait for clearance", body: "OSDE gives application processing as 7 to 10 days when its guidelines are followed; fingerprint cards scanned through IdentoGO take 4 to 6 weeks." },
      { title: "Know your day cap", body: "Without a degree or certificate you can sub up to 135 school days a year; with a bachelor's degree or a lapsed or expired certificate, 145; with a valid Oklahoma certificate, there is no cap." },
    ],
    sections: [
      { heading: "Long-term special education assignments", body: "A substitute without a valid special education certificate who stays in the same special education assignment for more than 15 consecutive or 30 total school days in a school year must complete free state training through OSDE Connect, and cannot serve as the teacher of record." },
    ],
    faqs: [
      { q: "Do you need a degree to substitute in Oklahoma?", a: "No state law requires one; districts set their own requirements. Your education does change how many days a year you can sub: 135 without a degree, 145 with a bachelor's degree." },
      { q: "Does Oklahoma have a substitute teaching certificate?", a: "No. There is no state substitute license; you are hired by a district, and the state requires the OSBI and FBI fingerprint check." },
      { q: "How long does the Oklahoma background check take?", a: "OSDE gives application processing as 7 to 10 days for fingerprints taken through IdentoGO, and 4 to 6 weeks for fingerprint cards scanned through IdentoGO." },
      agencyFaq("Oklahoma", "Oklahoma law lets districts contract with outside providers for substitutes."),
    ],
    sources: [
      { label: "70 O.S. § 6-105 (substitute teachers)", url: "https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=89969" },
      { label: "70 O.S. § 5-142 (criminal history checks)", url: "https://www.oscn.net/applications/oscn/DeliverDocument.asp?CiteID=89894" },
      { label: "OSDE, Background checks and fingerprinting", url: "https://oklahoma.gov/education/services/teacher-certification/background-checks-and-fingerprinting-information.html" },
      { label: "OSDE, Background checks for school employment", url: "https://oklahoma.gov/education/services/teacher-certification/background-checks-and-fingerprinting-information/background-checks-for-school-employment.html" },
      { label: "OSDE, Long-term substitutes in special education", url: "https://oklahoma.gov/education/services/special-education/staffing/long-term-substitutes-in-special-education.html" },
    ],
  },

  // ───────────────────────────── Arkansas ─────────────────────────────
  {
    slug: g("Arkansas"),
    state: "Arkansas",
    staffingSlug: s("Arkansas"),
    metaTitle: "How to Become a Substitute Teacher in Arkansas (2026)",
    metaDescription:
      "Arkansas needs no state sub license: a high school diploma, State Police/FBI prints and a child maltreatment check. Long-term subs need a bachelor's. Steps here.",
    credential: "No state license for day-to-day subs; district-requested LTS waiver for long-term",
    minEducation: "High school diploma or equivalency; bachelor's for long-term",
    answer:
      "Arkansas has no state license for day-to-day substitute teachers. School districts, charter schools and education cooperatives hire substitutes directly or through outside vendors. State rules set the floor: a high school diploma or high school equivalency certificate, an Arkansas State Police and FBI fingerprint check, and a Child Maltreatment Central Registry check. To teach the same class for more than 60 consecutive instructional days you need a bachelor's degree or an Arkansas teaching license, and unless you are fully licensed for the area, the district requests a long-term substitute (LTS) waiver from the Division of Elementary and Secondary Education (DESE), with proof of your bachelor's degree attached.",
    glance: [
      { label: "Who sets the rules", value: "DESE rules (6 CAR pt. 180 and pt. 194); districts hire" },
      { label: "Credential", value: "None for day-to-day subs; Long-Term Substitute (LTS) licensure exception requested by the district" },
      { label: "Education", value: "High school diploma or equivalency; bachelor's degree for an LTS or more than 60 consecutive days in one class" },
      { label: "Background check", value: "Arkansas State Police and FBI fingerprints, plus Child Maltreatment Central Registry check" },
      { label: "Fees (DESE)", value: "$15.00 fingerprint-based submission (from Oct 1, 2026); $11 child maltreatment check; you pay unless the employer chooses to" },
      { label: "Re-checks", value: "At least every 5 years" },
      { label: "Apply at", value: "A district, charter, co-op or the vendor it uses" },
    ],
    steps: [
      { title: "Apply to a district, charter, co-op or vendor", body: "Arkansas schools hire substitutes directly or through third-party vendors. State rules count \"Service as a substitute teacher\" as employment for background checks." },
      { title: "Complete the background check consent", body: "Fill out the DESE consent form in [AELS](https://aels.ade.arkansas.gov/AELS/Consent/Consent1.aspx)." },
      { title: "Pay the fingerprint fee", body: "Pay online at the [DESE background check payment page](https://www.ark.org/ade/licensure_cbc/index.php). DESE lists the fingerprint-based submission fee as $15.00 from October 1, 2026." },
      { title: "Get fingerprinted by Live Scan", body: "Take your fingerprints at a Live Scan location for the Arkansas State Police and FBI check." },
      { title: "Request the Child Maltreatment Central Registry check", body: "DESE lists this check at $11. One set of checks per year can cover several districts." },
      { title: "For long-term work, have the district request an LTS", body: "A long-term substitute must provide proof of a bachelor's degree, and the district requests the waiver through the AELS District Portal each semester, for no more than two consecutive semesters." },
    ],
    sections: [],
    faqs: [
      { q: "Do you need a degree to substitute teach in Arkansas?", a: "Not for day-to-day work: the state minimum is a high school diploma or equivalency. To teach the same class for more than 60 consecutive instructional days, or to serve as a long-term substitute, you need a bachelor's degree." },
      { q: "How much does the Arkansas substitute background check cost?", a: "DESE lists $15.00 for the fingerprint-based submission (from October 1, 2026) and $11 for the Child Maltreatment Central Registry check. You pay unless the employer chooses to." },
      { q: "Is there an Arkansas substitute teaching license?", a: "No license for day-to-day subs. The Long-Term Substitute (LTS) is a licensure exception the district requests from DESE." },
      agencyFaq("Arkansas", "Arkansas schools may hire substitutes through third-party vendors, and the state background checks still apply."),
    ],
    sources: [
      { label: "6 CAR pt. 180, Educator Licensure (PDF)", url: "https://dese.ade.arkansas.gov/Files/Educator_Licensure_6CARpt.180_Legal.pdf" },
      { label: "6 CAR pt. 194, Background Checks (PDF)", url: "https://dese.ade.arkansas.gov/Files/Background_Checks_6CARpt.194_Legal.pdf" },
      { label: "DESE, Long-Term Substitutes (LTS)", url: "https://dese.ade.arkansas.gov/Offices/educator-effectiveness/licensure-exceptions/long-term-substitutes-lts" },
      { label: "DESE, Background checks", url: "https://dese.ade.arkansas.gov/Offices/educator-effectiveness/background-checks" },
      { label: "DESE, Classified employees background checks", url: "https://dese.ade.arkansas.gov/Offices/educator-effectiveness/background-checks/classified-employees" },
    ],
  },

  // ───────────────────────────── Florida ─────────────────────────────
  {
    slug: g("Florida"),
    state: "Florida",
    staffingSlug: s("Florida"),
    metaTitle: "Florida Substitute Teacher Requirements: How to Become a Sub (2026)",
    metaDescription:
      "Florida has no state sub certificate: districts set the rules on a state floor of a diploma, fingerprints, Level 2 screening and orientation. Steps, from statute.",
    credential: "No state substitute certificate; each district school board sets qualifications",
    minEducation: "High school diploma or equivalent",
    answer:
      "Florida has no state substitute teacher certificate. Each district school board sets the minimum qualifications for its substitutes, on top of a state floor in Florida law: a high school diploma or equivalent, a complete set of fingerprints and Level 2 background screening, and an orientation and training program covering school safety and security, educational liability laws, professional responsibilities and ethics. If you have never taught, the district also requires training in classroom management and instructional strategies. You apply to a district school board, a charter school, or an agency the district contracts with.",
    glance: [
      { label: "Who sets the rules", value: "Each district school board (Fla. Stat. 1012.35 and 1012.39)" },
      { label: "Credential", value: "None at state level" },
      { label: "Education", value: "High school diploma or equivalent; districts may require more" },
      { label: "Background check", value: "Fingerprints and Level 2 screening: FDLE statewide, FBI national, local records, and sex offender registries for states lived in during the past 5 years" },
      { label: "Training", value: "District orientation (safety, liability, responsibilities, ethics); classroom management training if you have no teaching experience" },
      { label: "Fees", value: "Not set in the statutes; costs may fall on the district, a contractor or you" },
      { label: "Apply at", value: "A district school board, charter school or its contracted agency" },
    ],
    steps: [
      { title: "Check your district's requirements", body: "Under Fla. Stat. 1012.39, \"each district school board shall establish the minimal qualifications\" for substitute teachers. Districts may set qualifications above the state floor of a high school diploma or equivalent." },
      { title: "Apply to the district, a charter school or its agency", body: "Each district adopts its own procedure for employing substitutes. Florida's contractor screening law covers \"any vendor, individual, or entity under contract with a school or the school board\" (1012.465)." },
      { title: "Submit fingerprints for Level 2 screening", body: "Level 2 screening covers FDLE statewide records, FBI national records and local checks, plus a search of the sex offender registries of every state you lived in during the past five years." },
      { title: "Complete orientation and training", body: "Complete the district's initial orientation and training on school safety and security, educational liability laws, professional responsibilities and ethics. With no prior teaching experience, also complete training in classroom management skills and instructional strategies." },
      { title: "Get the school's safety protocols before day one", body: "Florida law: \"Each substitute teacher must be provided all school safety protocols and policies before beginning his or her first day of substitute teaching at a school\" (1006.07)." },
    ],
    sections: [
      { heading: "Long assignments in Florida", body: "There is no state day limit, but districts must develop performance appraisal measures for substitutes who teach 30 or more days in a single classroom placement (1012.35)." },
    ],
    faqs: [
      { q: "What are Florida's substitute teacher requirements?", a: "The state floor is a high school diploma or equivalent, fingerprints and Level 2 screening, and district orientation and training. Each district school board sets any additional qualifications." },
      { q: "Do I need a teaching certificate to substitute in Florida?", a: "No. Florida has no state substitute certificate; districts decide whom to hire under their own minimum qualifications." },
      { q: "Do I need a college degree to sub in Florida?", a: "Not under state law, which sets a high school diploma or equivalent as the minimum. Some districts set a higher bar, so check the district's requirements." },
      agencyFaq("Florida", "Districts and charter schools can contract with outside agencies, and Florida's Level 2 screening applies to contractors who work in schools."),
    ],
    sources: [
      { label: "Fla. Stat. 1012.35 (2026), Substitute teachers", url: "https://www.flsenate.gov/Laws/Statutes/2026/1012.35" },
      { label: "Fla. Stat. 1012.39 (2026)", url: "https://www.flsenate.gov/Laws/Statutes/2026/1012.39" },
      { label: "Fla. Stat. 1012.465 (2026)", url: "https://www.flsenate.gov/Laws/Statutes/2026/1012.465" },
      { label: "Fla. Stat. 435.04 (2026), Level 2 screening", url: "https://www.flsenate.gov/Laws/Statutes/2026/435.04" },
      { label: "Fla. Stat. 1006.07 (2026)", url: "https://www.flsenate.gov/Laws/Statutes/2026/1006.07" },
    ],
  },

  // ───────────────────────────── Alabama ─────────────────────────────
  {
    slug: g("Alabama"),
    state: "Alabama",
    staffingSlug: s("Alabama"),
    metaTitle: "How to Become a Substitute Teacher in Alabama (2026)",
    metaDescription:
      "Alabama's Substitute License: the hiring superintendent applies for you, you need a diploma, ASBI/FBI fingerprints and a $38 fee. Each step, from ALSDE.",
    credential: "ALSDE Substitute License (requested by the employing superintendent)",
    minEducation: "High school diploma or approved equivalency",
    answer:
      "In Alabama the Substitute License is issued by the Alabama State Department of Education (ALSDE), but you cannot apply for it yourself: the city or county superintendent, or eligible nonpublic school administrator, who wants to employ you submits Form SUB. You need a high school diploma or an ALSDE-approved or state-issued equivalency (a certificate of attendance does not count), ASBI and FBI fingerprint clearance through Fieldprint, and a $38 nonrefundable application fee. The license is not issued until your background clearance comes back, and it is valid for the rest of that school year plus the next five.",
    glance: [
      { label: "Who issues it", value: "ALSDE Educator Certification Section" },
      { label: "Credential", value: "Substitute License (Rule 290-3-2-.34); requested by the employing superintendent or eligible nonpublic school administrator" },
      { label: "Education", value: "High school diploma or ALSDE-approved or state-issued equivalency" },
      { label: "Background check", value: "ASBI and FBI fingerprints through Fieldprint, registered in AIM; lawful presence verified" },
      { label: "Fee", value: "$38.00 nonrefundable application fee, plus a transaction fee online" },
      { label: "Valid for", value: "Rest of the school year issued plus the next five school years" },
      { label: "Form", value: "[Form SUB (PDF)](https://www.alabamaachieves.org/wp-content/uploads/2023/07/TEA_2023726_Form-SUB_V1.0.pdf)" },
    ],
    steps: [
      { title: "Get an offer from a school system", body: "ALSDE: \"An individual CANNOT apply for this license.\" The employing superintendent or eligible nonpublic school administrator submits the request." },
      { title: "Register for fingerprints in AIM", body: "Register in [AIM](https://aim.alsde.edu) and complete ASBI and FBI fingerprinting through Fieldprint. ALSDE asks you to allow 10 business days before asking about results." },
      { title: "Complete Form SUB", body: "Form SUB asks yes/no questions about criminal history and professional discipline. ALSDE verifies U.S. citizenship or lawful presence." },
      { title: "The application fee is paid", body: "$38.00, nonrefundable, plus a transaction fee when paid online." },
      { title: "License issues after clearance", body: "The license is not issued until you have background clearance. It covers any Alabama public or nonpublic school, but cannot be used to employ a full-time teacher." },
    ],
    sections: [],
    faqs: [
      { q: "Can I apply for an Alabama substitute license myself?", a: "No. ALSDE says an individual cannot apply; the superintendent or eligible nonpublic school administrator who will employ you submits Form SUB." },
      { q: "How much does an Alabama substitute license cost?", a: "ALSDE's October 2025 information sheet lists a $38.00 nonrefundable application fee, plus a transaction fee when paid online. The Fieldprint fingerprint fee is separate." },
      { q: "How long is an Alabama substitute license valid?", a: "From the date it issues through the rest of that school year, plus the next five consecutive school years. It can be reissued only in the year it expires." },
      agencyFaq("Alabama", "The license request still comes from the superintendent or nonpublic school administrator of the school that will use you, so we coordinate it with that school."),
    ],
    sources: [
      { label: "ALSDE, Substitute License general information (PDF, Oct 2025)", url: "https://www.alabamaachieves.org/wp-content/uploads/2022/06/TEA_OA_20251031_SubLicGenInfo_v1.pdf" },
      { label: "ALSDE, Form SUB (PDF)", url: "https://www.alabamaachieves.org/wp-content/uploads/2023/07/TEA_2023726_Form-SUB_V1.0.pdf" },
      { label: "ALSDE, Teacher certification", url: "https://www.alabamaachieves.org/teacher-center/teacher-certification/" },
      { label: "ALSDE Educator Certification chapter, Rule 290-3-2-.34 (PDF)", url: "https://www.alabamaachieves.org/wp-content/uploads/2024/01/TEA-Educator-Certification-Chapter-Effective.pdf" },
      { label: "ALSDE, Fieldprint registration instructions (PDF)", url: "https://www.alabamaachieves.org/wp-content/uploads/2023/03/KB_TEA_2023329_Fieldprint-Fingerprint-Registration-Instructions_V1.0.pdf" },
    ],
  },

  // ───────────────────────────── South Carolina ─────────────────────────────
  {
    slug: g("South Carolina"),
    state: "South Carolina",
    staffingSlug: s("South Carolina"),
    metaTitle: "How to Become a Substitute Teacher in South Carolina (2026)",
    metaDescription:
      "South Carolina has no state sub certificate: districts set education rules and run a SLED search and sex offender check. What that means for you, step by step.",
    credential: "No state substitute certificate; districts set requirements",
    minEducation: "Set by each district",
    answer:
      "South Carolina has no state substitute teacher certificate. Each school district sets its own requirements for substitutes, such as education and training. State law does require districts to run a SLED criminal record search and a National Sex Offender Registry check on substitutes, and district policy must bar anyone convicted of a violent crime or registered as a sex offender. The $25 SLED search fee is waived when the search is run on a substitute on behalf of a school district.",
    glance: [
      { label: "Who sets the rules", value: "Each school district (S.C. Code 59-19-117 sets the checks)" },
      { label: "Credential", value: "None for substitutes at state level" },
      { label: "Education", value: "Set by the district" },
      { label: "Background check", value: "SLED criminal record search and National Sex Offender Registry check, run by the district" },
      { label: "Fee", value: "SLED search $25, waived for a substitute when run on behalf of a school district" },
      { label: "Retired SC teachers", value: "Retired Educator certificate, $30 application fee" },
      { label: "Apply at", value: "A school district or the agency it uses" },
    ],
    steps: [
      { title: "Choose a district and read its substitute requirements", body: "With no state certificate, the district decides the education minimum, training and pay." },
      { title: "Apply to the district or its agency", body: "Districts hire substitutes directly or through providers." },
      { title: "Clear the SLED and sex offender registry checks", body: "S.C. Code 59-19-117 requires the district to run a SLED criminal record search and a National Sex Offender Registry check. Under S.C. Code 23-3-115, the $25 fee is waived when the search is on a substitute on behalf of a school district." },
      { title: "Complete district training", body: "Many districts require orientation before your first assignment; the content is set by the district." },
    ],
    sections: [
      { heading: "Retired South Carolina teachers", body: "Retired holders of a South Carolina Professional certificate can apply for the Retired Educator certificate through the [My SC Educator Portal](https://ed.sc.gov/educators/certification/portal/), with a $30 application fee. It is issued in five-school-year periods for returning to work with a school district full- or part-time." },
      { heading: "A pending bill", body: "H. 5171, a bill for uniform substitute teacher policies, was referred to the House Education and Public Works Committee on February 11, 2026. It is not law as of December 22, 2026." },
    ],
    faqs: [
      { q: "Do you need a degree to substitute in South Carolina?", a: "Not under state law or State Board regulation. Each district sets its own education requirement, so check the district you want to work for." },
      { q: "Is there a South Carolina substitute teaching certificate?", a: "No. The only state credential tied to substituting is the Retired Educator certificate for retired South Carolina educators." },
      { q: "What background check do South Carolina substitutes need?", a: "A SLED criminal record search and a National Sex Offender Registry check, run by the district. District policy must bar violent-crime convictions and registered sex offenders." },
      agencyFaq("South Carolina", "Districts set their own substitute rules and can work with outside providers."),
    ],
    sources: [
      { label: "S.C. Code Title 59, Chapter 19 (59-19-117)", url: "https://www.scstatehouse.gov/code/t59c019.php" },
      { label: "S.C. Code Title 23, Chapter 3 (23-3-115)", url: "https://www.scstatehouse.gov/code/t23c003.php" },
      { label: "State Board of Education regulations, Chapter 43 (PDF)", url: "https://www.scstatehouse.gov/coderegs/Chapter%2043.pdf" },
      { label: "SCDE, Retired Educator certificate", url: "https://ed.sc.gov/educators/certification/retired-educator-certificate/" },
      { label: "H. 5171 bill status", url: "https://www.scstatehouse.gov/billsearch.php?billnumbers=5171&session=126&summary=B" },
    ],
  },

  // ───────────────────────────── Kansas ─────────────────────────────
  {
    slug: g("Kansas"),
    state: "Kansas",
    staffingSlug: s("Kansas"),
    metaTitle: "How to Become a Substitute Teacher in Kansas (2026)",
    metaDescription:
      "Kansas sub licenses: 60 college hours, or a diploma plus Greenbush training and a district hire, then KBI/FBI prints ($57) and KLAS. Day limits explained.",
    credential: "KSDE Substitute Teaching License or Emergency Substitute Teaching License",
    minEducation: "60 college credit hours, or a high school diploma plus Greenbush training (Emergency)",
    answer:
      "Kansas substitutes are licensed by the Kansas State Department of Education (KSDE). With a bachelor's degree and a completed teacher preparation program you can get the standard Substitute Teaching License. Without one, you can get an Emergency Substitute Teaching License with 60 semester credit hours from a regionally accredited college, or with a high school diploma plus the Greenbush Emergency Substitute Training Modules and verification of hire from a Kansas district. Every applicant needs KBI and FBI fingerprints ($57 processing fee) and applies online in KLAS.",
    glance: [
      { label: "Who issues it", value: "Kansas State Department of Education (KSDE)" },
      { label: "Licenses", value: "Substitute Teaching License; Emergency Substitute Teaching License (two options)" },
      { label: "Education", value: "Standard: bachelor's plus approved prep program. Emergency: 60 college credit hours, or high school diploma plus Greenbush modules and a district hire" },
      { label: "Background check", value: "KBI and FBI fingerprints before any license (K.A.R. 91-1-214)" },
      { label: "Fingerprint fee", value: "$57 processing fee, plus whatever the agency taking prints charges" },
      { label: "Valid for", value: "Standard: to your fifth birthday after issue. Emergency: first license to June 30, renewals two school years" },
      { label: "Apply at", value: "[KLAS](https://appspublic.ksde.gov/KLAS_userAuth/)" },
    ],
    steps: [
      { title: "Pick your route", body: "Standard Substitute Teaching License (bachelor's plus prep program); Emergency Option 1 (60 semester credit hours; KSDE: \"CEUs and clock hours do not count\"); or Emergency Option 2 (high school diploma, Greenbush modules and a district hire)." },
      { title: "For Option 2, complete the Greenbush modules and get hired", body: "Complete the Greenbush Emergency Substitute Training Modules at [plus.greenbush.org](http://plus.greenbush.org/) and get verification of hire from a Kansas district. This license is limited to the district listed on it; more districts can be added with KSDE's Expanded Emergency Substitute Qualification Form, with one application fee." },
      { title: "Get fingerprinted", body: "Kansas requires KBI and FBI fingerprints before any license. KSDE's processing fee is $57 (effective July 1, 2024), plus whatever the agency taking your prints charges." },
      { title: "Apply in KLAS", body: "Apply and pay online in [KLAS](https://appspublic.ksde.gov/KLAS_userAuth/), with your transcripts or Greenbush and hire verification." },
      { title: "Accept assignments within the day limits", body: "K.A.R. 91-31-34 caps days in one assignment: 90 on the standard substitute license, 45 on an emergency license with a bachelor's degree, and 25 without one (and 75 days per semester). A district can appeal to the commissioner for more time." },
    ],
    sections: [],
    faqs: [
      { q: "Can you substitute in Kansas without a degree?", a: "Yes, through the Emergency Substitute Teaching License: either 60 semester credit hours of college, or a high school diploma plus the Greenbush training modules and verification of hire from a Kansas district." },
      { q: "How much is the Kansas substitute fingerprint fee?", a: "KSDE lists a $57 fingerprint processing fee, effective July 1, 2024, plus whatever the agency taking your prints charges. KSDE's page does not state the license application fee amount." },
      { q: "How long can a Kansas substitute stay in one assignment?", a: "On an emergency license without a bachelor's degree, 25 days per assignment and 75 days per semester; with a bachelor's degree, 45 days; on the standard substitute license, 90 days." },
      agencyFaq("Kansas", "You still need your own KSDE license, and the Greenbush route requires verification of hire from a Kansas district."),
    ],
    sources: [
      { label: "KSDE, License information and application", url: "https://www.ksde.gov/licensure/teacher-licensure/license-information-and-application" },
      { label: "KSDE, Fingerprint information", url: "https://www.ksde.gov/licensure/teacher-licensure/fingerprint-information" },
      { label: "KSDE, Teacher licensure", url: "https://www.ksde.gov/licensure/teacher-licensure" },
      { label: "K.A.R. 91-31-34 (assignment limits)", url: "https://rules.ks.gov/api/policy-library-public/collections/0ae1e448-f5a1-4e09-9d6d-a488ac7c284a/policies/97c71221-7433-45a1-8b26-5db99ecf2921/document/ff59f96e-d8fd-466c-b84a-9af0f025a936" },
    ],
  },

  // ───────────────────────────── Maryland ─────────────────────────────
  {
    slug: g("Maryland"),
    state: "Maryland",
    staffingSlug: s("Maryland"),
    metaTitle: "Maryland Substitute Teacher Requirements: How to Become a Sub (2026)",
    metaDescription:
      "Maryland has no state sub certificate: each county sets qualifications. The state checks every sub must pass first, and how to apply, from Maryland law.",
    credential: "No state substitute certificate; each county school system sets qualifications",
    minEducation: "Set by each county school system",
    answer:
      "Maryland has no state substitute teacher certificate. Each county school system sets its own qualifications for substitutes and hires them; a 2014 legislative fiscal note summarized the law this way: \"Qualifications for substitute teachers are established by local boards of education.\" State law does require, before or as you start, a national and state criminal history records check, an employment history review on child sexual abuse and sexual misconduct, and a check of the Maryland State Department of Education's Disqualified Substitute Teacher Database.",
    glance: [
      { label: "Who sets the rules", value: "Each county board of education" },
      { label: "Credential", value: "None at state level" },
      { label: "Education", value: "Set by the county" },
      { label: "Criminal check", value: "National and state criminal history records check, applied for on or before your first day (Family Law 5-551, 5-552)" },
      { label: "Employment history review", value: "10-year look-back at jobs involving minors, signed release and written statement, before you are hired or added to a sub list (Education 6-113.2)" },
      { label: "Database check", value: "MSDE Disqualified Substitute Teacher Database, checked by the school system (COMAR 13A.07.12.01)" },
      { label: "Apply at", value: "A county school system or the agency it uses" },
    ],
    steps: [
      { title: "Choose a county and read its substitute requirements", body: "Each county board sets education minimums, training and pay for its substitutes." },
      { title: "Apply to the school system or its agency", body: "Apply through the county's substitute application, or through a staffing agency the county uses." },
      { title: "Complete the employment history review", body: "List your jobs involving minors for the past 10 years, sign a release so those employers can be contacted, and provide a written statement on child sexual abuse and sexual misconduct. A new review is needed for each county's sub list, but under Education 6-113.2(h) a review done by a staffing agency covers every school that uses that agency." },
      { title: "Apply for the criminal history records check", body: "Maryland law requires a national and state criminal history records check for school employees, applied for on or before the first day of work." },
      { title: "Clear the disqualified substitute database check", body: "The school system checks MSDE's Disqualified Substitute Teacher Database before hiring a substitute." },
    ],
    sections: [],
    faqs: [
      { q: "Does Maryland require a certificate to substitute teach?", a: "No state substitute certificate exists. Each county school system sets its own qualifications, so requirements differ from county to county." },
      { q: "What background checks do Maryland substitutes need?", a: "A national and state criminal history records check, an employment history review covering child sexual abuse and sexual misconduct, and a check of MSDE's Disqualified Substitute Teacher Database." },
      { q: "Do I need a new review for each county?", a: "For each county's own sub list, yes. A review done by a staffing agency, though, covers every school that uses that agency (Education 6-113.2(h))." },
      agencyFaq("Maryland", "Maryland law expressly lets a staffing agency's employment history review cover every school that uses the agency."),
    ],
    sources: [
      { label: "COMAR 13A.07.12.01 (Disqualified Substitute Teacher Database)", url: "https://regs.maryland.gov/us/md/exec/comar/13A.07.12.01" },
      { label: "Md. Education Article 6-113.2", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=ged&section=6-113.2" },
      { label: "Md. Family Law Article 5-551", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gfl&section=5-551&enactments=false" },
      { label: "Md. Family Law Article 5-552", url: "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gfl&section=5-552&enactments=false" },
      { label: "Department of Legislative Services fiscal note, HB 1173 (2014, PDF)", url: "https://mgaleg.maryland.gov/2014RS/fnotes/bil_0003/hb1173.pdf" },
    ],
  },

  // ───────────────────────────── Massachusetts ─────────────────────────────
  {
    slug: g("Massachusetts"),
    state: "Massachusetts",
    staffingSlug: s("Massachusetts"),
    metaTitle: "Massachusetts Substitute Teacher Requirements: How to Become a Sub",
    metaDescription:
      "No license needed to sub in Massachusetts for under 90 consecutive days in one role. CORI, fingerprints (fee capped at $35) and what districts add, step by step.",
    credential: "No license for substitutes under 90 consecutive school days in one role",
    minEducation: "Set by each district",
    answer:
      "Massachusetts does not require a license for substitute teachers who cover a role for fewer than 90 consecutive school days; districts hire them directly and may set their own qualifications. Past 90 consecutive days in the same role you need a license for that role, or the district needs a hardship waiver. Substitutes who may have direct and unmonitored contact with children get a CORI criminal record check at least every three years, plus a state and FBI fingerprint check before the job offer is final.",
    glance: [
      { label: "Who sets the rules", value: "Districts, within M.G.L. c.71 §38G and 603 CMR 7.00" },
      { label: "Credential", value: "None for under 90 consecutive school days in one role" },
      { label: "Education", value: "Set by the district" },
      { label: "Background check", value: "If you may have direct, unmonitored contact with children: CORI at least every 3 years, plus State Police and FBI fingerprints" },
      { label: "Fingerprint fee", value: "Capped at $35 for unlicensed school personnel (can rise if the FBI raises its fee)" },
      { label: "Limit", value: "90 consecutive school days in the same role without a license or waiver" },
      { label: "Apply at", value: "A school district or the agency it uses" },
    ],
    steps: [
      { title: "Apply to a district or the agency it uses", body: "DESE's licensure FAQ says districts may prescribe additional qualifications for substitutes, so check each district's posting." },
      { title: "Complete the CORI check", body: "Districts obtain a CORI criminal record check on substitutes who may have direct and unmonitored contact with children, and repeat it at least every three years." },
      { title: "Get fingerprinted if you'll be with students", body: "Substitutes who may have direct and unmonitored contact with children need a State Police and FBI fingerprint check before the offer is finalized (M.G.L. c.71 §38R; 603 CMR 51.00). The fee is capped at $35 for unlicensed personnel, and a district may reimburse it in cases of hardship." },
      { title: "Watch the 90-day line", body: "After 90 consecutive school days in the same role, you need a license for that role or the district needs a hardship waiver." },
    ],
    sections: [],
    faqs: [
      { q: "Do you need a license to substitute teach in Massachusetts?", a: "Not for fewer than 90 consecutive school days in the same role. Beyond that you need a license for the role, or the district needs a waiver." },
      { q: "Do you need a degree to sub in Massachusetts?", a: "The state sets no minimum for short-term substitutes; each district decides, so requirements vary." },
      { q: "How much is the Massachusetts fingerprint fee for substitutes?", a: "State law caps it at $35 for unlicensed school personnel, and the cap can rise if the FBI raises its fee." },
      agencyFaq("Massachusetts", "Districts decide whom to use, and the CORI and fingerprint rules still apply."),
    ],
    sources: [
      { label: "M.G.L. c.71 §38G", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter71/Section38G" },
      { label: "M.G.L. c.71 §38R", url: "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter71/Section38R" },
      { label: "603 CMR 7.00, educator licensure", url: "https://www.doe.mass.edu/lawsregs/603cmr7.html?section=all" },
      { label: "603 CMR 51.00, fingerprint checks", url: "https://www.doe.mass.edu/lawsregs/603cmr51.html?section=all" },
      { label: "DESE licensure FAQ, seeking employment", url: "https://www.doe.mass.edu/licensure/faq-glossary/seeking-employment.html" },
    ],
  },

  // ───────────────────────────── Iowa ─────────────────────────────
  {
    slug: g("Iowa"),
    state: "Iowa",
    staffingSlug: s("Iowa"),
    metaTitle: "How to Become a Substitute Teacher in Iowa (2026)",
    metaDescription:
      "Iowa's Substitute Authorization: 60 college hours, a 15-hour course, mandatory reporter training, FBI prints, $120 + $35. Each step and limit, from the state.",
    credential: "BoEE Substitute Authorization or Substitute License",
    minEducation: "Associate degree or 60 semester hours (Authorization)",
    answer:
      "Iowa substitutes need either a Substitute Authorization or a Substitute License from the Board of Educational Examiners, now part of the Iowa Department of Education. The authorization is for people without a teaching license: you need an associate degree or 60 semester hours of college credit, the Iowa Substitute Teaching Authorization course (at least 15 clock hours; waived if student teaching is on your transcript), and mandatory reporter training. The substitute license is for people who hold or qualify for an Iowa teaching license. Both require an FBI fingerprint check and state background checks, a $120 application fee plus a $35 background check fee, and processing takes up to about six weeks.",
    glance: [
      { label: "Who issues it", value: "Board of Educational Examiners (Iowa Department of Education)" },
      { label: "Credentials", value: "Substitute Authorization (no teaching license); Substitute License (holds or qualifies for an Iowa teaching license)" },
      { label: "Education", value: "Authorization: associate degree or 60 semester hours, plus the 15-clock-hour course" },
      { label: "Background check", value: "FBI fingerprints through Fieldprint, Iowa DCI check, registries and court records; proof of citizenship or work authorization" },
      { label: "Fees", value: "$120 application, $35 background check, plus Fieldprint's fee; non-refundable" },
      { label: "Valid for", value: "5 years" },
      { label: "Apply at", value: "[BoEE online system](https://iowaboee.my.site.com/s/login/SelfRegister)" },
    ],
    steps: [
      { title: "Meet the education requirement", body: "For the Substitute Authorization you need an associate degree or 60 semester hours of college credit." },
      { title: "Take the substitute authorization course", body: "Complete the Iowa Substitute Teaching Authorization course, at least 15 clock hours. It is waived if student teaching appears on your transcript." },
      { title: "Complete mandatory reporter training", body: "Child abuse mandatory reporter training is required for both the authorization and the license." },
      { title: "Apply and pay online", body: "Create an account in the [BoEE online system](https://iowaboee.my.site.com/s/login/SelfRegister), apply, and pay $120 plus the $35 background check fee. Since July 1, 2026, applicants also provide proof of citizenship or work authorization." },
      { title: "Get fingerprinted through Fieldprint", body: "Use Fieldprint code FPIABdEdExaminers for the FBI check. The state says most Fieldprint results arrive within a week, and applications can take up to six weeks." },
    ],
    sections: [
      { heading: "Iowa's limits on substitute assignments", body: "On the Substitute Authorization you may sub no more than 10 consecutive days in the same assignment within a 30-day period, and you cannot fill an open position; a district administrator can ask the board for an extension. On the Substitute License you may sub up to 90 days in one assignment per school year." },
    ],
    faqs: [
      { q: "Can you substitute in Iowa without a teaching degree?", a: "Yes, with a Substitute Authorization: an associate degree or 60 semester hours, the 15-clock-hour authorization course, mandatory reporter training and the background checks." },
      { q: "How much does an Iowa substitute authorization cost?", a: "$120 for the application and $35 for the background check, plus a separate Fieldprint fee. Fees are non-refundable." },
      { q: "How long does an Iowa substitute authorization take?", a: "The state says up to six weeks; most Fieldprint fingerprint results arrive within a week." },
      agencyFaq("Iowa", "You still need your own BoEE authorization or license, and Iowa districts also review court records and registries for substitutes."),
    ],
    sources: [
      { label: "Iowa DE, Substitute Authorization", url: "https://educate.iowa.gov/educator-licensure/licenses-authorizations/substitute-authorization" },
      { label: "Iowa DE, Substitute License", url: "https://educate.iowa.gov/educator-licensure/licenses-authorizations/substitute-license" },
      { label: "Iowa DE, Directions for an initial Substitute Authorization", url: "https://educate.iowa.gov/educator-licensure/applyrenewconvert/directions/directions-applying-initial-substitute-authorization" },
      { label: "Iowa DE, More application information", url: "https://educate.iowa.gov/educator-licensure/applyrenewconvert/more-application-information" },
      { label: "Iowa DE, Educator licensure FAQ", url: "https://educate.iowa.gov/educator-licensure/faq" },
      { label: "Iowa Admin. Code 282 ch. 22", url: "https://www.legis.iowa.gov/docs/iac/chapter/282.22.pdf" },
      { label: "Iowa Admin. Code 282 ch. 13 (13.7)", url: "https://www.legis.iowa.gov/docs/iac/chapter/282.13.pdf" },
      { label: "Iowa Code 256.165", url: "https://www.legis.iowa.gov/docs/code/256.165.pdf" },
      { label: "Iowa Code 279.69", url: "https://www.legis.iowa.gov/docs/code/279.69.pdf" },
    ],
  },

  // ───────────────────────────── Kentucky ─────────────────────────────
  {
    slug: g("Kentucky"),
    state: "Kentucky",
    staffingSlug: s("Kentucky"),
    metaTitle: "How to Become a Substitute Teacher in Kentucky (2026)",
    metaDescription:
      "Kentucky's three sub certificates: emergency (diploma + district offer, no fee), five-year (bachelor's, $15) and ten-year. Steps in KECS, from the state.",
    credential: "Emergency, Five-Year or Ten-Year Certificate for Substitute Teaching",
    minEducation: "High school diploma plus a district offer (Emergency); bachelor's (Five-Year)",
    answer:
      "Kentucky has three substitute teaching certificates, applied for in KECS, the state's online credentialing system. With a high school diploma and a job offer from a Kentucky district, the district can start a one-year Emergency Certificate for Substitute Teaching: there is no fee, and it is valid only in that district. With a bachelor's degree you can apply for the Five-Year Certificate for Substitute Teaching ($15, valid statewide), and current or former teachers can get the Ten-Year certificate ($15). Districts also run Kentucky State Police and FBI background checks and require a clear child abuse and neglect (CA/N) letter for every new hire.",
    glance: [
      { label: "Who issues it", value: "Education Professional Standards Board, through KECS" },
      { label: "Certificates", value: "One-Year Emergency (district-initiated, that district only); Five-Year (statewide); Ten-Year (statewide)" },
      { label: "Education", value: "Emergency: high school diploma or equivalency plus a district job offer. Five-Year: bachelor's degree. Ten-Year: a current or former teaching certificate" },
      { label: "Background check", value: "KECS Character and Fitness review; district KSP and FBI check and CA/N letter (KRS 160.380)" },
      { label: "Fees", value: "Emergency: none. Five-Year and Ten-Year: $15, paid online in KECS" },
      { label: "Processing", value: "About two weeks (state FAQ); emergency certificates use automated issuance" },
      { label: "Apply at", value: "[KECS](https://kecs.education.ky.gov/Account/Login)" },
    ],
    steps: [
      { title: "Apply to a district", body: "For the emergency route, \"Contact the local school district board of education office to make application on the district's standard employment application form,\" and submit proof of high school completion or equivalent." },
      { title: "Create a KECS account", body: "Create an account in [KECS](https://kecs.education.ky.gov/Account/Login) and follow the application wizard for the certificate you qualify for." },
      { title: "Send transcripts for the Five-Year certificate", body: "For the Five-Year certificate, provide official transcripts of all undergraduate and graduate coursework and pay the $15 fee in KECS." },
      { title: "Complete the Character and Fitness review", body: "Every substitute application includes the Character and Fitness review. Then submit." },
      { title: "Clear the district's background checks", body: "Kentucky districts require a state and FBI criminal background check and a clear CA/N letter for each new hire (KRS 160.380)." },
    ],
    sections: [
      { heading: "Limits on the emergency certificate", body: "Under Kentucky law, as GoTeachKY and the state's 2024 certification guidance explain, the one-year emergency certificate is not valid for full-time employment as a substitute or for replacing the teacher of record for more than 20 consecutive instructional days. Under 16 KAR 2:030, districts call substitutes in a set priority order, with emergency-certificate holders last." },
    ],
    faqs: [
      { q: "Can you substitute in Kentucky without a degree?", a: "Yes, on a one-year Emergency Certificate for Substitute Teaching: a high school diploma or equivalency plus a job offer from a Kentucky district, which starts the application. It is valid only in that district." },
      { q: "How much does a Kentucky substitute certificate cost?", a: "The emergency certificate has no fee. The Five-Year and Ten-Year certificates are $15 each, paid online in KECS." },
      { q: "How long does it take to get a Kentucky substitute certificate?", a: "The state's certification FAQ says approximately two weeks; emergency certificates use an automated issuance process." },
      agencyFaq("Kentucky", "You still need a Kentucky substitute certificate; the emergency certificate is tied to the district that starts it."),
    ],
    sources: [
      { label: "GoTeachKY, Substitute certification", url: "https://goteachky.com/resources/certification/substitute-certification/" },
      { label: "GoTeachKY, Emergency substitute certificate", url: "https://goteachky.com/resources/certification/substitute-certification/emergency-substitute-certificate/" },
      { label: "GoTeachKY, Five-year substitute certificate", url: "https://goteachky.com/resources/certification/substitute-certification/substitute-certificate-five-year/" },
      { label: "GoTeachKY, Certification FAQ", url: "https://goteachky.com/resources/certification/certification-faq/" },
      { label: "16 KAR 2:030", url: "https://apps.legislature.ky.gov/law/kar/titles/016/002/030/" },
      { label: "KRS 160.380", url: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=57158" },
      { label: "KDE, Certification Guidance 2024 (PDF)", url: "https://education.ky.gov/districts/LegislativeGuidance/Documents/Certification%20Guidance%202024_508.pdf" },
    ],
  },

  // ───────────────────────────── Arizona ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/chrome-1222/az-ade-*.txt (azed.gov, read 2026-12-22).
  // The Emergency Substitute Certificate's validity period is deliberately left out: ADE's page states none.
  {
    slug: g("Arizona"),
    state: "Arizona",
    staffingSlug: s("Arizona"),
    metaTitle: "How to Become a Substitute Teacher in Arizona (2026)",
    metaDescription:
      "Arizona's ADE substitute certificates: Substitute PreK-12 (bachelor's, 6 years) and Emergency (superintendent request), the IVP card, the $60 fee and 3-8 weeks.",
    credential: "ADE Substitute, PreK-12 or Emergency Substitute Certificate",
    minEducation: "Bachelor's degree (Substitute); high school diploma, GED or associate degree plus a superintendent's request (Emergency)",
    answer:
      "To become a substitute teacher in Arizona you need a certificate from the Arizona Department of Education (ADE) and a valid Arizona DPS IVP Fingerprint Clearance Card. With a bachelor's degree or higher you can apply for the Substitute, PreK-12 certificate, which is valid for 6 years and renewable. Without a bachelor's degree, a public school or charter superintendent who verifies an emergency employment situation can request an Emergency Substitute Certificate for you; it takes a high school diploma, GED or associate degree, and it is valid only in that district, for up to 120 days of substitute teaching in the same school each school year. Each certificate costs $60, and you apply online in ADE's My Certification Portal or by mail.",
    glance: [
      { label: "Who issues it", value: "Arizona Department of Education (ADE), Certification Unit" },
      { label: "Certificates", value: "Substitute, PreK-12; Emergency Substitute Certificate (requested by a superintendent, that district only)" },
      { label: "Education", value: "Substitute: official transcripts showing a bachelor's degree or higher. Emergency: high school diploma, GED or associate degree" },
      { label: "Background check", value: "A valid Arizona DPS IVP Fingerprint Clearance Card (A.R.S. 15-506)" },
      { label: "Fee", value: "$60 per certificate, non-refundable (Board rule R7-2-618(C))" },
      { label: "Valid for", value: "Substitute, PreK-12: 6 years, renewable" },
      { label: "Processing", value: "3 to 4 weeks from September to April; 4 to 8 weeks from May to August" },
      { label: "Apply at", value: "[ADE My Certification Portal](https://mycert.azed.gov/launch), or by mail" },
    ],
    steps: [
      { title: "Pick the certificate you qualify for", body: "With a bachelor's degree or higher, apply for the Substitute, PreK-12 certificate. Without one, you need a district or charter school that will request an Emergency Substitute Certificate for you: its superintendent signs a \"Request for Issuance of Emergency Substitute Certificate (ESC)\" verifying that an emergency employment situation exists, and you show a high school diploma, GED or associate degree." },
      { title: "Get your IVP Fingerprint Clearance Card", body: "ADE: \"All teachers and individuals that work in the classroom are required to have an Identify Verified Print (IVP) fingerprint clearance card per Arizona Revised Statute 15-506.\" Apply through the Arizona Department of Public Safety (DPS) by creating an account and booking a fingerprint appointment, or call DPS at (602) 223-2279 to order an IVP fingerprint packet. Say the application is for teacher certification and include your SSN. The cleared card shows an \"IVP\" number at the bottom; a DPS card without one does not qualify." },
      { title: "Have your documents sent the official way", body: "For the Substitute certificate, your college must send official transcripts itself: electronically to certification@azed.gov or through Parchment, or on paper in a sealed envelope to ADE Certification Unit, PO Box 6490, Phoenix, AZ 85005-6490. Transcripts you upload or email yourself are not accepted. A degree from outside the United States needs an evaluation from an ADE-approved foreign credential evaluation agency. For the Emergency certificate, ADE accepts photocopies of the signed ESC request, your IVP card and your high school diploma or GED; if you qualify with an associate degree, or with college credit for a re-issuance, your college must send an official transcript the same way." },
      { title: "Apply and pay $60", body: "Apply online in the [My Certification Portal](https://mycert.azed.gov/launch), paying by Visa or Mastercard, or mail the application, payment and materials to ADE Certification, P.O. Box 6490, Phoenix, Arizona 85005-6490 with a check or money order. ADE calls online \"the quickest and easiest way to apply.\" The $60 fee is non-refundable." },
      { title: "Watch for requests while ADE reviews it", body: "Allow 3 to 4 weeks from September to April and 4 to 8 weeks from May to August, and track the application in the portal. If ADE needs more, it writes by regular mail; if the documents are not received in time, the application is closed and you must restart it and pay the fees again. ADE's certification phone line is (602) 542-4367, 8:30am to 4:15pm." },
    ],
    sections: [
      { heading: "Limits on the Emergency Substitute Certificate", body: "The Emergency Substitute Certificate \"authorizes the holder to substitute only in the district that verifies an emergency employment situation exists.\" Someone holding only that certificate \"shall not be assigned a contract teaching position and shall be limited to 120 days of substitute teaching in the same school each school year.\" To have it issued again, the superintendent submits a new request, and you show one of these: two semester hours of college coursework completed since the last issuance, at least 30 clock hours of in-service training verified by the district since the last issuance, or 30 or more semester hours of college credit in total." },
    ],
    faqs: [
      { q: "Do I need a degree to substitute teach in Arizona?", a: "For the Substitute, PreK-12 certificate, yes: official transcripts showing a bachelor's degree or higher. The Emergency Substitute Certificate takes a high school diploma, GED or associate degree, but a superintendent has to request it, it is valid only in that district, and it is limited to 120 days of substitute teaching in the same school each school year." },
      { q: "How much does an Arizona substitute certificate cost?", a: "ADE charges $60 for the Substitute, PreK-12 certificate and $60 for the Emergency Substitute Certificate. Certification fees are non-refundable. The IVP Fingerprint Clearance Card is applied for separately through DPS." },
      { q: "How long does it take to get an Arizona substitute certificate?", a: "ADE asks you to allow 3 to 4 weeks of processing from September to April and 4 to 8 weeks from May to August. Getting your IVP card from DPS is a separate step, so start it first." },
      { q: "How long is an Arizona substitute certificate valid?", a: "The Substitute, PreK-12 certificate is valid for 6 years and is renewable." },
      agencyFaq("Arizona", "You still need your own ADE certificate and IVP Fingerprint Clearance Card; ADE says everyone who works in the classroom needs the IVP card."),
    ],
    sources: [
      { label: "ADE, Substitute, PreK-12", url: "https://www.azed.gov/educator-certification/certificates/substitute-prek-12" },
      { label: "ADE, Emergency Substitute Certificate", url: "https://www.azed.gov/educator-certification/certificates/emergency-substitute-certificate" },
      { label: "ADE, Prepare and Submit an Application", url: "https://www.azed.gov/educator-certification/azedcert" },
    ],
  },

  // ───────────────────────────── Minnesota ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/chrome-1222/mn-pelsb-*.txt (mn.gov/pelsb, read 2026-12-22).
  // PELSB's substitute page lists no fee, so the guide states none.
  {
    slug: g("Minnesota"),
    state: "Minnesota",
    staffingSlug: s("Minnesota"),
    metaTitle: "How to Become a Substitute Teacher in Minnesota (2026)",
    metaDescription:
      "Minnesota's four PELSB substitute licenses: short-call (bachelor's, 3 years), CTE, lifetime and emergency short-call, plus the FD-258 card and 30-day processing.",
    credential: "PELSB Short-Call, CTE Short-Call, Lifetime or Emergency Short-Call Substitute License",
    minEducation: "Bachelor's degree, or student teaching completed in a teacher preparation program (Short-Call); associate's plus district substitute training, or a diploma/GED plus a year as an ESP or para in the hiring district (Emergency)",
    answer:
      "To become a substitute teacher in Minnesota you need a substitute license from the Professional Educator Licensing and Standards Board (PELSB). The main route is the short-call substitute license, which takes a bachelor's degree, or enrollment in a teacher preparation program with student teaching completed, and is valid for three years. Minnesota also has a CTE short-call license for career and technical education classrooms, a lifetime substitute license for retired teachers, and an emergency short-call license you apply for jointly with a public school district or charter school. First-time applicants send an FD-258 fingerprint card with the application, and PELSB's 30-day processing time starts once the application, including the background check results, is complete.",
    glance: [
      { label: "Who issues it", value: "Professional Educator Licensing and Standards Board (PELSB)" },
      { label: "Licenses", value: "Short-Call Substitute; CTE Short-Call Substitute (CTE classrooms only); Lifetime Substitute (retired educators); Emergency Short-Call Substitute (joint application with a district or charter school)" },
      { label: "Education", value: "Short-call: bachelor's degree, or enrolled in a teacher preparation program with student teaching completed. CTE: AA degree, five years of work experience, or an approved certificate in a CTE area. Emergency: associate's degree plus district substitute training, or a high school diploma or GED plus one academic year as an ESP or paraprofessional in the hiring district" },
      { label: "Background check", value: "FD-258 fingerprint card sent with your first application; PELSB forwards it to the Bureau of Criminal Apprehension (BCA)" },
      { label: "Fee", value: "Not listed on PELSB's substitute teaching page; check the current application" },
      { label: "Valid for", value: "Short-call, CTE short-call and emergency short-call: 3 years" },
      { label: "Processing", value: "30 days, starting once PELSB has a complete application including background check results" },
      { label: "Apply at", value: "[PELSB Online Licensing System](https://pub.education.mn.gov/CELApplication) (first-time short-call with a bachelor's); the online renewal system for renewals; paper applications for student teachers, CTE, lifetime and emergency" },
    ],
    steps: [
      { title: "Pick the license you qualify for", body: "With a bachelor's degree, apply for the short-call substitute license. If you are in a teacher preparation program and have completed student teaching, you qualify for it too. The CTE short-call license is for people with an AA degree, five years of work experience, or an approved certificate in a CTE licensure area, and it covers CTE classrooms only. Retired educators receiving a teaching retirement annuity can apply for the lifetime substitute license. Without those, if you have an associate's degree, or a high school diploma or GED plus a year as an ESP or paraprofessional in the hiring district, a public school district or charter school can apply jointly with you for an emergency short-call license." },
      { title: "Get fingerprinted on an FD-258 card", body: "PELSB no longer hands out fingerprint cards (since spring 2025), and you do not have to be fingerprinted in Minnesota, but the prints must be on an FD-258 card, the white card with a sky-blue outline. Include your full legal name, date of birth, signature and the date the prints were taken. Cards older than one calendar year, incomplete cards, and electronic or scanned prints are not accepted unless they are printed on a fingerprint card. PELSB cannot reuse earlier fingerprints, even ones your school district took. If you held a Minnesota educator license before, even an expired one, you do not need new fingerprints." },
      { title: "Apply the way your license requires", body: "First-time applicants with a bachelor's degree apply in PELSB's [Online Licensing System](https://pub.education.mn.gov/CELApplication); people renewing a teaching or substitute license use the [online renewal system](https://pub.education.mn.gov/educatorsonline). Student teachers whose degree is not yet awarded but whose student-teaching grade is posted on their transcript, and CTE short-call applicants, use the paper Three-Year Short-Call Substitute application. The lifetime license has its own application, with a retirement and annuity verification from an authorized retirement official. The emergency short-call license is a joint paper application between you and the public school district or charter school. Send your fingerprint card to PELSB with your application materials." },
      { title: "Wait for the background check", body: "PELSB sends your card to the Bureau of Criminal Apprehension and cannot issue a license until the results come back. The 30-day processing time begins once PELSB has a complete application, including those results. A flagged check goes to PELSB's Ethics Department, so PELSB urges applicants to be forthcoming and send supporting documents. About 5% of applications need a second card because the first was unreadable." },
    ],
    sections: [
      { heading: "Minnesota's short-term and long-term limits", body: "PELSB: \"A short-term substitute can replace the same teacher-of-record or a vacancy for up to 20 consecutive days,\" which takes a short-call, lifetime, or Tier 1 to Tier 4 license. An emergency short-call substitute may serve in an assignment for no more than 10 consecutive school days. A long-term substitute, filling the same position for more than 20 consecutive days or replacing a teacher on a leave of absence, needs a Tier 1 to Tier 4 license or permission aligned to the assignment, or a lifetime substitute license." },
    ],
    faqs: [
      { q: "Can you substitute teach in Minnesota without a bachelor's degree?", a: "Yes, in limited ways. The emergency short-call license takes an associate's degree plus the district's substitute training, or a high school diploma or GED plus at least one academic year as an Education Support Professional or paraprofessional in the hiring district; it is a joint application with the district, and each assignment is limited to 10 consecutive school days. The CTE short-call license accepts an AA degree, five years of work experience or an approved CTE certificate, for CTE classrooms only. Student teachers who have completed student teaching also qualify for the short-call license." },
      { q: "How much does a Minnesota substitute license cost?", a: "PELSB's substitute teaching page does not list a fee. Check the current application, or ask PELSB, before you apply." },
      { q: "How long does it take to get a Minnesota substitute license?", a: "PELSB's 30-day licensure processing time begins once it receives a complete application, including the results of the fingerprint background check, so send a complete, readable FD-258 card with your application." },
      { q: "Do I need new fingerprints if my school district already fingerprinted me?", a: "Yes. PELSB cannot use earlier fingerprinting for licensure, including a district's, so first-time applicants send a new FD-258 card. If you previously held any Minnesota educator license, even an expired one, you do not need to be fingerprinted again." },
      agencyFaq("Minnesota", "You still need your own PELSB substitute license; PELSB's limits on short-term (20 consecutive days) and emergency short-call (10 consecutive school days) assignments still apply."),
    ],
    sources: [
      { label: "PELSB, Substitute Teaching", url: "https://mn.gov/pelsb/aspiring-educators/sub/" },
      { label: "PELSB, Fingerprint Cards", url: "https://mn.gov/pelsb/aspiring-educators/fingerprint/index.jsp" },
    ],
  },

  // ───────────────────────────── Michigan ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/michigan.md (michigan.gov/mde, legislature.mi.gov, read 2026-12-22).
  // The permit belongs to the school, not the substitute; MDE states no processing time, so the guide states none.
  {
    slug: g("Michigan"),
    state: "Michigan",
    staffingSlug: s("Michigan"),
    metaTitle: "How to Become a Substitute Teacher in Michigan (2026)",
    metaDescription:
      "Michigan's Daily Substitute Permit: 60 college credits or an associate degree, a $45 permit your school requests in MOECS, and a 90-day limit.",
    credential: "Daily Substitute Permit (issued by MDE to the employing school, not to you)",
    minEducation: "60 semester hours of college credit (grade C or better) or an associate degree; bachelor's degree for special education assignments",
    answer:
      "To become a substitute teacher in Michigan without a teaching certificate, you need at least 60 semester hours of college credit with grades of C or better, or an associate degree, and you need to be hired by a school. You do not apply for a substitute permit yourself: the Michigan Department of Education (MDE) issues the Daily Substitute Permit to the employing school or district; the school, or a third-party agency it contracts with, applies in MOECS, and the $45 fee is paid in MOECS as part of that application. The school also runs a Michigan State Police criminal history check and an FBI fingerprint check. On the permit you can stay in one assignment for up to 90 consecutive calendar days, and special education assignments require a bachelor's degree.",
    glance: [
      { label: "Who issues it", value: "Michigan Department of Education (MDE), to the employing school or district" },
      { label: "Credential", value: "Daily Substitute Permit (held by the school, not portable between schools, no paper copy); Full-Year Basic Substitute Permit for full-year placements" },
      { label: "Education", value: "At least 60 semester hours of college credit with grades of C or better, or an associate degree; a bachelor's degree for special education assignments" },
      { label: "Background check", value: "Michigan State Police criminal history check and FBI fingerprint check, requested by the school" },
      { label: "Fee", value: "$45 permit fee, charged once a year on the first permit request for a person; the school applies and pays in MOECS" },
      { label: "Valid for", value: "That school year, to August 31; not renewable, so a new Daily Substitute Permit is needed each school year" },
      { label: "Limit", value: "No more than 90 consecutive calendar days in one assignment, plus any extension the state approves" },
      { label: "Apply at", value: "You apply to a school or agency; the school (or its contracted agency) applies in [MOECS](https://www.michigan.gov/mde/services/ed-serv/moecs)" },
    ],
    steps: [
      { title: "Check that you meet the education minimum", body: "You need at least 60 semester hours of satisfactory credit (grade C or better), from one or more accredited two- or four-year colleges, or an associate degree. Under MCL 380.1233 the 60 hours do not need to come from the same school. For special education assignments, MDE requires at least a bachelor's degree." },
      { title: "Order your official transcripts", body: "For a Daily Substitute Permit the school does not send documents to MDE; it keeps the proof on file for audit. Expect the school or agency to ask for your transcripts so it can verify your credits." },
      { title: "Get hired by a school, district or substitute agency", body: "MDE: \"Educators themselves cannot apply for permits; only the employing school (or contracted third party agency) can apply for permits to employ non-certified/endorsed individuals.\" Michigan law lets a district or intermediate school district contract with an agency to furnish substitutes (MCL 380.1236a)." },
      { title: "Complete the state police and FBI checks", body: "Before you start, the school requests a Michigan State Police criminal history check and an FBI criminal records check based on your fingerprints (MCL 380.1230 and 380.1230a). As a substitute applicant you can agree in writing to let districts share the results, so another district may use them instead of running new checks." },
      { title: "The school applies for your permit in MOECS", body: "A school user applies in the [Michigan Online Educator Certification System](https://www.michigan.gov/mde/services/ed-serv/moecs) and pays the $45 fee. MDE: \"The permit is not valid until it reaches the approved status. This includes the payment process.\" You can confirm an issued permit on MDE's [public credential search](https://mdoe.state.mi.us/MOECS/PublicCredentialSearch.aspx)." },
    ],
    sections: [
      { heading: "Michigan's 90-day limit and longer assignments", body: "A Daily Substitute Permit is for intermittent assignments while the regular teacher is temporarily absent, and it \"is valid for no more than 90 consecutive calendar days in the same assignment\" (Mich. Admin. Code R 390.1142). The school can ask the state for one 90-day extension if you have had a formal satisfactory observation and been assigned a mentor teacher, and the State Superintendent may grant one further emergency extension. Extensions are not available for special education assignments. For a full-year placement, a school can move you to a Full-Year Basic Substitute Permit, which needs the same 60 hours or associate degree, a major, minor, 20 credit hours or a passing test in core subjects, and a mentor; it can be renewed up to three times: the first renewal needs enrollment in a state-approved teacher preparation program, and later renewals need progress in it." },
      { heading: "Teaching career and technical education", body: "Michigan law has a separate route for substituting in a career and technical education or industrial technology course: a high school diploma or equivalency, expertise in the field as judged by the board, any professional license the field requires, and at least two years of professional experience in the field in the last 10 years (MCL 380.1233(5)(b))." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Michigan?", a: "At least 60 semester hours of college credit with grades of C or better, or an associate degree; a Michigan State Police criminal history check and an FBI fingerprint check; and a Daily Substitute Permit that your school applies for. Special education assignments require a bachelor's degree." },
      { q: "Do I need a degree to substitute teach in Michigan?", a: "Not a bachelor's degree for most assignments. You need an associate degree or at least 60 semester hours of college credit with grades of C or better. A bachelor's degree is required for special education assignments." },
      { q: "Can I apply for a Michigan substitute permit myself?", a: "No. MDE issues the permit to the employing school or district, and only the school or its contracted third-party agency can apply. The permit is not portable between schools and there is no paper copy; it shows in MOECS and MDE's public credential search." },
      { q: "How much does a Michigan substitute permit cost?", a: "The permit fee is $45, charged once a year for the first permit request for a person; further permits of the same type for that person in the same academic year carry no fee. The school applies and pays in MOECS." },
      { q: "How long can I sub in one Michigan classroom?", a: "Up to 90 consecutive calendar days in the same assignment on a Daily Substitute Permit. The school can request a 90-day extension, and in some cases an emergency extension, but not for special education assignments." },
      agencyFaq("Michigan", "Michigan law lets districts contract with an agency to furnish substitutes, and MDE allows a contracted third-party agency to apply for the Daily Substitute Permit; the agency must run the same State Police and FBI checks a district would (MCL 380.1236a)."),
    ],
    sources: [
      { label: "MDE, Teacher Permits", url: "https://www.michigan.gov/mde/services/ed-serv/ed-cert/permits-placement/permits" },
      { label: "MDE, Daily Substitute Permit as a Transition Plan", url: "https://www.michigan.gov/mde/services/ed-serv/ed-cert/permits-placement/permits/daily-permit-transition" },
      { label: "MDE, Permit Renewals", url: "https://www.michigan.gov/mde/services/ed-serv/ed-cert/permits-placement/permits/renewals" },
      { label: "MDE, Permits: How They Work", url: "https://www.michigan.gov/mde/services/ed-serv/ed-cert/permits-placement/permits/how-they-work" },
      { label: "MDE, Certification and Permit Responsibilities", url: "https://www.michigan.gov/mde/services/ed-serv/resources/new-superintendent-resources/certification-and-permit-responsibilities" },
      { label: "Teacher Certification Code, R 390.1141 and R 390.1142 (PDF)", url: "https://www.michigan.gov/mde/-/media/Project/Websites/mde/educator_services/rules/teacher_cert_code.pdf" },
      { label: "MCL 380.1233", url: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-380-1233" },
      { label: "MCL 380.1230", url: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-380-1230" },
      { label: "MCL 380.1230a", url: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-380-1230a" },
      { label: "MCL 380.1236a", url: "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-380-1236a" },
    ],
  },


  // ───────────────────────────── Texas ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/texas.md (tea.texas.gov, tcss.legis.texas.gov, read 2026-12-22).
  // No fingerprint fee is stated for substitutes on TEA's pages, so the guide states none.
  {
    slug: g("Texas"),
    state: "Texas",
    staffingSlug: s("Texas"),
    metaTitle: "How to Become a Substitute Teacher in Texas (2026)",
    metaDescription:
      "Texas has no state sub certificate: districts set the rules, every sub passes a TEA fingerprint check, and 30+ day vacancies need an emergency permit.",
    credential: "No state substitute certificate; districts and charters set qualifications",
    minEducation: "No state minimum for day-to-day subs; a bachelor's degree for an emergency permit",
    answer:
      "Texas has no state substitute teacher certificate. Each school district or open-enrollment charter school sets its own substitute requirements: under state rules, a district that employs an uncertified substitute \"must ensure the individual has the appropriate knowledge and skills to serve in the assignment.\" What the state does require is a national fingerprint-based criminal history check for every district and charter substitute, run through the Texas Education Agency (TEA) and IdentoGO and finished before your first day, plus a Do Not Hire Registry check by the school. If you are filling a vacant position for more than 30 consecutive instructional days, the district has to put you on an emergency permit, which takes a bachelor's degree (trade and industrial education assignments accept specified work experience instead).",
    glance: [
      { label: "Who sets the rules", value: "Each school district or charter school (19 TAC §231.1(e))" },
      { label: "Credential", value: "None for substitutes at state level" },
      { label: "Education", value: "No state minimum; districts set their own. Emergency permit: bachelor's degree and age 18 (specified work experience instead for trade and industrial education)" },
      { label: "Background check", value: "National fingerprint check through TEA and IdentoGO (Tex. Educ. Code §22.0836), plus the school's Do Not Hire Registry check" },
      { label: "Fees", value: "No state fee listed; your district may require you to pay the fingerprint fees (§22.0836(f))" },
      { label: "Timing", value: "TEA: fingerprint results usually within 5 to 7 days of the appointment" },
      { label: "Apply at", value: "A school district, charter school or a staffing agency it uses" },
    ],
    steps: [
      { title: "Check the district's requirements", body: "Texas leaves substitute qualifications to each district and charter school, so degree, training and age requirements differ from one ISD to the next. 19 TAC §231.1(e): \"If a school district must employ a substitute teacher who is not certified, the district must ensure the individual has the appropriate knowledge and skills to serve in the assignment.\"" },
      { title: "Apply to the district, a charter school or an agency", body: "Apply directly or through a staffing agency the school uses. TEA's rules cover agency substitutes by name: \"LEE FAST cannot be used for substitute teachers employed through staffing agencies; these individuals must be fingerprinted through TEA.\"" },
      { title: "Get fingerprinted through IdentoGO", body: "The school uploads your information to TEA, which pre-enrolls you with IdentoGO; IdentoGO then emails you a link to schedule your fingerprint appointment. TEA says results usually arrive within 5 to 7 days of the appointment. Texas law lets the district require you to pay the fingerprint fees (Tex. Educ. Code §22.0836(f))." },
      { title: "Clear the checks before your first day", body: "TEA: \"individuals who are required to be fingerprinted must complete the required fingerprint-based background check before beginning work.\" The school also checks TEA's Do Not Hire Registry; anyone marked \"Not Eligible for Hire\" there cannot be hired, and people on the DPS sex offender registry or convicted of a Title V felony against a minor cannot work in schools." },
      { title: "Know when a long assignment needs a permit", body: "If you fill a vacant position as teacher of record, or for more than 30 consecutive instructional days, the district must apply for an emergency permit within 45 instructional days. You need a bachelor's degree or higher from an accredited institution and must be at least 18 (19 TAC §230.75)." },
    ],
    sections: [
      { heading: "Long-term substitute assignments in Texas", body: "An emergency permit is valid for the rest of the school year, only in the district that requested it, and may not exceed one school year in the same assignment (19 TAC §230.73). The district does not need one when an uncertified substitute covers a certified teacher who will be out more than 30 consecutive instructional days for documented health reasons and plans to return (19 TAC §230.71(i)). Either way, a district that keeps an uncertified teacher in the same classroom for more than 30 consecutive instructional days must send written notice to each student's parent or guardian (Tex. Educ. Code §21.057)." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Texas?", a: "There is no state substitute certificate. Each district or charter school sets its own requirements, and state law requires a national fingerprint-based background check through TEA before you start, plus the school's Do Not Hire Registry check." },
      { q: "Do I need a degree to be a substitute teacher in Texas?", a: "Not under state rules for day-to-day substitute work; the district decides, and many set their own minimum. You do need a bachelor's degree if a long assignment in a vacant position requires an emergency permit." },
      { q: "Do I need a substitute teaching certificate in Texas?", a: "No. Texas does not issue one. Districts that hire uncertified substitutes must make sure they have the knowledge and skills for the assignment and keep a list of their substitutes on file (19 TAC §231.1(e))." },
      { q: "How long does the Texas substitute background check take?", a: "TEA says fingerprint results usually reach it within 5 to 7 days of your IdentoGO appointment. You cannot start work until the check is complete." },
      agencyFaq("Texas", "TEA's fingerprinting rules name substitutes employed through staffing agencies: they are fingerprinted through TEA."),
    ],
    sources: [
      { label: "19 TAC Chapter 231, Subchapter A (§231.1)", url: "https://tea.texas.gov/laws-and-rules/sbec-rules-tac/sbec-tac-currently-effect/ch231a.pdf" },
      { label: "TEA, Fingerprinting and Do Not Hire Registry Requirements", url: "https://tea.texas.gov/educators/investigations/fingerprinting/fingerprinting-and-do-not-hire-registry-requirements" },
      { label: "TEA, Fingerprinting Process for School Districts and Charter Schools (PDF)", url: "https://tea.texas.gov/educators/investigations/fingerprinting/fp-process-guide.pdf" },
      { label: "Tex. Educ. Code ch. 22 (§22.0836)", url: "https://tcss.legis.texas.gov/resources/ED/htm/ED.22.htm" },
      { label: "Tex. Educ. Code ch. 21 (§21.057)", url: "https://tcss.legis.texas.gov/resources/ED/htm/ED.21.htm" },
      { label: "19 TAC Chapter 230, Subchapter F, Permits", url: "https://tea.texas.gov/laws-and-rules/sbec-rules-tac/sbec-tac-currently-effect/ch230f.pdf" },
      { label: "TEA, A Guide to Emergency Permits for Districts and Charter Schools (PDF)", url: "https://tea.texas.gov/educators/certification/emergency-permits-guide-0.pdf" },
    ],
  },


  // ───────────────────────────── Delaware ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/delaware.md (delcode.delaware.gov and regulations.delaware.gov, read 2026-12-22; education.delaware.gov returned 403).
  {
    slug: g("Delaware"),
    state: "Delaware",
    staffingSlug: s("Delaware"),
    metaTitle: "How to Become a Substitute Teacher in Delaware (2026)",
    metaDescription:
      "Delaware short-term subs need no permit, just SBI/FBI fingerprints and a Child Protection Registry check; 12+ weeks needs a Long-Term Substitute Permit.",
    credential: "No permit for subs under 12 consecutive weeks in one school; Long-Term Substitute Permit for 12+ weeks",
    minEducation: "No state minimum for short-term subs; high school diploma or equivalent for the Long-Term Substitute Permit",
    answer:
      "Delaware does not require a state license or permit for a substitute teacher serving less than 12 consecutive weeks in one school (14 Del. C. § 1204). School districts and charter schools hire substitutes and set their own qualifications. Every substitute still needs Delaware's criminal background check: fingerprints for a Delaware and national check by the State Bureau of Identification (SBI) and the FBI, plus a Child Protection Registry check by the Department of Services for Children, Youth and Their Families (DSCYF). Since August 1, 2026, a long-term substitute who works 12 or more consecutive weeks in one public school needs a Long-Term Substitute Permit from the Delaware Department of Education, unless they already hold a Delaware educator license or another license or permit under Title 24. The permit requires a high school diploma or equivalent, or an associate's degree or higher, and lasts five years.",
    glance: [
      { label: "Who sets the rules", value: "Districts and charter schools hire; Delaware Department of Education issues the Long-Term Substitute Permit (14 DE Admin. Code 1523)" },
      { label: "Credential", value: "None for subs serving less than 12 consecutive weeks in one school; Long-Term Substitute Permit for 12+ consecutive weeks" },
      { label: "Education", value: "No state minimum for short-term subs. Long-Term Substitute Permit: high school diploma or state-approved equivalent, or an associate's degree or higher" },
      { label: "Background check", value: "SBI and FBI fingerprints, plus a DSCYF Child Protection Registry check (31 Del. C. § 309)" },
      { label: "Who pays", value: "You pay the background check costs unless the school chooses to (14 DE Admin. Code 745); the rules set no dollar amount" },
      { label: "Valid for", value: "Background check: 12 months, or longer if you stay continuously employed. Long-Term Substitute Permit: 5 years, renewable" },
      { label: "Apply at", value: "A district, charter school or agency; fingerprints at a Delaware State Police troop or a school-arranged appointment" },
    ],
    steps: [
      { title: "Apply to a district, charter school or agency", body: "Delaware districts and charter schools set their own substitute qualifications, so check each school's posting." },
      { title: "Get fingerprinted for the SBI and FBI check", body: "Once a school tells you that you are a final candidate, go to SBI staff at a Delaware State Police troop that processes school background checks, or to an on-site appointment the school arranges. Some schools ask for the check earlier. The SBI gives you a Verification Form of Processing to show the school." },
      { title: "Send the results and sign the release", body: "The original check goes to one public school, and the SBI sends you an original of the same information. You sign a Release for Criminal Background Check Information form so that school can confirm the check to other Delaware public schools you apply to." },
      { title: "Clear the Child Protection Registry check", body: "DSCYF searches the Child Protection Registry as part of the same background check (31 Del. C. § 309)." },
      { title: "For a long-term assignment, apply for the Long-Term Substitute Permit", body: "If you will work 12 or more consecutive weeks in one public school and hold no Delaware educator license, apply to the Delaware Department of Education with a completed application, disclosure of any criminal convictions, and official transcripts from your highest level of education. Transcripts must come electronically from your employer or your high school, or as sealed paper transcripts; copies are not accepted. If documents are missing 90 days after you apply, the Department may close the application." },
    ],
    sections: [
      { heading: "How long a Delaware background check lasts", body: "A check is valid for 12 months (14 DE Admin. Code 745). A substitute who worked 45 days in the prior school year, in any combination of Delaware public schools, counts as continuously employed and does not need a new check. A check from another state can be accepted if it was run in the last 12 months, includes a federal check, is sent directly to a Delaware public school, and comes with a verification from your recent employer." },
      { heading: "When the 12-week clock counts", body: "Under the Long-Term Substitute Permit rule, consecutive weeks means working, or expecting to work, every student day in a row, and they count only if you are employed full time by a district or charter school, or hired for a position expected to last at least 12 weeks. The permit lasts five years and can be renewed for additional five-year periods; holders must keep their contact details current in the Delaware Educator Data System (DEEDS)." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Delaware?", a: "For assignments under 12 consecutive weeks in one school, Delaware sets no license or degree requirement; you need the SBI and FBI fingerprint check and the Child Protection Registry check, and the district or charter school sets any other qualifications. For 12 or more consecutive weeks in one school, you also need a Long-Term Substitute Permit unless you hold a Delaware educator license." },
      { q: "Do I need a degree to substitute teach in Delaware?", a: "Not under state rules. Districts and charter schools may ask for one. The Long-Term Substitute Permit needs a high school diploma or equivalent, or an associate's degree or higher." },
      { q: "Does Delaware have a substitute teacher license?", a: "No license for short-term subs: Delaware law exempts a substitute serving less than 12 consecutive weeks in one school. Since August 1, 2026, long-term substitutes need the Long-Term Substitute Permit." },
      { q: "Who pays for the Delaware background check?", a: "You do, unless the school chooses to pay. Delaware's rule says the costs are paid by the person seeking the position and lets public schools use non-state funds to cover them." },
      agencyFaq("Delaware", "Delaware's background check rule covers contractors in public schools, and the state's Contractor Permit rule says substitutes who work for a contracting agency are not issued a Contractor Permit but may need a Long-Term Substitute Permit."),
    ],
    sources: [
      { label: "14 Del. C. §§ 1202 and 1204", url: "https://delcode.delaware.gov/title14/c012/sc01/index.html" },
      { label: "14 DE Admin. Code 1523, Long-Term Substitute Permit", url: "https://regulations.delaware.gov/AdminCode/title14/1523" },
      { label: "14 DE Admin. Code 745, Criminal Background Check for Public School Related Employment", url: "https://regulations.delaware.gov/AdminCode/title14/745" },
      { label: "14 DE Admin. Code 1526, Contractor Permit", url: "https://regulations.delaware.gov/AdminCode/title14/1526" },
      { label: "31 Del. C. § 309, Background checks for child-serving entities", url: "https://delcode.delaware.gov/title31/c003/sc01/index.html" },
    ],
  },


  // ───────────────────────────── Louisiana ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/louisiana.md (legis.la.gov, BESE Bulletins 741 and 746 via doa.la.gov, read 2026-12-22).
  // BESE's bulletins set no education minimum for substitutes, so the guide names none; fees and timing are not stated anywhere official.
  {
    slug: g("Louisiana"),
    state: "Louisiana",
    staffingSlug: s("Louisiana"),
    metaTitle: "How to Become a Substitute Teacher in Louisiana (2026)",
    metaDescription:
      "Louisiana has no state substitute certificate: school systems hire, and state law requires fingerprints, a DCFS registry check and a signed disclosure.",
    credential: "No state substitute certificate; school systems hire",
    minEducation: "No state minimum in BESE rules; set by the hiring school system",
    answer:
      "Louisiana has no state substitute teaching certificate. BESE's certification rules (Bulletin 746) list none, and the teaching authorization, a credential that only showed a cleared criminal background check, stopped being issued on June 14, 2023. You apply to a school system, such as a parish or city school board, a charter school or a nonpublic school, and it sets its own requirements. The state rules for substitutes are about screening: your fingerprints go to the Louisiana Bureau of Criminal Identification and Information before you start (unless you already hold a BESE or Department of Education teaching credential), you cannot be hired with a conviction for a crime listed in R.S. 15:587.1(C) or a listing on the DCFS state central registry on or after August 1, 2018, and you sign a disclosure statement about any past misconduct with students.",
    glance: [
      { label: "Who sets the rules", value: "The hiring school system, within La. R.S. 17:15 and BESE Bulletin 741" },
      { label: "Credential", value: "None for substitutes at state level; teaching authorizations ended June 14, 2023" },
      { label: "Education", value: "No state minimum in BESE rules; the school system sets its own" },
      { label: "Background check", value: "Fingerprints to the Louisiana Bureau of Criminal Identification and Information before employment; R.S. 15:587.1(C) crimes and the DCFS state central registry bar hiring" },
      { label: "Disclosure", value: "A signed DCFS and prior-employer disclosure and release statement before hire (Bulletin 741 §502)" },
      { label: "Apply at", value: "A parish or city school system, charter school, nonpublic school, or a provider it contracts with" },
    ],
    steps: [
      { title: "Apply to a school system", body: "Apply to the parish or city school system, charter school or nonpublic school where you want to sub, or to a provider it contracts with, and ask for its substitute requirements. BESE's certification bulletin has no substitute certificate, so education and training requirements come from the school system." },
      { title: "Submit your fingerprints", body: "Each local school board's background-check regulation must include \"the procedure for the submission of a person's fingerprints in a form acceptable to the Louisiana Bureau of Criminal Identification and Information prior to employment of the person\" (R.S. 17:15). You also sign a statement letting that information be released. If you already hold a teaching credential or authorization from BESE or the Department of Education, R.S. 17:15 does not require a new criminal background check unless it was denied, suspended or revoked." },
      { title: "Sign the disclosure and release statement", body: "Before hiring, the school system has you sign a statement allowing DCFS and your current or previous school employers to disclose any instances of sexual misconduct with students. Bulletin 741: \"An applicant who does not sign the disclosure and release statement cannot be hired.\"" },
      { title: "Clear Louisiana's hiring bars", body: "A school may not knowingly hire a substitute teacher who has been convicted of, or pled nolo contendere to, a crime listed in R.S. 15:587.1(C), even if adjudication was withheld or a pardon or expungement was granted; who is recorded on the DCFS state central registry on or after August 1, 2018; who submitted fraudulent documentation for a Louisiana teaching certificate or authorization; or who facilitated cheating on a state assessment (R.S. 17:15)." },
    ],
    sections: [
      { heading: "Your reporting duties as a Louisiana substitute", body: "Once you are working, you must report a final conviction or a plea of guilty or nolo contendere to any criminal offense other than a traffic offense, and any DCFS state central registry recordation on or after August 1, 2025, to your employer and the Department of Education within two business days. Bulletin 741 also requires school employees, substitute teachers included, to report an arrest for a crime listed in R.S. 15:587.1, any other sexual offense affecting minors, or a justified child abuse or neglect complaint on file in the central registry within 24 hours. A substitute teacher who fails to report a felony conviction or plea, or a registry recordation, faces a fine of up to $1,000, up to one year in prison, or both (R.S. 17:15)." },
      { heading: "Resident teachers", body: "If you hold a resident teacher certificate, Bulletin 746 lets you serve as a substitute teacher in your residency school system, as long as it does not get in the way of your residency." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Louisiana?", a: "There is no state substitute certificate. The school system that hires you sets its own requirements, and state law requires fingerprints submitted to the Louisiana Bureau of Criminal Identification and Information before you start, a clean record against the R.S. 15:587.1(C) crimes and the DCFS state central registry, and a signed disclosure and release statement." },
      { q: "Do I need a teaching certificate to substitute in Louisiana?", a: "No. Louisiana does not issue a substitute certificate, and the teaching authorization that once showed a cleared background check has not been issued since June 14, 2023." },
      { q: "Do I need a college degree to substitute in Louisiana?", a: "BESE's rules set no education minimum for substitutes. Each school system decides, so check the requirements of the system you apply to." },
      agencyFaq("Louisiana", "Louisiana law treats people a contractor provides to a school for student services as hired by the school system, so the same fingerprint and registry rules apply."),
    ],
    sources: [
      { label: "La. R.S. 17:15, Criminal history review", url: "https://legis.la.gov/legis/Law.aspx?d=79855" },
      { label: "LAC 28:CXV, Bulletin 741, Louisiana Handbook for School Administrators (§§501-502)", url: "https://www.doa.la.gov/media/d0vfr3jj/28v115.docx" },
      { label: "LAC 28:CXXXI, Bulletin 746, Louisiana Standards for State Certification of School Personnel (§§535-536)", url: "https://www.doa.la.gov/media/ebbnvnr2/28v131.docx" },
    ],
  },


  // ───────────────────────────── Washington, DC ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/washington-dc.md (dcps.dc.gov, joindcps.dc.gov, osse.dc.gov, code.dccouncil.gov, read 2026-12-22).
  {
    slug: "how-to-become-a-substitute-teacher-washington-dc",
    state: "Washington, DC",
    staffingSlug: "substitute-teacher-staffing-washington-dc",
    metaTitle: "How to Become a Substitute Teacher in Washington, DC (2026)",
    metaDescription:
      "DC has no substitute license. DCPS asks for 60+ college credits and 1-2 years of classroom experience, plus a free background clearance. Every step here.",
    credential: "No OSSE substitute license; DCPS and each charter school set requirements",
    minEducation: "DCPS: 60+ college credit hours (in lieu of a degree) and 1-2 years of classroom experience; charters set their own",
    answer:
      "Washington, DC does not license substitute teachers. DC Public Schools (DCPS) states that the Office of the State Superintendent of Education (OSSE) stopped issuing substitute teacher licenses in March 2016, and OSSE's credentialing pages list no substitute credential. You qualify with the school system that hires you. DCPS asks substitute applicants for at least 60 college credit hours, in lieu of a conferred degree, and 1 to 2 years of experience working with students in a classroom, plus authorization to work in the U.S. Candidates DCPS selects complete a clearance with fingerprinting and a sex offender registry check, a TB risk assessment and a drug test; DCPS says the background check is free and the clearance lasts two years. Each public charter school sets its own requirements, and DC law requires every school system and its contracted providers to run background and employment history checks before anyone works with students.",
    glance: [
      { label: "Who sets the rules", value: "The hiring school system: DCPS or the public charter school (each charter is its own local education agency)" },
      { label: "Credential", value: "None; OSSE stopped issuing substitute licenses in March 2016" },
      { label: "Education (DCPS)", value: "60 or more college credit hours in lieu of a conferred degree, and 1-2 years of classroom experience with students (early childhood classroom for ECE subs)" },
      { label: "Background check (DCPS)", value: "Fingerprinting and a sex offender registry check, plus a TB risk assessment and drug test" },
      { label: "Fee", value: "DCPS: \"there is no cost associated with obtaining a background check\"" },
      { label: "Valid for", value: "DCPS clearance: two years from the date on your clearance letter" },
      { label: "Apply at", value: "[DCPS Substitute Teachers](https://dcps.dc.gov/page/dcps-substitute-teachers), or a charter school directly" },
    ],
    steps: [
      { title: "Choose DCPS or a charter school", body: "DCPS hires substitutes into three positions: Substitute Teacher K-12 (any DCPS school, grades K-12), Substitute Teacher Early Childhood Education (pre-K 3 and pre-K 4 first), and School Building Substitute (full time at one school). Public charter schools hire on their own terms." },
      { title: "Apply for a DCPS substitute position", body: "Apply through the position links on the [DCPS substitute teachers page](https://dcps.dc.gov/page/dcps-substitute-teachers). A current DCPS principal can also recommend you through Principal's Choice, which skips the interview stage. DCPS's page says the School Building Substitute application is closed for School Year 26-27, except through Principal's Choice." },
      { title: "Record your interview and mock lesson", body: "DCPS candidates submit a one-way recorded interview on VidCruiter that includes teaching a mock lesson. DCPS reviews completed interviews within 3 weeks." },
      { title: "Complete onboarding and clearance", body: "Once selected, submit the DCPS Prospective Employee Clearance Application (it includes a TB risk assessment), complete fingerprinting and the sex offender registry check, and take a drug test. Upload Form I-9 (Section 1), identity and work authorization documents, and a transcript showing at least 60 completed college credits; transcripts from outside the U.S. must be evaluated." },
      { title: "Accept your offer and register for assignments", body: "After clearance, DCPS sends an offer letter. K-12 and early childhood subs then register in SmartFind Express to view and accept jobs; school building subs get their assignments from the school." },
    ],
    sections: [
      { heading: "Staying active in the DCPS pool", body: "DCPS K-12 and early childhood substitutes must work 2 full-day or 4 half-day assignments a month to stay in the pool. Those who don't are separated and must reapply. Your DCPS clearance expires two years from the date on your clearance letter." },
      { heading: "Charter schools and contractors", body: "Under D.C. Code § 38-951.03, a school system or its contracted service provider may not hire or contract anyone for a position with direct interaction with students until it has collected contact information for the applicant's current employer and any employers in the preceding 20 years where the work involved children, plus a character reference; run a criminal background check; checked with former employers from the past 7 years or the last 3 employers, whichever is longer; and reviewed the National Sex Offender Public Registry and the NASDTEC Clearinghouse." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Washington, DC?", a: "There is no DC substitute license. DCPS asks for at least 60 college credit hours in lieu of a degree, 1 to 2 years of classroom experience with students, U.S. work authorization, and a cleared background check. Charter schools set their own requirements." },
      { q: "Do I need a degree to substitute teach in DC?", a: "Not for DCPS under its current substitute hiring page, which sets a minimum of 60 completed college credit hours in lieu of a conferred degree, along with 1 to 2 years of classroom experience. An older DCPS FAQ still says a bachelor's degree, so check the posting you apply to. Charter schools may ask for more." },
      { q: "Do I need a license to substitute in DC?", a: "No. DCPS states that OSSE stopped issuing substitute teacher licenses in March 2016." },
      { q: "How much does the DCPS background check cost?", a: "Nothing. DCPS says there is no cost for its background check, and the clearance is valid for two years." },
      agencyFaq("Washington, DC", "DC law applies its hiring checks to a school's contracted service providers, and DCPS requires contractors to complete its clearance before working with students."),
    ],
    sources: [
      { label: "DCPS, Substitute Teachers", url: "https://dcps.dc.gov/page/dcps-substitute-teachers" },
      { label: "DCPS, Do I need a license to be a substitute teacher?", url: "https://joindcps.dc.gov/faq/do-i-need-license-be-substitute-teacher" },
      { label: "DCPS, Fingerprinting, Background Check and ID Badge Requirements", url: "https://dcps.dc.gov/page/dcps-fingerprinting-background-check-and-id-badge-processes-and-requirements" },
      { label: "D.C. Code § 38-951.03", url: "https://code.dccouncil.gov/us/dc/council/code/sections/38-951.03" },
      { label: "OSSE, Educator Credentialing and Certification", url: "https://osse.dc.gov/ed-credentials" },
    ],
  },


  // ───────────────────────────── Pennsylvania ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/pennsylvania.md (pa.gov PDE and DHS pages, read 2026-12-22; CSPG 13 modified September 2026).
  {
    slug: g("Pennsylvania"),
    state: "Pennsylvania",
    staffingSlug: s("Pennsylvania"),
    metaTitle: "How to Become a Substitute Teacher in Pennsylvania (2026)",
    metaDescription:
      "Pennsylvania subs need a certificate, or a bachelor's degree and a school-requested Type 06 permit ($5), plus Act 34, 151 and 114 clearances. Steps here.",
    credential: "PA or out-of-state teaching certificate, or a Type 06 Day-to-Day Substitute emergency permit requested by the school (Type 04 for long-term)",
    minEducation: "Bachelor's degree (or foreign equivalency) for an emergency permit",
    answer:
      "To substitute in a Pennsylvania public school you need either a Pennsylvania or out-of-state teaching certificate, or a bachelor's degree. Without a certificate, the school that hires you requests an emergency permit from the Pennsylvania Department of Education (PDE): a Type 06 Day-to-Day Substitute permit ($5), or a Type 04 Long-Term Substitute permit ($100) when one assignment will run past 20 consecutive days. You start the request in PDE's TIMS system at the school's request, and the school picks the permit and decides who pays. Every substitute also needs three background clearances, each no more than five years old at hire: the Pennsylvania State Police criminal history (Act 34), the Department of Human Services child abuse clearance (Act 151) and an FBI fingerprint check (Act 114).",
    glance: [
      { label: "Who issues it", value: "PDE, at the request of the hiring school; the hiring district sets pay and assignments" },
      { label: "Credential", value: "Certificate, or emergency permit: Type 06 Day-to-Day Substitute; Type 04 Long-Term Substitute for one assignment over 20 consecutive days" },
      { label: "Education", value: "Bachelor's or higher degree (or foreign equivalency); U.S. citizenship or legal authorization to work in the U.S." },
      { label: "Clearances", value: "Act 34 State Police (PATCH), Act 151 child abuse (DHS), Act 114 FBI fingerprints; no more than 5 years old at hire" },
      { label: "Fees", value: "Type 06 permit $5, Type 04 permit $100 (the school decides who pays); State Police check $22, child abuse clearance $13, FBI fingerprints $27.95" },
      { label: "Valid for", value: "Day-to-day permit: one school year (first day of the month issued through the last day of summer school); a district can request unlimited reissuances" },
      { label: "Apply at", value: "A district or school first, then [TIMS](https://www.pa.gov/agencies/education/programs-and-services/educators/certification) at the school's request" },
    ],
    steps: [
      { title: "Contact the district where you want to sub", body: "PDE: \"The hiring district completes the hiring process, including setting the compensation rate and designating assignments.\" Private schools hire substitutes too and may set different requirements." },
      { title: "Get your three clearances", body: "Request the State Police criminal history online through [PATCH](https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/pennsylvania-access-to-criminal-history-patch) ($22; PDE says \"No Record\" certificates come back immediately about 80% of the time). Apply for the child abuse clearance online through DHS's CWIS portal ($13). For the FBI check, register at [IdentoGO](https://uenroll.identogo.com) with the right PDE service code (1KG6XN for school districts, 1KG6Q9 for charter schools, 1KG6S7 for intermediate units), pay $27.95 and give your UEID number to the school." },
      { title: "Start the permit request in TIMS", body: "If you are not certified, create a Keystone Login, sign in to TIMS and initiate the emergency permit request, choosing the school you have been in contact with. Note your 7-digit PPID, which schools and PDE use for your account." },
      { title: "The school chooses the permit and payment", body: "The school selects the permit type (Type 06 for day-to-day work) and the payment method, then submits it to PDE. Transcripts are not sent to PDE for a Type 06 permit unless PDE picks it for audit, but the school keeps your official bachelor's transcript on file." },
      { title: "Sub within the permit's limits", body: "On a Type 06 permit you can cover one teacher for up to 20 days; past that, the school needs a Type 04 permit. PDE says the 20-day limit is not cumulative, and you can sub for more than one teacher during the year." },
    ],
    sections: [
      { heading: "Long-term substitute assignments", body: "A school may request a Type 04 permit ($100) for a temporary position that will exceed 20 consecutive days when it does not expect to fill the position permanently, such as a medical or maternity leave. It can be reissued one time for the same person in the same subject area per school system. Permits are issued to the school system, not to you, so subbing in several districts can mean several permits. If you stay in the assignment more than 45 days, the school must include you in its induction program (22 Pa. Code 49.16)." },
      { heading: "Other ways to substitute in Pennsylvania", body: "Certified teachers can sub on a day-to-day permit the school issues locally. Educators with an inactive Pennsylvania certificate can sub up to 180 days a school year in their certificate area(s) without a permit; outside it they need a Type 06 permit. Students enrolled in a Pennsylvania educator preparation program with at least 60 semester hours can sub up to 10 days for one teacher and 20 days a year (Act 86 of 2016). Under Act 20 of 2026, a school can request a Type 09 Classroom Monitor permit for someone at least 25 with 60 semester hours from a regionally accredited Pennsylvania college, or three years as a paraprofessional and a current paraprofessional job, plus clearances and classroom management training at an intermediate unit; monitors deliver planned assignments, cannot plan lessons or grade, and are limited to 20 days in one assignment a year." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Pennsylvania?", a: "A teaching certificate, or a bachelor's degree plus an emergency permit the school requests from PDE; U.S. citizenship or legal authorization to work; and Act 34, Act 151 and Act 114 clearances no more than five years old at hire." },
      { q: "Do I need a degree to substitute teach in Pennsylvania?", a: "Yes, for a day-to-day emergency permit you need a bachelor's degree. The exceptions are narrow: education students with 60 semester hours (Act 86) and the Type 09 Classroom Monitor permit under Act 20 of 2026, which is a non-teaching role." },
      { q: "How much does it cost to become a substitute in Pennsylvania?", a: "PDE lists $5 for a Type 06 day-to-day permit and $100 for a Type 04 long-term permit; the school decides who pays and may add its own fees. The clearances cost $22 (State Police), $13 (child abuse) and $27.95 (FBI fingerprints)." },
      { q: "How long is a Pennsylvania substitute permit valid?", a: "A day-to-day emergency permit is valid for one school year, from the first day of the month it is issued through the last day of summer school, and the district can request unlimited reissuances." },
      agencyFaq("Pennsylvania", "PDE says the school is responsible for requesting emergency permits for substitutes provided by private agencies or contractors, and PDE applies the Act 114 clearances to independent contractors."),
    ],
    sources: [
      { label: "PDE, Substitute Teaching in Pennsylvania", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/substitute-teaching-in-pennsylvania" },
      { label: "PDE, CSPG 13 Emergency Permits (modified September 2026)", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits" },
      { label: "PDE, Submit an Emergency Permit (TIMS help)", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/help/tims-help/submit-an-emergency-permit" },
      { label: "PDE, Federal Criminal History Record Information (Act 114)", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/background-checks" },
      { label: "PDE, Pennsylvania Access to Criminal History (PATCH)", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/clearances/pennsylvania-access-to-criminal-history-patch" },
      { label: "DHS, Child Abuse History Certification", url: "https://www.pa.gov/agencies/dhs/resources/keep-kids-safe/child-abuse-clearances/pa-child-abuse-history-clearance" },
    ],
  },


  // ───────────────────────────── Illinois ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/illinois.md (isbe.net, ilga.gov, read 2026-12-22).
  // ISBE states no processing time, so the guide states none. Short-term day limit follows ISBE's page (5 days, 15 under a disaster proclamation).
  {
    slug: g("Illinois"),
    state: "Illinois",
    staffingSlug: s("Illinois"),
    metaTitle: "How to Become a Substitute Teacher in Illinois (2026)",
    metaDescription:
      "Illinois' ISBE substitute licenses: bachelor's ($50) or associate's/60 hours for Short-Term ($25), applied for in ELIS, then registered, plus fingerprints.",
    credential: "ISBE Substitute Teaching License or Short-Term Substitute Teaching License",
    minEducation: "Bachelor's degree, or enrollment in an Illinois approved educator preparation program with at least 90 semester hours completed (Substitute); associate degree or 60 semester hours (Short-Term)",
    answer:
      "To become a substitute teacher in Illinois you need a license from the Illinois State Board of Education (ISBE), which you apply for yourself in ELIS, the state's online licensure system. With a bachelor's degree, or enrollment in an Illinois approved educator preparation program with at least 90 semester hours completed, you can get the Substitute Teaching License ($50). With an associate degree or 60 semester hours, you can get the Short-Term Substitute Teaching License ($25), which limits you to five consecutive days per teacher and requires training from the hiring district. Both licenses are valid for five years, must be registered in ELIS before you can work, and the school runs a fingerprint-based Illinois State Police and FBI check when you are hired.",
    glance: [
      { label: "Who issues it", value: "Illinois State Board of Education (ISBE)" },
      { label: "Licenses", value: "Substitute Teaching License; Short-Term Substitute Teaching License (applications accepted through June 30, 2028)" },
      { label: "Education", value: "Substitute: bachelor's degree, or enrolled in an Illinois approved educator preparation program with 90 semester hours. Short-Term: associate degree or 60 semester hours (100-level or higher)" },
      { label: "Background check", value: "Fingerprint-based Illinois State Police and FBI check, plus sex offender and violent offender database checks, through the school district or regional superintendent" },
      { label: "Fees", value: "Application: $50 Substitute, $25 Short-Term. Registration: $10 per year for the Substitute license, free for the Short-Term license" },
      { label: "Valid for", value: "5 years; the Substitute license renews with payment of registration fees" },
      { label: "Day limits", value: "Substitute: 90 consecutive paid school days per licensed teacher in a school year. Short-Term: 5 consecutive paid school days per teacher (15 under a declared disaster)" },
      { label: "Apply at", value: "[ISBE ELIS](https://apps.isbe.net/iwasnet/login.aspx)" },
    ],
    steps: [
      { title: "Pick the license you qualify for", body: "With a bachelor's degree, apply for the Substitute Teaching License. If you are enrolled in an Illinois approved educator preparation program, have recently completed at least 90 semester hours in it, and have a Professional Educator License in pre-completion status in ELIS, you also qualify. With an associate degree or 60 semester hours of 100-level or higher coursework, apply for the Short-Term Substitute Teaching License. If you already hold a valid Professional Educator License, Educator License with Stipulations or paraprofessional license and a bachelor's degree, you can substitute without a separate substitute license." },
      { title: "Create an ELIS account and apply", body: "Create an account in [ELIS](https://apps.isbe.net/iwasnet/login.aspx) and submit the substitute or short-term substitute application. The fee, $50 for the Substitute license or $25 for the Short-Term license, is charged by credit, debit or prepaid card when you finish." },
      { title: "Send official transcripts", body: "A transcript is required for the Substitute license. Your college must send official transcripts directly to transcripts@isbe.net, to ISBE in Springfield, or to your Regional Office of Education or Intermediate Service Center. Transcripts you send yourself count only if they arrive in the college's sealed envelope." },
      { title: "Register your license", body: "Once the license is issued, register it in ELIS. ISBE: \"The license is not valid for employment until these fees are paid.\" Registration is $10 per year for the Substitute license, paid for the license's whole term, and free for the Short-Term license; you register once and can add regions at no cost." },
      { title: "Get hired and clear the background check", body: "When you apply to a district, you authorize a fingerprint-based criminal history check; the Illinois State Police and FBI send the results to the district, which also checks the Statewide Sex Offender Database and the Statewide Murderer and Violent Offender Against Youth Database (105 ILCS 5/10-21.9). If you want to sub in more than one district, a district may have you authorize the check through the regional superintendent. Districts may charge substitute applicants a fee up to the cost of the check." },
      { title: "Short-Term license holders: complete district training", body: "ISBE: \"All districts utilizing short-term substitute teachers must provide the teachers with a training prior to employment.\" You complete the hiring district's training before your first assignment." },
    ],
    sections: [
      { heading: "Illinois' day limits for substitutes", body: "On the Substitute Teaching License you cannot teach more than 90 consecutive paid school days for one licensed teacher in the same school year; a substitute who holds a Professional Educator License or Educator License with Stipulations can go to 120. On the Short-Term license the limit is five consecutive paid school days per teacher, or 15 when the state has a disaster proclamation, and a district may not hire a short-term substitute for an absence of six days or more except under a declared public health disaster. If there is no teacher under contract because of an emergency vacancy, a district can use a substitute for up to 30 calendar days per vacant position, with extensions from the regional office of education. Under 105 ILCS 5/21B-20 the Substitute license day limits do not apply in districts organized under Article 34 of the School Code (Chicago)." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Illinois?", a: "An ISBE substitute license, registered in ELIS, and a fingerprint-based state police and FBI check through the hiring district. The Substitute Teaching License needs a bachelor's degree (or 90 semester hours in an Illinois approved preparation program); the Short-Term Substitute Teaching License needs an associate degree or 60 semester hours plus district training." },
      { q: "Do I need a degree to substitute teach in Illinois?", a: "You need at least an associate degree or 60 semester hours of college coursework for the Short-Term license. The full Substitute Teaching License needs a bachelor's degree, unless you are enrolled in an Illinois approved educator preparation program and have completed 90 semester hours." },
      { q: "How much does an Illinois substitute license cost?", a: "The application fee is $50 for the Substitute Teaching License and $25 for the Short-Term Substitute Teaching License. Registration, required before the license is valid for employment, is $10 per year for the Substitute license and free for the Short-Term license. The hiring district may also charge you up to the cost of the fingerprint check." },
      { q: "How long is an Illinois substitute license good for?", a: "Both licenses are valid for five years. The Substitute license renews with payment of registration fees. ISBE accepts Short-Term license applications through June 30, 2028." },
      agencyFaq("Illinois", "You still need your own ISBE substitute license. Illinois lets districts that cannot find enough substitutes add recruiting firms under an ISBE program; substitutes from a firm meet the same state screening rules and are paid on the same wage scale as the district's own substitutes (105 ILCS 5/2-3.173)."),
    ],
    sources: [
      { label: "ISBE, Substitute Licenses", url: "https://www.isbe.net/Pages/Short-Term-Sub-Teach.aspx" },
      { label: "ISBE, Licensure Application Process", url: "https://www.isbe.net/Pages/Educator-Licensure-Application.aspx" },
      { label: "ISBE, License Registration", url: "https://www.isbe.net/Pages/License-Registration.aspx" },
      { label: "ISBE, Substitute and Paraprofessional License Application Checklist (PDF)", url: "https://www.isbe.net/Documents/Sub-Para-Checklist.pdf" },
      { label: "105 ILCS 5/21B-20", url: "https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K21B-20" },
      { label: "105 ILCS 5/10-21.9", url: "https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K10-21.9" },
      { label: "105 ILCS 5/2-3.173", url: "https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=010500050K2-3.173" },
    ],
  },


  // ───────────────────────────── New Mexico ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/new-mexico.md (web.ped.nm.gov pages and the Superintendent Verification Form, read 2026-12-22).
  // How long the license is valid is deliberately left out: NMPED's page states no term, and 6.63.10 NMAC on srca.nm.gov returned 403 on 2026-12-22.
  {
    slug: g("New Mexico"),
    state: "New Mexico",
    staffingSlug: s("New Mexico"),
    metaTitle: "How to Become a Substitute Teacher in New Mexico (2026)",
    metaDescription:
      "New Mexico's NMPED Substitute License: diploma or GED, age 18 (21 for grades 9-12), a superintendent's verification, IdentoGO prints and a $50 fee.",
    credential: "NMPED Substitute License (Pre K-12)",
    minEducation: "High school diploma or equivalency; age 18 for K-8, 21 to include grades 9-12",
    answer:
      "To become a substitute teacher in New Mexico you need a Substitute License (Pre K-12) from the New Mexico Public Education Department (NMPED), unless you are a licensed teacher working in your own field. You need a high school diploma or equivalency and must be at least 18 to sub in grades K-8, or at least 21 to sub in grades K-12 including high school. A school superintendent or designee signs a verification form confirming that you meet one Group B item, such as NMPED's online Foundations in Substitute Teaching Practices course, or two Group A items, such as 60 semester hours of college credit or a substitute teacher workshop. You also register for a Teacher Licensure fingerprint background check with IdentoGO, then apply in NMPED's Online Licensure Portal and pay a $50 non-refundable fee.",
    glance: [
      { label: "Who issues it", value: "New Mexico Public Education Department (NMPED), Licensure Bureau" },
      { label: "License", value: "Substitute License (Pre K-12), a support provider license that can advance from Level 1 to Level 2" },
      { label: "Education and age", value: "High school diploma or equivalency; 18 for grades K-8, 21 for grades K-12 including 9-12" },
      { label: "Qualifications", value: "Two Group A items (such as 60 college credit hours, a substitute workshop or classroom observation) or one Group B item (the Foundations in Substitute Teaching Practices course, or a current substitute or teaching license)" },
      { label: "Background check", value: "IdentoGO registration for \"Teacher Licensure\" (service code 2BH23R); a school employment background is not accepted; valid 24 months" },
      { label: "Fees", value: "$50 license fee, non-refundable; IdentoGO's fingerprint fee, which NMPED lists as $67 from October 1, 2026" },
      { label: "Apply at", value: "[NMPED Online Licensure Portal](https://licensureapp.ped.state.nm.us/)" },
    ],
    steps: [
      { title: "Check your age and education", body: "You need a high school diploma or high school equivalency. To sub in grades K-8 you must be at least 18; to sub in grades K-12, including high school, at least 21 (6.63.10.8 NMAC, as stated on NMPED's verification form)." },
      { title: "Meet the qualification groups", body: "You need two items from Group A or one from Group B. Group A: on-the-job training as a volunteer assistant to a licensed teacher for at least 3 hours a day for 3 days within 12 months before you start; observing at least 3 hours of teaching at the grade level you will serve; a substitute teacher workshop run by, or acceptable to, the employing district; at least 3 hours of substitute teaching in the past three years in a school accredited or recognized by NMPED; relevant paid work in the past three years; at least 60 semester hours of college credit from a regionally accredited college or university; or completing, or being enrolled in, an approved educator preparation course or program. Group B: NMPED's [Foundations in Substitute Teaching Practices](https://nmped.catalog.instructure.com/courses/foundations-in-substitute-teaching-practices) online course, or a current substitute or standard teaching license from a recognized educator licensure agency." },
      { title: "Get the superintendent's verification form", body: "The superintendent or designee of the district, charter school or private school signs NMPED's Superintendent Verification Form on official letterhead, confirming your age and education and the Group A or B items you meet. Upload documents that prove each item checked." },
      { title: "Register for fingerprints with IdentoGO", body: "Register at [IdentoGO](https://nm.ue.state.identogo.com/ue) with service code 2BH23R, reason \"Teacher Licensure.\" NMPED: \"A SCHOOL EMPLOYMENT BACKGROUND REPORT WILL NOT BE ACCEPTED IN LIEU OF THE REQUIRED TEACHER LICENSURE BACKGROUND.\" You pay IdentoGO's fee when you register; NMPED lists it as $67 from October 1, 2026. A licensure background report is valid for 24 months." },
      { title: "Apply and pay $50", body: "Submit the initial application in the [NMPED Online Licensure Portal](https://licensureapp.ped.state.nm.us/) with the verification form and supporting documents, and pay the $50 fee. NMPED fees are non-refundable, and an application and its fee are valid for one year from the date you submit. Applications missing documents are delayed, and NMPED's licensure staff reply by email, so check your spam folder." },
    ],
    sections: [
      { heading: "Renewing a New Mexico substitute license", body: "A renewal also costs $50 and needs a superintendent's recommendation for support providers on district or charter letterhead. NMPED: \"The earliest you can renew same level license is January of expiring year.\" A substitute can advance to Level 2; there is no Level 3. If your Level 1 license has already expired, you apply for a new initial Level 1 license, and if your background check is 24 months old or more and you hold no other valid license, you complete a new Teacher Licensure background." },
      { heading: "Licensed teachers", body: "If you are a licensed teacher, you do not need a substitute license unless you will teach outside your field." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in New Mexico?", a: "An NMPED Substitute License (Pre K-12): a high school diploma or equivalency, age 18 for grades K-8 or 21 to include grades 9-12, two Group A items or one Group B item verified by a school superintendent, a Teacher Licensure fingerprint check through IdentoGO, and a $50 application fee." },
      { q: "Do I need a college degree to substitute in New Mexico?", a: "No. The minimum is a high school diploma or equivalency. College credit is one way to qualify: 60 semester hours counts as a Group A item, and NMPED's Foundations in Substitute Teaching Practices online course alone meets Group B." },
      { q: "How much does a New Mexico substitute license cost?", a: "The license fee is $50 for an initial or renewal application, and it is non-refundable. The IdentoGO fingerprint fee is separate; NMPED lists it as $67 from October 1, 2026." },
      { q: "Can I use my school district's background check?", a: "No. NMPED requires its own Teacher Licensure background through IdentoGO and does not accept a school employment background report in its place." },
      agencyFaq("New Mexico", "You still need your own NMPED substitute license, and the initial application needs a verification form signed by a school superintendent or designee."),
    ],
    sources: [
      { label: "NMPED, Substitute License (Pre K-12)", url: "https://web.ped.nm.gov/bureaus/licensure/licensure-requirements/substitute-license-pre-k-12/" },
      { label: "NMPED, Superintendent Verification Form for initial Educational Assistant and Substitute licensure (PDF, revised 12/19/2025)", url: "https://web.ped.nm.gov/wp-content/uploads/2025/12/SVF-must-be-reproduced-on-official-letterhead.pdf" },
      { label: "NMPED, Background submission", url: "https://web.ped.nm.gov/bureaus/licensure/background-submission/" },
      { label: "NMPED, Licensure processing fees", url: "https://web.ped.nm.gov/bureaus/licensure/licensure-processing-fees/" },
    ],
  },


  // ───────────────────────────── Montana ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/montana.md (rules.mt.gov, mca.legmt.gov, opi.mt.gov, read 2026-12-22).
  // No fee or processing time for substitutes is stated on the official pages, so the guide states none.
  {
    slug: g("Montana"),
    state: "Montana",
    staffingSlug: s("Montana"),
    metaTitle: "How to Become a Substitute Teacher in Montana (2026)",
    metaDescription:
      "Montana has no substitute license: nonlicensed subs need a diploma or GED, 3 hours of board-approved training and a fingerprint check. 35-day limit.",
    credential: "No state substitute license; districts hire (licensed subs get preference)",
    minEducation: "High school diploma or passing GED score (nonlicensed subs)",
    answer:
      "Montana has no state substitute teacher license. The Board of Public Education's rule, ARM 10.55.716, lets school districts use substitutes who \"need not hold a current license,\" though licensed substitutes get preference. If you are not licensed, you need a high school diploma or a passing score on the GED, at least three hours of training approved by the local school board, and a fingerprint-based background check: you take your fingerprints to a qualified law enforcement agency for the district. A substitute can cover a licensed teacher's position for up to 35 consecutive teaching days; after that, the district puts a licensed teacher under contract or seeks an emergency authorization.",
    glance: [
      { label: "Who sets the rules", value: "Each school district, within ARM 10.55.716" },
      { label: "Credential", value: "None for substitutes at state level; licensed subs get preference" },
      { label: "Education", value: "Nonlicensed subs: high school diploma or passing score on the GED" },
      { label: "Training", value: "At least three hours, approved by the local board of trustees (nonlicensed subs)" },
      { label: "Background check", value: "Fingerprint-based state and federal check; prints taken by a qualified law enforcement agency and submitted to the district" },
      { label: "Day limit", value: "35 consecutive teaching days in an absent licensed teacher's position" },
      { label: "Apply at", value: "A Montana school district (no state application)" },
    ],
    steps: [
      { title: "Apply to a school district", body: "Montana districts hire substitutes directly; there is no state substitute application. If you hold a Montana teaching license, say so: \"preference shall be given to those substitutes who are properly licensed\" (ARM 10.55.716)." },
      { title: "Show your diploma or GED", body: "A nonlicensed substitute \"must have received a high school diploma or have attained a passing score on the general education development assessment.\"" },
      { title: "Get fingerprinted", body: "You present \"a complete set of fingerprints to a qualified law enforcement agency to be submitted to the school district.\" The district may not employ you until state and federal authorities report the results, or until it has done a reference check on you. Montana law also requires a district's student protection policy to clear anyone, whatever their employment status, through a fingerprint-based national check before unsupervised contact with students (MCA 20-3-323)." },
      { title: "Complete at least three hours of training", body: "Every nonlicensed substitute completes \"a minimum of three hours of training, as approved by the local board of trustees.\" Ask your district which training it approves." },
      { title: "Take assignments within the 35-day line", body: "You can cover an absent licensed teacher's position for up to 35 consecutive teaching days. Past that, a licensed substitute may be put under contract, or the district places a licensed teacher under contract." },
    ],
    sections: [
      { heading: "After 35 days: contracts and emergency authorizations", body: "If a teacher's absence runs past 35 consecutive teaching days, \"the substitute may be placed under contract if licensed or the local board of trustees shall place a licensed teacher under contract.\" If the board declares in writing to the Superintendent of Public Instruction that no licensed teacher is available, the district pursues an emergency authorization of employment, which is valid for the school fiscal year named on it (MCA 20-4-111). OPI says 2026-27 emergency authorization applications open July 27, 2026; the district, not the substitute, requests it." },
      { heading: "Convictions the district weighs", body: "A district reviews the fingerprint results under Montana law, and a conviction \"may be considered by the district as grounds for removal from the classroom if the conviction was for a sexual offense, theft, or any other crime meeting the criteria of Title 37, chapter 1, part 2, MCA\" (ARM 10.55.716)." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Montana?", a: "For a nonlicensed substitute: a high school diploma or passing GED score, at least three hours of training approved by the local school board, and a fingerprint-based background check through the district. Licensed substitutes get preference, and a substitute can cover one licensed teacher's position for up to 35 consecutive teaching days." },
      { q: "Do I need a degree or a license to substitute in Montana?", a: "No. ARM 10.55.716 says substitutes \"need not hold a current license,\" and the state minimum for nonlicensed substitutes is a high school diploma or a passing GED score. Ask your district about its own requirements." },
      { q: "Does Montana have a substitute teaching certificate?", a: "No. OPI's Educator Licensure page lists no substitute license; districts hire substitutes under the Board of Public Education's rule." },
      agencyFaq("Montana", "Montana law requires every individual, regardless of employment status with the district, to have completed a fingerprint-based national check, or to have submitted their fingerprint information and had the results reviewed by the district, before unsupervised contact with students (MCA 20-3-323)."),
    ],
    sources: [
      { label: "ARM 10.55.716 (substitute teachers)", url: "https://rules.mt.gov/policy-library-documents/application/pdf/8502ea3695b4fae3273e2830d8374e49c94dc6dedf06f5d27f6669d977a5d02b" },
      { label: "MCA 20-3-323 (student protection policy)", url: "https://mca.legmt.gov/bills/mca/title_0200/chapter_0030/part_0030/section_0230/0200-0030-0030-0230.html" },
      { label: "MCA 20-4-111 (emergency authorization of employment)", url: "https://mca.legmt.gov/bills/mca/title_0200/chapter_0040/part_0010/section_0110/0200-0040-0010-0110.html" },
      { label: "OPI, Educator Licensure", url: "https://opi.mt.gov/Educator-Effectiveness/Educator-Licensure/" },
    ],
  },


  // ───────────────────────────── Wisconsin ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/wisconsin.md (dpi.wi.gov, docs.legis.wisconsin.gov, read 2026-12-22).
  // Fee: DPI's fee page sets $135 for every license application except a listed few; the short-term permit is not one of them.
  {
    slug: g("Wisconsin"),
    state: "Wisconsin",
    staffingSlug: s("Wisconsin"),
    metaTitle: "How to Become a Substitute Teacher in Wisconsin (2026)",
    metaDescription:
      "Wisconsin's DPI Short-Term Substitute Permit: associate degree plus approved sub training, $135 in ELO, 6-8 weeks, 45-day limit. Every step from DPI.",
    credential: "DPI Three-Year Short-Term Substitute Teacher Permit or Five-Year Substitute License",
    minEducation: "Associate degree plus DPI-approved substitute training (Short-Term Permit), or junior status in a Wisconsin educator preparation program",
    answer:
      "To become a substitute teacher in Wisconsin you need a permit or license from the Department of Public Instruction (DPI), which you apply for yourself in Educator Licensing Online (ELO). Most new substitutes get the Three-Year Short-Term Substitute Teacher Permit: you need an associate degree or higher plus a DPI-approved substitute training program, or you can qualify at age 20 or older as a junior in a Wisconsin educator preparation program with 15 hours of classroom observation. The permit lets you sub in any subject and grade for up to 45 consecutive days in one assignment. DPI's application fee is $135, it runs a background check on every applicant, and reviews often take 6 to 8 weeks.",
    glance: [
      { label: "Who issues it", value: "Wisconsin Department of Public Instruction (DPI)" },
      { label: "Credentials", value: "Three-Year Short-Term Substitute Teacher Permit (any subject and grade, short-term only); Five-Year Substitute License (completed an educator preparation program; long-term in your licensed subject and grade)" },
      { label: "Education", value: "Permit: associate degree or higher plus approved substitute training; or age 20+, enrolled in a Wisconsin educator preparation program with junior status and 15 hours of classroom observation" },
      { label: "Background check", value: "DPI background check with a 14-question Conduct and Competency questionnaire; Fieldprint fingerprints if you lived, worked or studied outside Wisconsin in the places DPI lists in the last 20 years" },
      { label: "Fee", value: "$135 application processing fee ($190 for the Five-Year Substitute License as an out-of-state educator); not refunded if the license cannot be issued (Mastercard, Visa or Discover; no debit cards)" },
      { label: "Processing", value: "Often 6 to 8 weeks from the time DPI receives the paid application" },
      { label: "Valid for", value: "Permit: 3 years, renewable. Five-Year Substitute License: 5 years, renewable" },
      { label: "Apply at", value: "[DPI Educator Licensing Online (ELO)](https://elo.wieducatorlicensing.org/datamart/widpiVoLogin.do)" },
    ],
    steps: [
      { title: "Pick your route", body: "With an associate degree or higher, you take an approved substitute training program and apply for the Three-Year Short-Term Substitute Teacher Permit. DPI says a four-year college student may also request an associate degree from their institution. If you are at least 20 and enrolled in a Wisconsin educator preparation program, with junior status and 15 hours of classroom observation, you can apply instead with the PI-1975 verification form, partly completed by your program. If you have completed an educator preparation program, apply for the Five-Year Substitute License." },
      { title: "Complete approved substitute training", body: "DPI lists approved trainings from the regional CESAs, WEAC, STEDI (an 85% score is required on its assessment), EDUStaff and Kelly Education, and lets school districts run their own training, verified on form PI-1633. The training covers school policies, age-appropriate teaching, classroom management, health and safety, starting a class, lesson plans, and working with children with disabilities. Keep the signed certificate of completion." },
      { title: "Check whether you need fingerprints", body: "DPI requires fingerprints if, in the last 20 years after age 17, you worked, lived or attended classes in another U.S. state, a listed U.S. territory, Canada or Great Britain, or if your application address is in one of those places. Fingerprints go only through Fieldprint: book online (no walk-ins) using code FPWIDPITeach, and they are sent to DPI automatically." },
      { title: "Apply in ELO", body: "Log in to [ELO](https://elo.wieducatorlicensing.org/datamart/widpiVoLogin.do), choose \"1-Teacher Category\", then \"S-Teacher - Short Term Substitute License [T910]\" and \"Teacher: Request Short-term Substitute License [1910]\". Upload official transcripts showing your degree and your training certificate (files of 2MB or less)." },
      { title: "Answer the Conduct and Competency questions and pay", body: "Finish by completing DPI's 14-question Conduct and Competency questionnaire, which has no save feature and times out after 30 minutes of inactivity, and paying the $135 fee by credit or prepaid card. DPI then runs its background check and reviews the application; check progress under View Transaction Status in ELO." },
    ],
    sections: [
      { heading: "Wisconsin's 45-day limit", body: "Under PI 34.109, \"A school district may employ an individual as a short-term substitute teacher for no more than 45 consecutive days in the same teaching assignment.\" DPI: \"The Three-Year Short-Term Substitute permit does not allow the license holder to be in a long-term substitute assignment.\" For longer leaves you need the Five-Year Substitute License in the subject and grade of the assignment, a full license, or a one-year License with Stipulations the employing district requests, which requires you to enroll in an approved educator preparation program." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Wisconsin?", a: "A DPI substitute permit or license. For the Three-Year Short-Term Substitute Teacher Permit, you need an associate degree or higher plus a DPI-approved substitute training program, or you must be at least 20, enrolled in a Wisconsin educator preparation program with junior status, and have 15 hours of classroom observation. You also pass DPI's background check." },
      { q: "Do I need a degree to substitute teach in Wisconsin?", a: "You need at least an associate degree for the training route. Students who are 20 or older, enrolled in a Wisconsin educator preparation program and at junior status, with 15 hours of classroom observation, can get the permit before finishing a degree." },
      { q: "How much does a Wisconsin substitute permit cost?", a: "DPI's application processing fee is $135, and it is not refunded if the license cannot be issued. If you need fingerprints, you also pay Fieldprint for the service when you book." },
      { q: "How long does it take to get a Wisconsin substitute permit?", a: "DPI says its review often takes 6 to 8 weeks from the time it receives your paid application, and it posts current processing dates for substitute applications on its Check Application Status page." },
      agencyFaq("Wisconsin", "You still need your own DPI permit or license, and the 45-consecutive-day limit on short-term assignments still applies."),
    ],
    sources: [
      { label: "DPI, Applications for Substitute Licenses and Permits", url: "https://dpi.wi.gov/licensing/apply-educator-license/substitute" },
      { label: "DPI, Three-Year Short-Term Substitute Teacher Permit", url: "https://dpi.wi.gov/licensing/apply-educator-license/sub-permit" },
      { label: "DPI, Application directions: associate degree and training", url: "https://dpi.wi.gov/licensing/apply-educator-license/sub-permit/degree-training" },
      { label: "DPI, Substitute Licenses and Permits FAQ", url: "https://dpi.wi.gov/licensing/apply-educator-license/substitute/faq" },
      { label: "DPI, Five-Year Substitute License", url: "https://dpi.wi.gov/licensing/apply-educator-license/sub-license" },
      { label: "DPI, License Application Fees", url: "https://dpi.wi.gov/licensing/apply-educator-license/fees" },
      { label: "DPI, Check My License Application Status", url: "https://dpi.wi.gov/licensing/check-my-license-application-status" },
      { label: "DPI, Background Check for Licensure", url: "https://dpi.wi.gov/licensing/background-check" },
      { label: "DPI, Completing the Fingerprint Requirement", url: "https://dpi.wi.gov/licensing/background-check/fingerprint-requirement" },
      { label: "DPI, Electronic Fingerprint Submission", url: "https://dpi.wi.gov/licensing/background-check/fingerprint-requirement/submission" },
      { label: "Wis. Admin. Code PI 34.032", url: "https://docs.legis.wisconsin.gov/document/administrativecode/PI%2034.032" },
      { label: "Wis. Admin. Code PI 34.033", url: "https://docs.legis.wisconsin.gov/document/administrativecode/PI%2034.033" },
      { label: "Wis. Admin. Code PI 34.109", url: "https://docs.legis.wisconsin.gov/document/administrativecode/PI%2034.109" },
    ],
  },


  // ───────────────────────────── New York ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/new-york.md (nysed.gov, read 2026-12-22).
  {
    slug: g("New York"),
    state: "New York",
    staffingSlug: s("New York"),
    metaTitle: "How to Become a Substitute Teacher in New York (2026)",
    metaDescription:
      "New York issues no sub certificate: SAVE fingerprints ($107.50), the 40-day limit for uncertified subs, and NYC's own license. Each step, from NYSED.",
    credential: "No NYSED substitute certificate; NYC DOE requires its own substitute teacher license",
    minEducation: "No state minimum; districts may require a degree or teaching certificate",
    answer:
      "New York State does not issue a substitute teaching certificate. To substitute you apply to a school district, BOCES, charter school or agency, and clear a SAVE Law fingerprint background check through IdentoGO ($107.50). The state sets no minimum education, but districts may require a college degree or a teaching certificate. Your certification status decides how long you can work: certified teachers, and people taking at least six semester hours a year toward certification, can sub for any number of days, while everyone else is limited to 40 days in a school or BOCES in a school year unless the superintendent certifies an extension. New York City is different: NYC Department of Education substitutes need a NYCDOE substitute teacher license.",
    glance: [
      { label: "Who sets the rules", value: "NYSED Office of Teaching Initiatives (Commissioner's Regulation 80-5.4); districts may add requirements" },
      { label: "Credential", value: "None from NYSED. NYC DOE requires a NYCDOE substitute teacher license" },
      { label: "Education", value: "No state minimum; districts may require a college degree or a valid teaching certificate" },
      { label: "Background check", value: "SAVE Law fingerprint check through IdentoGO, run by DCJS and the FBI; results go to TEACH" },
      { label: "Fee", value: "$107.50 fingerprint fee ($75 DCJS, $15 FBI, $17.50 IDEMIA)" },
      { label: "Day limit", value: "40 days per school or BOCES per school year if you are neither certified nor working toward certification; up to 90 or beyond with a superintendent's certification" },
      { label: "Apply at", value: "A school district, BOCES, charter school or agency; fingerprints at [IdentoGO](https://uenroll.identogo.com/workflows/14ZGR7)" },
    ],
    steps: [
      { title: "Check the district's local requirements", body: "NYSED: \"School districts may impose additional local requirements for individuals who are employed as substitute teachers. For example, they may require valid teacher certification, or a college degree, as a condition of employment.\" In New York City, NYC DOE substitutes need a NYCDOE substitute teacher license." },
      { title: "Know which substitute category you are in", body: "Certified teachers can sub in any capacity for any number of days. So can people without a certificate who are taking college coursework toward certification at a rate of at least six semester hours a year. If you are neither, you can work no more than 40 days in a school or BOCES in a school year." },
      { title: "Apply to a school, BOCES or agency", body: "There is no state substitute application. The school, BOCES or charter school where you will work requests your fingerprint clearance in TEACH, NYSED's online system." },
      { title: "Get fingerprinted through IdentoGO", body: "Schedule with IdentoGO (IDEMIA) online or at 877-472-6915. NYSED lists service code 14ZGR7 for school employment clearance and 14ZGQT for certification; ask the school which one to use. The fee is $107.50. These links are not for NYC DOE employment, which has its own process." },
      { title: "Wait for clearance in TEACH", body: "NYSED says that with no criminal history, clearance is generally automatic within 24 hours of the state receiving your fingerprint response. No letter is sent; the school sees your status in TEACH. If you were fingerprinted after July 1, 2001 and your prints were submitted to NYSED under the SAVE Law, you do not need to be fingerprinted again." },
    ],
    sections: [
      { heading: "New York's 40-day and 90-day rules", body: "If you hold no certificate and are not working toward one, the limit is 40 days in a school or BOCES in a school year. You can work up to 90 days if the superintendent certifies that a good faith recruitment search found no appropriately certified teacher, and beyond 90 days if the superintendent also certifies that you are needed to work with a specific class or group of students until the end of the school year. Certified subs, and subs working toward certification, who work more than 40 days for one district or BOCES in a year must be in the area they are certified in or seeking certification in." },
      { heading: "Substituting in New York City", body: "NYSED: \"The New York City Department of Education (NYCDOE) requires that substitute teachers employed by NYCDOE hold a NYCDOE substitute teacher license.\" NYC DOE also fingerprints through its own process, not the state IdentoGO links. If NYC DOE fingerprinted you after July 1, 1990, it can forward your results to NYSED with the OSPRA 104 form instead of a second set of prints." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in New York?", a: "NYSED issues no substitute certificate. You need SAVE Law fingerprint clearance and whatever your district requires, which can include a college degree or a teaching certificate. Your certification status sets your day limit: 40 days per school or BOCES per year if you are neither certified nor taking at least six semester hours a year toward certification." },
      { q: "Do I need a degree to be a substitute teacher in New York?", a: "Not under state rules, which set no minimum education. NYSED says districts may require a college degree or a valid teaching certificate, so check each district's requirements." },
      { q: "Do I need a substitute teaching license in New York?", a: "Not from New York State. NYSED does not issue substitute teaching certificates. New York City is the exception: NYC Department of Education substitutes need a NYCDOE substitute teacher license." },
      { q: "How much does it cost?", a: "The SAVE fingerprint fee is $107.50: $75 to DCJS, $15 to the FBI and $17.50 to IDEMIA. NYSED notes that schools and contract service providers may pay it for you." },
      { q: "How long does it take?", a: "NYSED says that with no criminal history, fingerprint clearance is generally automatic within 24 hours of the state receiving your fingerprint response. A criminal history or rejected prints takes longer." },
      agencyFaq("New York", "NYSED's fingerprinting chart covers people that contract service providers place in a school, so you clear the same SAVE check, and the school's day limits still apply to your assignments."),
    ],
    sources: [
      { label: "NYSED, Substitute Teaching", url: "https://www.nysed.gov/teaching-initiatives/substitute-teaching" },
      { label: "NYSED, About OSPRA (SAVE Law)", url: "https://www.nysed.gov/educator-integrity/about-ospra" },
      { label: "NYSED, Fingerprint Process", url: "https://www.nysed.gov/educator-integrity/fingerprint-process" },
      { label: "NYSED, Who Must Be Fingerprinted Charts", url: "https://www.nysed.gov/educator-integrity/who-must-be-fingerprinted-charts" },
      { label: "NYSED, Fingerprint FAQs", url: "https://www.nysed.gov/educator-integrity/fingerprint-frequently-asked-questions-faqs" },
      { label: "NYSED, New York City Fingerprinting for School Employment", url: "https://www.nysed.gov/educator-integrity/new-york-city-fingerprinting-school-employment" },
    ],
  },


  // ───────────────────────────── Virginia ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/virginia.md (law.lis.virginia.gov and townhall.virginia.gov, read 2026-12-22; doe.virginia.gov refused automated reads).
  {
    slug: g("Virginia"),
    state: "Virginia",
    staffingSlug: s("Virginia"),
    metaTitle: "How to Become a Substitute Teacher in Virginia (2026)",
    metaDescription:
      "Virginia has no sub license: age 18, a high school diploma, fingerprints and a child abuse registry check, plus a degree past 90 days in a vacancy.",
    credential: "No state license; each local school board sets qualifications",
    minEducation: "High school diploma or approved equivalency exam, age 18",
    answer:
      "Virginia does not license substitute teachers. State law calls them temporarily employed teachers and sets a floor: you must be at least 18 and hold a high school diploma or have passed a high school equivalency exam approved by the Board of Education. Each local school board then sets its own qualifications, which can be higher, especially for long-term subs. To be hired you are fingerprinted through the Central Criminal Records Exchange and the FBI, and the school board searches the state's child abuse and neglect registry. If you fill a vacant teaching position for more than 90 teaching days, current law generally requires a bachelor's degree.",
    glance: [
      { label: "Who sets the rules", value: "Va. Code 22.1-302 sets the floor; each local school board sets its own qualifications" },
      { label: "Credential", value: "None. A temporarily employed teacher is not required to be licensed by the Board" },
      { label: "Education", value: "High school diploma or Board-approved high school equivalency exam; bachelor's degree generally required past 90 teaching days in a vacancy" },
      { label: "Age", value: "18 or older" },
      { label: "Background check", value: "Fingerprints through the Central Criminal Records Exchange to the FBI; Department of Social Services child abuse and neglect registry search" },
      { label: "Fees", value: "Not set in the statutes; the school board may pay or ask you to pay for fingerprints and the registry search" },
      { label: "Apply at", value: "A school division, or a contractor that places substitutes with one" },
    ],
    steps: [
      { title: "Meet the state floor", body: "Va. Code 22.1-302: temporarily employed teachers \"shall be at least 18 years of age and shall hold a high school diploma or have passed a high school equivalency examination approved by the Board.\"" },
      { title: "Check the division's own qualifications", body: "Local school boards \"shall (i) establish employment qualifications for temporarily employed teachers that may exceed these requirements\" and must seek to ensure that long-term substitutes exceed the baseline. Many divisions ask for more than the state minimum." },
      { title: "Apply and answer the conviction and child abuse questions", body: "Every school board's application asks you to certify whether you have been convicted of certain crimes and, for jobs with direct student contact, that you have not been the subject of a founded case of child abuse and neglect (Va. Code 22.1-296.1)." },
      { title: "Get fingerprinted", body: "Once offered the job, you submit fingerprints that go through the Central Criminal Records Exchange to the FBI, whether the job is full time or part time, permanent or temporary (Va. Code 22.1-296.2). The school board may pay all or part of the cost or ask you to." },
      { title: "Consent to the child abuse registry search", body: "For jobs with direct student contact, you give written consent for a search of the Department of Social Services registry, plus each state you lived in during the past five years (Va. Code 22.1-296.4). The state answers the school board within 10 business days when there is no match." },
    ],
    sections: [
      { heading: "Long-term subs and vacancies in Virginia", body: "Under the version of Va. Code 22.1-302 in effect until July 1, 2027, a substitute can fill a vacant teaching position for no longer than 180 teaching days in a school year unless the Superintendent of Public Instruction approves more case by case. If you fill a vacancy for more than 90 teaching days, you generally need a bachelor's degree (technical professional courses are an exception), and the school board must put a professional development plan with mentoring and coaching in place, plus a licensure timeline if you want to become licensed. The version taking effect July 1, 2027 sets the vacancy limit at 90 teaching days." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Virginia?", a: "Age 18 and a high school diploma or Board-approved equivalency exam, plus whatever your school division requires. You are fingerprinted through the Central Criminal Records Exchange and the FBI, and the division searches the child abuse and neglect registry." },
      { q: "Do you need a license to substitute teach in Virginia?", a: "No. Va. Code 22.1-302 says a temporarily employed teacher is not required to be licensed by the Board of Education." },
      { q: "Do I need a college degree to substitute in Virginia?", a: "Not for most substitute work: the state minimum is a high school diploma or equivalency. A bachelor's degree is generally required to fill a vacant teaching position for more than 90 teaching days, and divisions can set a higher bar for any substitute." },
      { q: "How much does it cost to become a substitute in Virginia?", a: "The statutes set no fee. They let the school board pay for fingerprinting and the registry search or require you to pay all or part of it, so ask the division." },
      agencyFaq("Virginia", "Virginia law has school boards that contract for services with direct student contact get the contractor's certification about each person's criminal record (Va. Code 22.1-296.1)."),
    ],
    sources: [
      { label: "Va. Code 22.1-302, qualifications of temporarily employed teachers", url: "https://law.lis.virginia.gov/vacode/title22.1/chapter15/section22.1-302/" },
      { label: "Va. Code 22.1-296.2, fingerprinting", url: "https://law.lis.virginia.gov/vacode/title22.1/chapter15/section22.1-296.2/" },
      { label: "Va. Code 22.1-296.1, conviction and child abuse certifications", url: "https://law.lis.virginia.gov/vacode/title22.1/chapter15/section22.1-296.1/" },
      { label: "Va. Code 22.1-296.4, child abuse and neglect registry search", url: "https://law.lis.virginia.gov/vacode/title22.1/chapter15/section22.1-296.4/" },
      { label: "Va. Code 22.1-299, substitutes without a license", url: "https://law.lis.virginia.gov/vacode/title22.1/chapter15/section22.1-299/" },
      { label: "Virginia Board of Education, Guidelines Pertaining to the Employment of Substitute Teachers", url: "https://www.townhall.virginia.gov/L/ViewGDoc.cfm?gdid=4890" },
    ],
  },


  // ───────────────────────────── Utah ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/utah.md (le.utah.gov, schools.utah.gov, read 2026-12-22).
  // USBE's substitute rule R277-508 is on its repealed list; no fee amount or processing time is stated, so the guide states none.
  {
    slug: g("Utah"),
    state: "Utah",
    staffingSlug: s("Utah"),
    metaTitle: "How to Become a Substitute Teacher in Utah (2026)",
    metaDescription:
      "Utah has no state substitute license: districts hire licensed or non-licensed subs after an FBI and BCI fingerprint check. What changed in May 2026.",
    credential: "No state substitute license; districts hire licensed or non-licensed subs",
    minEducation: "No state minimum; districts set their own",
    answer:
      "Utah has no state substitute teacher license. Under Utah Code 53E-6-901, a substitute teacher can be a licensed or non-licensed person employed by a school district, and districts must prioritize licensed educators when they are available. What the state does require is a fingerprint-based background check by the FBI and Utah's Bureau of Criminal Identification before your first day, and you cannot substitute if you are ineligible to hold a Utah educator license or your license is suspended or revoked. Since May 6, 2026, a long-term substitute no longer needs a teaching license, and the old 20-day yearly limit on non-licensed substitutes is gone. Each district sets its own education and training requirements.",
    glance: [
      { label: "Who sets the rules", value: "Each school district, within Utah Code 53E-6-901" },
      { label: "Credential", value: "None for substitutes at state level; licensed educators get priority" },
      { label: "Education", value: "No state minimum; each district sets its own" },
      { label: "Background check", value: "Fingerprint-based check by the FBI and Utah's Bureau of Criminal Identification before employment, plus ongoing monitoring unless the district exempts temporary workers (Utah Code 53G-11-402)" },
      { label: "Fee", value: "A district or charter school may not make non-licensed staff, contract staff or volunteers pay the background check fee (Utah Code 53G-11-402)" },
      { label: "Day limits", value: "None in state law since May 6, 2026; long-term substitutes no longer need a license" },
      { label: "Apply at", value: "A school district or charter school (or a staffing service working for one)" },
    ],
    steps: [
      { title: "Apply to a district or a staffing service", body: "There is no state substitute application. School districts hire substitutes directly, and Utah's background-check law also covers people a staffing service places at a school under a contract (Utah Code 53G-11-401 and 53G-11-402). Each district sets its own education, training and interview requirements." },
      { title: "Consent to the fingerprint background check", body: "Before you can work, the district or charter school collects your identifying information and your consent for \"an initial fingerprint-based background check by the FBI and the bureau\" (Utah's Bureau of Criminal Identification), plus ongoing monitoring. A district may exempt temporary workers from ongoing monitoring by policy." },
      { title: "Know who pays", body: "Utah law says a district or charter school may not make non-licensed staff, people working at the school under a contract, or volunteers pay the fee for the check (Utah Code 53G-11-402)." },
      { title: "Check that nothing disqualifies you", body: "You may not serve as a substitute if you are ineligible to hold a Utah educator license, or if your license has been suspended or revoked and the restrictions in Utah Code 53E-6-604.5 apply to you (Utah Code 53E-6-901)." },
      { title: "Start taking assignments", body: "Once you clear, you can take assignments. If you hold a Utah educator license, say so: districts must prioritize licensed educators when they are available." },
    ],
    sections: [
      { heading: "What changed in 2026", body: "S.B. 52 (2026) took effect May 6, 2026. It \"removes the requirement for a teaching license for a long-term substitute\" and struck the old rule that a non-licensed substitute could fill a teacher's position for no more than 20 days a school year unless a licensed educator was unavailable. USBE's Educator Qualifications page now notes that long-term substitutes \"are not required to have a valid license.\" The State Board's former substitute rule, R277-508, is on USBE's list of repealed rules." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Utah?", a: "State law sets three: a fingerprint-based FBI and Utah Bureau of Criminal Identification background check before you start, eligibility to hold a Utah educator license (no disqualifying suspension or revocation), and districts must put licensed educators first when available. Everything else, including education and training, is set by the hiring district." },
      { q: "Do I need a degree or a license to substitute in Utah?", a: "No state law requires either. Utah defines a substitute as a licensed or non-licensed individual, and since May 6, 2026 long-term substitutes do not need a license either. Your district may set its own education minimum." },
      { q: "Who pays for the Utah background check?", a: "Utah Code 53G-11-402 says a district or charter school may not make non-licensed staff or people working at the school under a contract pay the background check fee." },
      agencyFaq("Utah", "Utah's background-check law covers people a staffing service places at a school under a contract, and they clear the same FBI and Bureau of Criminal Identification check before they start."),
    ],
    sources: [
      { label: "Utah Code 53E-6-901 (substitute teachers, effective 5/6/2026)", url: "https://le.utah.gov/xcode/Title53E/Chapter6/C53E-6-S901_2026050620260506.html" },
      { label: "Utah S.B. 52 (2026), enrolled", url: "https://le.utah.gov/Session/2026/bills/enrolled/SB0052.pdf" },
      { label: "Utah Code 53G-11-401 (definitions)", url: "https://le.utah.gov/xcode/Title53G/Chapter11/C53G-11-S401_2024050120240501.html" },
      { label: "Utah Code 53G-11-402 (background checks)", url: "https://le.utah.gov/xcode/Title53G/Chapter11/C53G-11-S402_2024050120240501.html" },
      { label: "USBE, Educator Qualifications", url: "https://schools.utah.gov/licensing/educatorqual" },
      { label: "USBE, Repealed Education Rules", url: "https://schools.utah.gov/adminrules/administrativerules/repeals" },
    ],
  },


  // ───────────────────────────── Connecticut ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/connecticut.md (portal.ct.gov/sde and cga.ct.gov, read 2026-12-22).
  {
    slug: g("Connecticut"),
    state: "Connecticut",
    staffingSlug: s("Connecticut"),
    metaTitle: "How to Become a Substitute Teacher in Connecticut (2026)",
    metaDescription:
      "Connecticut subs need a bachelor's degree (a district can request a waiver), a DCF registry check and fingerprints; long-term subs need 12 credits.",
    credential: "No certificate for daily subs; CSDE waiver or long-term substitute authorization requested by the district",
    minEducation: "Bachelor's degree (waivable at a superintendent's request)",
    answer:
      "Connecticut does not require a teaching certificate to substitute, but state law requires a bachelor's degree. If you do not have one, the district that wants to hire you can ask the Connecticut State Department of Education (CSDE) for a waiver based on your experience with school-age children; it is good only in that district and expires June 30. You are hired by a district, which checks the Department of Children and Families child abuse and neglect registry before hiring you, runs state and national criminal history checks within 30 days, and puts you on its substitute list. A district can keep you in the same assignment for up to 60 school days; past that it needs a long-term substitute authorization, which requires a bachelor's degree and 12 credits in the subject.",
    glance: [
      { label: "Who sets the rules", value: "C.G.S. 10-145; CSDE Bureau of Educator Standards and Certification" },
      { label: "Credential", value: "None for daily subs. District-requested no-degree waiver, or a long-term substitute authorization (Form ED 175) past 60 school days" },
      { label: "Education", value: "Bachelor's degree, unless the Commissioner waives it at the superintendent's request. Long-term: bachelor's plus 12 semester hours in the subject" },
      { label: "Background check", value: "DCF child abuse and neglect registry before hire; state and national criminal history checks within 30 days of employment" },
      { label: "Valid for", value: "Waivers and long-term authorizations: one school year, expiring June 30" },
      { label: "Apply at", value: "A Connecticut school district; the district submits any waiver or ED 175 to CSDE" },
    ],
    steps: [
      { title: "Check that you meet the degree rule", body: "C.G.S. 10-145: no one may be employed as a substitute teacher unless they hold \"a bachelor's degree, provided the Commissioner of Education may waive such requirement for good cause upon the request of a superintendent of schools.\" CSDE adds: \"Teaching certificates are not required for subs.\"" },
      { title: "Apply to a district", body: "Before offering you a job with direct student contact, the district asks you to list past school employers and any other employers where you had contact with children, and authorize it to contact them, and it reviews your employment history (C.G.S. 10-222c). It then places you on its list of employable substitutes; a district cannot hire a substitute who is not on that list." },
      { title: "If you have no bachelor's degree, the district requests a waiver", body: "The district submits CSDE's [online application](https://sdect.co1.qualtrics.com/jfe/form/SV_6g3hHjOYGL7PgP4) describing your experience with school-age children and gets approval by email. CSDE: \"A substitute permit can only be issued for the district in which the applicant is working.\" Waivers last one school year, expire June 30, and need a new application each year." },
      { title: "Clear the registry and criminal history checks", body: "You must clear a Department of Children and Families child abuse and neglect registry check before you are hired, and state and national criminal history checks within 30 days of starting (C.G.S. 10-221d). If the district asks, a regional educational service center arranges your fingerprinting." },
      { title: "For a long-term assignment, the district files ED 175", body: "Past 60 school days in the same assignment, the district submits [Form ED 175](https://portal.ct.gov/-/media/SDE/Certification/Forms/ed_175.pdf) with your official transcripts showing a bachelor's degree and at least 12 semester hours in the subject, plus a letter on its search for a certified teacher. The authorization expires June 30." },
    ],
    sections: [
      { heading: "Connecticut's 60-day line", body: "\"A local or regional board of education may employ a person as a substitute teacher in the same assignment without a substitute authorization issued by the Department of Education for a period not to exceed sixty school days\" (C.G.S. 10-145). CSDE treats any position lasting over 60 days in a school year as long-term. For occupational or trade subjects that do not require a bachelor's degree, Form ED 175 asks for verification of eight years of occupational experience instead." },
      { heading: "Background checks that carry over", body: "State and national criminal history checks done within one year before you start with a new district count for that district. A district need not re-check a substitute it employs at least one day every school year, but each substitute must be checked at least once every five years (C.G.S. 10-221d)." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Connecticut?", a: "A bachelor's degree (a district can ask the Commissioner to waive it), a place on the hiring district's substitute list after an employment-history review, a DCF child abuse and neglect registry check before hire, and state and national criminal history checks within 30 days. No teaching certificate is required." },
      { q: "Can you substitute teach in Connecticut without a degree?", a: "Yes, if the district that wants to hire you requests a waiver from CSDE, describing your experience with school-age children. The waiver is good only in that district and expires June 30 each year." },
      { q: "Do I need a teaching certificate or license to sub in Connecticut?", a: "No. CSDE says teaching certificates are not required for subs. A district does need a CSDE long-term substitute authorization to keep you in the same assignment beyond 60 school days." },
      { q: "What do long-term substitutes need in Connecticut?", a: "A bachelor's degree and 12 semester hours in the subject, filed by the district on Form ED 175 with official transcripts. The authorization lasts until June 30 of that school year." },
      agencyFaq("Connecticut", "Connecticut's hiring-history law covers contracted positions too. If you come through an agency, the agency collects your employment history, contacts your past school employers, and forwards any finding of abuse, neglect or sexual misconduct to the district, which decides whether you may work with students (C.G.S. 10-222c(g))."),
    ],
    sources: [
      { label: "CSDE, What are the requirements for hiring substitute teachers?", url: "https://portal.ct.gov/sdecertification/knowledge-base/articles/school-districts/what-are-the-requirements-for-hiring-substitute-teachers" },
      { label: "CSDE, Form ED 175 (PDF)", url: "https://portal.ct.gov/-/media/SDE/Certification/Forms/ed_175.pdf" },
      { label: "C.G.S. 10-145 (chapter 166)", url: "https://www.cga.ct.gov/current/pub/chap_166.htm" },
      { label: "C.G.S. 10-221d and 10-222c (chapter 170)", url: "https://www.cga.ct.gov/current/pub/chap_170.htm" },
    ],
  },


  // ───────────────────────────── Idaho ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/edu-subguides-1222/idaho.md (sde.idaho.gov, legislature.idaho.gov, adminrules.idaho.gov, read 2026-12-22).
  // Idaho SDE states no processing time for the background check, so the guide states none.
  {
    slug: g("Idaho"),
    state: "Idaho",
    staffingSlug: s("Idaho"),
    metaTitle: "How to Become a Substitute Teacher in Idaho (2026)",
    metaDescription:
      "Idaho has no substitute license: districts hire, and you need the SDE fingerprint check ($37) within 5 days of starting. It carries statewide for 5 years.",
    credential: "No state substitute license; districts hire, statewide substitute list",
    minEducation: "No state minimum; districts set their own",
    answer:
      "Idaho has no state substitute teacher license. School districts hire substitutes and set their own qualifications. What the state requires is a background investigation check through the Idaho Department of Education: a fingerprint check against Idaho State Police records, the FBI and the statewide sex offender registry. You submit an Idaho Department of Education fingerprint card no later than five days after your first day of work or unsupervised contact with students, whichever comes first, and you pay the $37 fee. Once one district signs you onto the statewide substitute list, you can substitute in any Idaho district for five years from the fingerprint processing date.",
    glance: [
      { label: "Who sets the rules", value: "Each school district; the Idaho Department of Education runs the background check" },
      { label: "Credential", value: "None for substitutes at state level; a statewide substitute list" },
      { label: "Education", value: "No state minimum; each district sets its own" },
      { label: "Background check", value: "Fingerprints checked by the Idaho State Police Bureau of Criminal Identification, the FBI and the statewide sex offender registry" },
      { label: "Fee", value: "$37.00 for employment (Idaho Department of Education, from October 1, 2026); non-refundable" },
      { label: "Deadline", value: "No later than 5 days after your first day of work or unsupervised contact with students" },
      { label: "Valid for", value: "5 years on the statewide substitute list, from the fingerprint card processing date" },
      { label: "Apply at", value: "A school district; fingerprint cards from the [Idaho Department of Education](https://www.sde.idaho.gov/about-us/departments/educator-certification/background-investigation-check/)" },
    ],
    steps: [
      { title: "Apply to a district", body: "There is no state substitute application. Districts hire substitutes and set their own education and training requirements." },
      { title: "Get an Idaho fingerprint card", body: "You must use an Idaho Department of Education fingerprint card. Email fingerprintrequest@sde.idaho.gov with your mailing address (packets are mailed within five business days), or pick one up at 650 W. State St, Second Floor, Monday to Friday, 8am to 5pm. Districts and universities with a scanner tied to the department can also take digital prints." },
      { title: "Have your prints rolled", body: "Take the packet to any police department or sheriff's office, in or outside Idaho, or another facility with trained fingerprinting staff. Have them complete Section II and sign and date the Fingerprint Card Verification Form." },
      { title: "Submit the card, forms and fee on time", body: "Send the fingerprint card, the Identification Verification Form and the Background Investigation Check (BIC) Form with the $37 fee, by check or money order payable to the Idaho Department of Education (credit and debit cards, or exact cash, accepted for walk-in packets only). Idaho Code 33-512 requires it no later than five days after your first day of work or unsupervised contact with students, and says the person checked pays the cost." },
      { title: "Get on the statewide substitute list", body: "\"Only one district needs to sign the form to add you to the list, which allows you to be a substitute teacher in any Idaho district.\" You stay on it for five years from the fingerprint card processing date." },
    ],
    sections: [
      { heading: "Who counts as a substitute, and what bars you", body: "For background checks, Idaho counts anyone \"paid a substitute teacher wage for one (1) day or more during a school year\" as a substitute teacher. Anyone convicted of a felony listed in Idaho Code 33-1208(2) \"shall not be hired.\" If a card is rejected, a law enforcement agency must take a new one, and both cards must reach the department within 30 calendar days or a new fee applies (IDAPA 08.02.02.075)." },
      { heading: "Moving between districts", body: "A substitute checked within the previous five years does not need another check because a different district asks. If that district still wants a new one within the five years, Idaho Code 33-512 says the district pays for it or reimburses you. To stay on the statewide list, you are re-checked every five years." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Idaho?", a: "The state requirement is a fingerprint-based background investigation check through the Idaho Department of Education, submitted no later than five days after you start. Education, training and interviews are set by the hiring district." },
      { q: "Do I need a degree to substitute in Idaho?", a: "Idaho Code and the State Board's uniformity rules (IDAPA 08.02.02) set no degree or education minimum for substitutes; each district sets its own." },
      { q: "How much does the Idaho substitute background check cost?", a: "The Idaho Department of Education lists $37.00 for employment checks from October 1, 2026 (submissions postmarked after September 20, 2026). Payment is non-refundable, and under Idaho Code 33-512 the person checked pays." },
      { q: "How long is an Idaho substitute background check good for?", a: "Five years on the statewide substitute list, from the fingerprint card processing date. After that, you submit a new card to stay on the list." },
      agencyFaq("Idaho", "Idaho's background-check rule covers contractors with unsupervised contact with students, and the Idaho Department of Education keeps a statewide contractor list on the same five-year cycle."),
    ],
    sources: [
      { label: "Idaho Department of Education, Background Investigation Check", url: "https://www.sde.idaho.gov/about-us/departments/educator-certification/background-investigation-check/" },
      { label: "Idaho Code 33-130 (criminal history checks)", url: "https://legislature.idaho.gov/statutesrules/idstat/title33/t33ch1/sect33-130/" },
      { label: "Idaho Code 33-512 (governance of schools)", url: "https://legislature.idaho.gov/statutesrules/idstat/title33/t33ch5/sect33-512/" },
      { label: "IDAPA 08.02.02, Rules Governing Uniformity (Section 075)", url: "https://adminrules.idaho.gov/rules/current/08/080202.pdf" },
    ],
  },

  // ───────────────────────────── Colorado ─────────────────────────────
  // Source texts: reports/seo-geo-continuous-1210/sources/chrome-1222b/co-cde-*.txt (ed.cde.state.co.us pages read in Chrome 2026-12-22;
  // the old www.cde.state.co.us host refused connections that day). The vendors' own fingerprint fees are not stated on CDE's pages, so none is given.
  {
    slug: g("Colorado"),
    state: "Colorado",
    staffingSlug: s("Colorado"),
    metaTitle: "How to Become a Substitute Teacher in Colorado (2026)",
    metaDescription:
      "Colorado's CDE substitute authorization: 1-year (diploma plus work with children), 3-year (bachelor's) or 5-year (teacher license), CBI prints, $60 or $90.",
    credential: "CDE substitute authorization (1-year, 3-year or 5-year)",
    minEducation: "High school diploma or equivalent plus successful experience working with children (1-year)",
    answer:
      "To become a substitute teacher in Colorado you need a substitute authorization from the Colorado Department of Education (CDE). There are three: a 1-year authorization for people with a high school diploma or its equivalent and successful experience working with children, a 3-year authorization for people with a bachelor's or higher degree from a regionally accredited college or university, and a 5-year authorization for people who hold or held a full teacher license from Colorado or another state. You create an account in COOL (Colorado Online Licensing), submit fingerprints to the Colorado Bureau of Investigation (CBI) through a CBI-approved vendor, then apply in COOL within 30 days of CDE receiving your background check and pay $60 for a 1-year or $90 for a 3- or 5-year authorization. Any of the three lets you substitute in K-12 classrooms in a Colorado public school district, BOCES, charter school or CDE-approved facility school.",
    glance: [
      { label: "Who issues it", value: "Colorado Department of Education (CDE), Educator Licensing" },
      { label: "Authorizations", value: "1-year, 3-year and 5-year; issued without a content or endorsement area and valid for K-12 classrooms" },
      { label: "Education", value: "1-year: high school diploma or equivalent and successful experience working with children; 3-year: bachelor's or higher degree; 5-year: an active or expired full teacher license from Colorado or another state" },
      { label: "Background check", value: "Fingerprints for CDE licensure, taken by a CBI-approved vendor (IdentoGO or American Bioidentity/Colorado Fingerprinting) and checked by CBI and the FBI" },
      { label: "Fees", value: "$60 for a 1-year authorization; $90 for a 3- or 5-year authorization; non-refundable. The fingerprint vendor's fee is separate" },
      { label: "Valid for", value: "1, 3 or 5 years from the date of issue" },
      { label: "Processing", value: "CDE evaluates a complete application within 45 business days; fingerprint results take one day to two weeks from a vendor, about six weeks, sometimes longer, for a mailed card" },
      { label: "Apply at", value: "[COOL, Colorado Online Licensing](https://cool.randasolutions.com/)" },
    ],
    steps: [
      { title: "Pick your authorization", body: "Go by what you already have. A high school diploma or its equivalent and successful experience working with children qualifies you for the 1-year authorization. A bachelor's or higher degree from a regionally accredited college or university qualifies you for the 3-year (a degree earned outside the U.S. needs a course-by-course evaluation from a NACES member organization). An active or expired teacher license from Colorado or another state qualifies you for the 5-year; CDE counts \"Full, post-preparation teacher licenses only,\" not special services, principal, administrator, alternative, temporary, provisional, substitute or emergency credentials." },
      { title: "Create your COOL account", body: "Set up one lifetime account in [COOL](https://cool.randasolutions.com/) under your complete legal name and date of birth, with a personal email you check often (CDE advises against a college or school district address). You need the account before you are fingerprinted, so CDE has somewhere to record your results. You need a Social Security Number or ITIN to open it; fingerprints for licensure are submitted under your SSN, and CDE has separate steps if you have only an ITIN." },
      { title: "Get fingerprinted for CDE licensure", body: "Book with a CBI-approved vendor from [CDE's vendor page](https://ed.cde.state.co.us/cdeprof/licensingactvendor): IdentoGO (service code 25YFZK, Colorado and nationwide locations, payment at the appointment) or American Bioidentity/Colorado Fingerprinting (code 1134ETPI, Colorado only, payment at registration and no refunds). Prints taken for a school district, another employer or any other agency do not transfer, and CDE says never to mail fingerprint cards to CDE or CBI." },
      { title: "Gather your documents", body: "Have electronic copies (PDF or JPEG; CDE does not accept HEIC) of a valid government-issued ID; for the 3-year, an official transcript showing your conferred degree (unofficial transcripts are never accepted); for the 5-year from out of state, a copy of your active or expired teacher license; your full work experience; and documentation for any self-disclosure about criminal history, disciplinary actions or licensure or employment issues." },
      { title: "Apply in COOL and pay", body: "Submit the substitute authorization application in COOL within 30 days of CDE receiving your background check; you can apply as soon as your fingerprint appointment is done. Pay $60 for a 1-year or $90 for a 3- or 5-year authorization. The fee is non-refundable and covers the evaluation; if you qualify, the authorization is issued at no additional fee and appears in your COOL account. An application started but not submitted is withdrawn after 14 days." },
    ],
    sections: [
      { heading: "If CDE says your application is incomplete", body: "An application without fingerprint results is incomplete and is not reviewed until they arrive. CDE notifies you by email and in COOL; you have 60 days from that first notice to fix what is missing, or CDE treats the application as withdrawn, with no appeal or refund." },
      { heading: "When you need new fingerprints", body: "In most cases, your fingerprint results stay valid while you hold a CDE-issued credential. You submit a new set if you do not apply within 30 days of CDE receiving your results, if your credentials lapse and you hold no other valid CDE credential, if you move out of Colorado for more than a year, or if you are convicted of a felony or misdemeanor (other than a misdemeanor traffic offense or infraction) after the credential is issued." },
      { heading: "Renewing and training", body: "The same checklist covers renewals: if you held a substitute authorization before, find it under the \"expired\" tab of the credentials link in your COOL profile. CDE also runs a free Substitute Boot Camp, a self-paced Moodle course of about two hours on lesson plans, classroom management, student relationships, school procedures and responding to emergencies." },
    ],
    faqs: [
      { q: "What are the substitute teacher requirements in Colorado?", a: "A CDE substitute authorization. The 1-year takes a high school diploma or equivalent and successful experience working with children; the 3-year takes a bachelor's or higher degree; the 5-year takes an active or expired full teacher license from Colorado or another state. Every applicant submits fingerprints to CBI for CDE licensure and applies in COOL." },
      { q: "Do I need a college degree to substitute in Colorado?", a: "No. The 1-year substitute authorization requires a high school diploma or its equivalent and successful experience working with children. A bachelor's degree qualifies you for the 3-year authorization instead." },
      { q: "How much does a Colorado substitute authorization cost?", a: "$60 for a 1-year authorization and $90 for a 3- or 5-year authorization. The fee is non-refundable; the fingerprinting vendor charges its own fee separately." },
      { q: "How long does it take to get a Colorado substitute authorization?", a: "CDE evaluates a complete application within 45 business days of receiving it. Fingerprint results from a CBI-approved vendor usually take one day to two weeks; a mailed fingerprint card can take about six weeks, sometimes longer." },
      { q: "Can I use my school district's fingerprints for CDE?", a: "No. CDE says prints taken for any other reason or agency, including a school district or another employer, are not transferable. You submit fingerprints specifically for CDE licensure through a CBI-approved vendor." },
      agencyFaq("Colorado", "You still need your own CDE substitute authorization, applied for in COOL."),
    ],
    sources: [
      { label: "CDE, Substitute Teacher Authorizations (application checklist)", url: "https://ed.cde.state.co.us/cdeprof/checklist-substituteauths" },
      { label: "CDE, Become a Substitute / Guest Teacher", url: "https://ed.cde.state.co.us/cdeprof/become-a-substitute-guest-teacher" },
      { label: "CDE, Fingerprint Requirements", url: "https://ed.cde.state.co.us/cdeprof/fingerprints" },
      { label: "CDE, Fingerprinting for CDE Licensure: Approved Vendor Selection", url: "https://ed.cde.state.co.us/cdeprof/licensingactvendor" },
      { label: "CDE, The Application & Evaluation Process", url: "https://ed.cde.state.co.us/cdeprof/appevalprocess" },
    ],
  },

];

export function getSubGuide(slug: string) {
  return subGuides.find((x) => x.slug === slug);
}

export function subGuideForState(state: string | null | undefined) {
  if (!state) return undefined;
  return subGuides.find((x) => x.state === state);
}

/** Hub copy for /how-to-become-a-substitute-teacher. */
export const subGuideHub = {
  slug: HUB_SLUG,
  metaTitle: "How to Become a Substitute Teacher: Requirements by State (2026)",
  metaDescription:
    "How to become a substitute teacher in 30 states and DC: license or not, minimum education, background checks and where to apply, from official pages.",
  h1: "How to Become a Substitute Teacher: Requirements by State",
  answer:
    "To become a substitute teacher you meet your state's minimum (in most states a high school diploma, some college credit or a bachelor's degree), pass a fingerprint background check, and either get a state substitute license or permit or, in states without one, meet the hiring district's own requirements. States fall into three groups: some license substitutes and let you apply yourself, some issue a permit only when a school employer requests it, and some leave substitute qualifications to each district.",
  groups: [
    { heading: "States that license substitutes and let you apply", body: "Oregon, Washington, Kansas, Iowa, Kentucky, Arizona, Minnesota, Illinois, Wisconsin, Colorado and New Mexico issue substitute licenses, permits or certificates you apply for yourself (in New Mexico a superintendent also signs a verification form); Oregon, Washington, Kansas, Kentucky, Arizona and Minnesota also have an emergency or district-sponsored route for people without a bachelor's degree." },
    { heading: "States where the employer requests the permit", body: "In Indiana, Alabama, Michigan, Pennsylvania and Connecticut the school that hires you starts, requests or approves the substitute permit, license or waiver; you cannot get one on spec." },
    { heading: "States where districts set the rules", body: "Oklahoma, Arkansas, Florida, South Carolina, Maryland, Massachusetts (for under 90 consecutive days in one role), Texas, Louisiana, New York, Virginia, Utah, Montana, Idaho, Delaware (for under 12 consecutive weeks in one school) and Washington, DC have no state substitute credential for day-to-day work; the district or school decides, and state law sets the background checks." },
  ],
};
