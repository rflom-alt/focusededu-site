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
    "How to become a substitute teacher in 15 states: license or not, minimum education, background checks and where to apply, each from the state's own pages.",
  h1: "How to Become a Substitute Teacher: Requirements by State",
  answer:
    "To become a substitute teacher you meet your state's minimum (in most states a high school diploma, some college credit or a bachelor's degree), pass a fingerprint background check, and either get a state substitute license or permit or, in states without one, meet the hiring district's own requirements. States fall into three groups: some license substitutes and let you apply yourself, some issue a permit only when a school employer requests it, and some leave substitute qualifications to each district.",
  groups: [
    { heading: "States that license substitutes and let you apply", body: "Oregon, Washington, Kansas, Iowa, Kentucky, Arizona and Minnesota issue substitute licenses or certificates you apply for yourself; Oregon, Washington, Kansas, Kentucky, Arizona and Minnesota also have an emergency or district-sponsored route for people without a bachelor's degree." },
    { heading: "States where the employer requests the permit", body: "In Indiana and Alabama the school that hires you starts or approves the substitute permit or license; you cannot get one on spec." },
    { heading: "States where districts set the rules", body: "Oklahoma, Arkansas, Florida, South Carolina, Maryland and Massachusetts (for under 90 consecutive days in one role) have no state substitute credential; the district decides, and state law sets the background checks." },
  ],
};
