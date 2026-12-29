/**
 * Short card copy for the /services directory, keyed by service page slug.
 *
 * Each line restates the page's hero in short, plain sentences so the directory
 * reads at a buyer's level. The facts are the hero's own: no new claims, numbers
 * or clients. The line every substitute page shares (who we place) is said once,
 * in that group's intro on /services, rather than on all 52 cards.
 * A page without an entry here falls back to its hero.
 */
export const servicesIndexCards: Record<string, string> = {
  // By service
  "special-education-staffing":
    "Certified special ed teachers, paras, and related service providers. Sourced, credentialed, and reference-checked by a firm founded by a former K-12 teacher. In past work, we have placed certified special ed teachers within two weeks.",
  "paraprofessional-staffing":
    "Paras, 1:1 aides, and classroom support staff. Recruited, cleared, and reference-checked before you meet them. The same model holds a 95% day-to-day fill rate at Odyssey Public Charter School.",
  "school-district-staffing-vendor":
    "Odyssey Public Charter School's contracted agencies couldn't fill its openings. FSG stepped in and filled 120+ roles across 13+ role types. That is the standard we are hired against.",
  "k12-education-staffing":
    "One partner for the whole building. At one school, we have staffed 13+ role types, from bus drivers to certified teachers. We filled 120+ roles along the way.",
  "staffing-a-multi-site-charter-network":
    "How charter networks with many campuses staff special ed at every site. LEA compliance, credentialing at scale, and how we do it.",
  "related-services-staffing":
    "SLPs, OTs, PTs, school psychologists, and BCBAs. License-checked and fully cleared before you meet them. Interviewed by people who know classrooms.",
  "school-based-behavioral-health-staffing":
    "BCBAs, RBTs, and behavior techs for schools. Certificate-checked and fully cleared before you meet them. Interviewed by people who know classrooms.",
  "school-mental-health-staffing":
    "School counselors, school psychologists, and school social workers. License-checked and cleared before you meet them. See who does what, and which seat to fill first.",
  "school-nurse-staffing":
    "RNs and LPNs for districts and charter schools, plus the paras who work beside them. License-checked and cleared before you meet them.",
  "education-staffing-rfp-experience":
    "Scoring staffing vendors? Score us on the record. We filled 120+ roles at Odyssey Public Charter School after the agencies under contract could not. Named districts serve as references.",
  "substitute-teacher-staffing":
    "Day-to-day and long-term subs who show up. Weekly Friday pay, and a mobile app instead of a 5 a.m. phone chain. A 95% daily fill rate at Odyssey Public Charter School, 40% better than the provider before us.",
  "education-staffing-agency-cost":
    "An honest answer, not a rate card. How staffing pricing works, and which contract terms quietly move the total. Plus what we can state flatly: converting a worker to your own staff is free after 800 hours worked, and candidates are never charged.",

  // States and cities
  "pennsylvania-education-staffing":
    "Based in Wayne, PA, a drive from districts across the Philadelphia region and beyond. We track every candidate's Act 34, 151, and 114 clearances before you meet them.",
  "new-jersey-education-staffing":
    "We staff NJ schools from just across the river. Cleared, certificate-checked teachers, paras, and clinicians, interviewed by people who know classrooms.",
  "maryland-special-education-staffing":
    "Special ed teachers, paras, and clinicians for MD schools. Certificate-checked and fully cleared before you meet them.",
  "delaware-education-staffing":
    "Our strongest record is in Delaware. We filled 120+ roles across 13+ role types at Odyssey Public Charter School in Wilmington. We hold a 95% daily sub fill rate. Christina School District is a client.",
  "new-york-education-staffing":
    "We staff NY districts, BOCES, and charter networks. Special ed teachers, paras, SLPs, OTs, PTs, and school psychologists.",
  "philadelphia-education-staffing":
    "A staffing partner 30 minutes from your building, based on the Main Line in Wayne, PA. For 12 years, we have staffed Philly-area schools with Act 34, 151, and 114-cleared teachers, paras, and clinicians.",
  "washington-dc-education-staffing":
    "Two DC public charter schools have worked with us since 2022. At IDEA Public Charter School, we filled 100% of open certified special ed roles with 100% retention, two weeks from request to filled. At Cesar Chavez Public Charter School, we present four qualified candidates per opening.",
  "colorado-education-staffing":
    "CDE-licensed teachers, paras, subs, and clinicians for Colorado schools. When you want to keep one, hiring them onto your own staff is free after 800 hours worked. Lotus School for Excellence in Aurora used temp-to-perm to fill its special education coordinator role.",
  "north-carolina-education-staffing":
    "NCDPI-licensed teachers, paras, subs, and clinicians for NC schools, screened by a firm founded by a former K-12 teacher. Charlotte-Mecklenburg Schools, one of the largest districts in the state, is a client.",

  // Substitute teachers by state (the group intro says who we place)
  "substitute-teacher-staffing-pennsylvania":
    "Based in Wayne, PA. For districts, charters, and Intermediate Units. Act 34, 151, and 114 clearances are tracked before any sub sees your shifts.",
  "substitute-teacher-staffing-philadelphia":
    "From our head office in Wayne, on the Main Line. For charter networks, district schools, and approved private schools. Each sub has current Act 34, 151, and 114 clearances before a first job.",
  "substitute-teacher-staffing-new-jersey":
    "For NJ districts and charter schools. We walk every candidate through the county sub credential and the criminal history record check before a first job.",
  "substitute-teacher-staffing-delaware":
    "For DE districts and charter schools. Our record is strongest in Wilmington. At Odyssey Public Charter School, our subs hold a 95% day-to-day fill rate, 40% better than the provider before us. All are fully SBI, FBI, and registry cleared.",
  "substitute-teacher-staffing-washington-dc":
    "For DC public charter schools and DCPS campuses. Day-to-day subs, subject-certified long-term subs, special ed subs, and one-on-one aides. We have worked with IDEA and Cesar Chavez Public Charter Schools since 2022, with four qualified candidates per opening on average.",
  "substitute-teacher-staffing-maryland":
    "For MD local school systems and charter schools. Each sub is screened against the state's database of barred subs. Each goes through the job history review state law requires for anyone working with minors.",
  "substitute-teacher-staffing-new-york":
    "For NY districts, BOCES, and charter networks. SAVE Law fingerprint clearance is done. The 40-day and 90-day limits are tracked for every sub without a certificate.",
  "substitute-teacher-staffing-california":
    "For districts, county offices of education, and charter schools. CTC emergency sub permits, DOJ and FBI records summaries, and TB risk checks are verified before a first job.",
  "substitute-teacher-staffing-texas":
    "For ISDs and open-enrollment charter schools. TEA fingerprint clearance and Do Not Hire Registry checks are done before a first job. Long jobs are tracked against the 30-instructional-day emergency permit line.",
  "substitute-teacher-staffing-florida":
    "For district school boards and charter schools. Each sub has Level 2 screening through FDLE and the FBI. Each is checked against the hiring district's own sub rules before a first job.",
  "substitute-teacher-staffing-illinois":
    "For districts, charter schools, and regional offices of education. ISBE Substitute or Short-Term Substitute Teaching Licenses are confirmed. Fingerprint-based ISP and FBI checks are done. The 90-day and 5-day limits are tracked for every sub.",
  "substitute-teacher-staffing-ohio":
    "For districts, educational service centers, and community schools. We deliver the sub license file your office requests, ready to approve: transcripts, BCI and FBI checks, and the superintendent's recommendation.",
  "substitute-teacher-staffing-georgia":
    "For districts, charter systems, and charter schools. FBI fingerprint checks are done. GaPSC Clearance Certificate files are ready for your district to request. Every job is tracked against the 10-consecutive-day and 46-day rules.",
  "substitute-teacher-staffing-arizona":
    "For districts and charter schools. Each sub holds an Arizona Department of Education Substitute Certificate and a valid DPS IVP Fingerprint Clearance Card. Emergency Substitute Certificate jobs are tracked against the 120-day limit per school.",
  "substitute-teacher-staffing-washington":
    "For districts, educational service districts, and charter schools. Washington State Patrol and FBI fingerprint checks are done. Sub and emergency sub certificates are verified. The 180-day limit is tracked for every sub.",
  "substitute-teacher-staffing-massachusetts":
    "For districts, charter schools, and collaboratives. CORI and state and national fingerprint checks are done to the district's standard. Every job is tracked against the 90-consecutive-day line where a license or hardship waiver is required.",
  "substitute-teacher-staffing-michigan":
    "For districts, intermediate school districts, and public school academies. MSP and FBI fingerprint checks are done. Daily Substitute Permit files are ready for MOECS. Every job is tracked against the 90-calendar-day limit.",
  "substitute-teacher-staffing-colorado":
    "For districts, BOCES, and charter schools. Colorado is already on our client list: Lotus School for Excellence in Aurora has recommended us in writing. Each sub holds a CDE substitute authorization backed by a CBI and FBI fingerprint check.",
  "substitute-teacher-staffing-connecticut":
    "For districts, regional districts, and charter schools. The bachelor's degree rule, DCF registry check, and criminal history checks are handled. Every job is tracked against the 60-school-day line for a CSDE long-term authorization.",
  "substitute-teacher-staffing-wisconsin":
    "For districts, independent charter schools, and CESAs. DPI sub permits and licenses are verified, and the DPI background check is done. Every short job is tracked against the 45-consecutive-day limit.",
  "substitute-teacher-staffing-virginia":
    "For school divisions and public charter schools. Each sub is fingerprinted through the Central Criminal Records Exchange and the FBI, and checked against the division's own sub rules. Vacancy jobs are tracked against the 90- and 180-teaching-day rules.",
  "substitute-teacher-staffing-north-carolina":
    "For districts and charter schools. Charlotte-Mecklenburg Schools, one of the largest districts in the state, is already a client. Each sub is checked against the LEA's sub rules and the state's school staff criminal history law.",
  "substitute-teacher-staffing-tennessee":
    "For districts and public charter schools. The TBI and FBI check the state requires of school contractors is done before a sub sets foot on campus. Every leave is tracked against the 30-day line for unlicensed subs.",
  "substitute-teacher-staffing-indiana":
    "For school corporations, charter schools, and nonpublic schools. Each sub holds the Indiana Department of Education Substitute Permit. Each is cleared through an expanded criminal history check and the Indiana child protection index.",
  "substitute-teacher-staffing-missouri":
    "For districts and charter schools. Each sub holds a Missouri sub certificate or teaching certificate. Each is cleared through the Highway Patrol and FBI fingerprint check before a first job.",
  "substitute-teacher-staffing-minnesota":
    "For districts and charter schools. Each sub holds a PELSB short-call sub license or a teaching license, and is fingerprinted for the state and national background study. Every job is tracked against the 20-consecutive-day short-call limit.",
  "substitute-teacher-staffing-south-carolina":
    "For districts and charter schools. Each sub is cleared through a SLED criminal record search and a National Sex Offender Registry check. Each is checked against the hiring district's own sub rules before a first job.",
  "substitute-teacher-staffing-alabama":
    "For city and county school systems, charter schools, and nonpublic schools. Each candidate is ready for the ALSDE Substitute License your office requests. The high school diploma is verified, and ASBI and FBI fingerprint clearance is done.",
  "substitute-teacher-staffing-louisiana":
    "For parish and city school systems and charter schools. Each sub is fingerprinted before work. Each is screened against the crimes and DCFS state central registry listings that state law bars from sub teaching.",
  "substitute-teacher-staffing-kentucky":
    "For Kentucky school districts. Each sub holds the right Kentucky sub certificate for the job. Each is cleared through the Kentucky State Police and FBI check, with a clear child abuse and neglect (CA/N) letter.",
  "substitute-teacher-staffing-oregon":
    "For districts, education service districts, and charter schools. Each sub holds the TSPC sub license that fits the job. Each is fingerprinted as Oregon requires of school contractors and their staff.",
  "substitute-teacher-staffing-oklahoma":
    "For districts and charter schools. OSBI and FBI fingerprint checks are done for the school year. Every sub's days are tracked against the state's yearly caps.",
  "substitute-teacher-staffing-nevada":
    "For districts and charter schools. Each sub holds a Nevada Department of Education sub license backed by state and FBI fingerprint checks. Vacancy jobs are tracked against the 60-day limit.",
  "substitute-teacher-staffing-utah":
    "For districts and charter schools. Each sub is cleared before a first job through the fingerprint-based FBI and Bureau of Criminal Identification check. Utah requires it of staffing-service contract staff.",
  "substitute-teacher-staffing-iowa":
    "For districts and accredited nonpublic schools. Each sub holds the Board of Educational Examiners sub authorization or sub license that fits the job. The 10-day and 90-day limits are tracked for every one.",
  "substitute-teacher-staffing-arkansas":
    "For districts, open-enrollment charter schools, and education service co-ops. Each sub is cleared through state and FBI fingerprint checks and the Child Maltreatment Central Registry. DESE requires this of third-party staffing vendors.",
  "substitute-teacher-staffing-kansas":
    "For unified school districts and charter schools. Each sub holds a KSDE sub or emergency sub license backed by KBI and FBI fingerprint checks. Every job is tracked against the day limit that matches the sub's license.",
  "substitute-teacher-staffing-nebraska":
    "For districts and approved private schools. Each sub holds a Nebraska teaching certificate or a Department of Education sub permit. Every Local Substitute Permit holder's days count against the 90-day limit in your system.",
  "substitute-teacher-staffing-new-mexico":
    "For districts and charter schools. Each sub holds a Public Education Department sub certificate or a New Mexico teaching license. Each is cleared through the fingerprint-based check state law requires of contractors' staff.",
  "substitute-teacher-staffing-idaho":
    "For districts and public charter schools. Each sub is fingerprinted for the state, FBI, and sex offender registry check. Idaho requires it of sub staff and contractors with unsupervised student contact.",
  "substitute-teacher-staffing-montana":
    "For Montana school districts. Each sub is fingerprinted for the national background check required before anyone has unsupervised contact with students. Every long job is tracked against the 35-consecutive-day line.",
  "substitute-teacher-staffing-wyoming":
    "For Wyoming school districts. Each sub holds a Professional Teaching Standards Board Substitute Teacher Permit. It comes with the fingerprint check the board requires before it issues one.",
  "substitute-teacher-staffing-north-dakota":
    "For North Dakota school districts. Each sub holds an Education Standards and Practices Board license or interim sub license, backed by a BCI and FBI fingerprint check. Every interim sub's class days are tracked against the 30-day line.",
  "substitute-teacher-staffing-south-dakota":
    "For districts and accredited schools. Each sub is fingerprinted for the DCI and FBI check the state requires of school hires. Every vacancy job is tracked against the 45-cumulative-day long-term sub limit.",
  "substitute-teacher-staffing-new-hampshire":
    "For school administrative units, districts, and chartered public schools. Each sub is cleared through the state police and FBI fingerprint check RSA 189:13-a requires of contractors' staff. Every job is tracked against the 20-consecutive-day line.",
  "substitute-teacher-staffing-vermont":
    "For supervisory unions, districts, and approved independent schools. Each sub is cleared through the fingerprint-based record and registry checks the state requires of contractors' staff. Every unlicensed sub's days are tracked against the 30-student-day line.",
  "substitute-teacher-staffing-maine":
    "For school administrative units and approved private schools. Each sub holds the Department of Education clearance Maine requires of subs and contracted service providers. Every long job is tracked against the six-consecutive-week line.",
  "substitute-teacher-staffing-rhode-island":
    "For districts, charter schools, and private schools. Each sub meets the RIDE day-to-day sub standard. Each is cleared through the national and state fingerprint check required of staff hired by a school's contractors.",
  "substitute-teacher-staffing-west-virginia":
    "For county school systems and public charter schools. Each sub holds the WVDE sub permit that matches the job. Each classroom's days in a row are tracked against that permit's limit.",
  "substitute-teacher-staffing-mississippi":
    "For public school districts and charter schools. Each sub is fingerprinted for the state and FBI check and the child abuse registry check. State law requires both of private firms that supply subs to districts.",
  "substitute-teacher-staffing-hawaii":
    "For public charter schools and Department of Education schools. Sub certificates, fingerprint and criminal history clearance, and a current TB clearance are verified before a first job.",
  "substitute-teacher-staffing-alaska":
    "For Alaska school districts. Teacher certificates are verified for any absence known to run past 20 in-session days. Every long job is matched to a certified or retired-certificate sub.",

  // Special education by state
  "special-education-staffing-pennsylvania":
    "Based in Wayne, PA. PDE-certified special ed teachers, case managers, instructional paras, personal care assistants, and related service providers. For districts, charters, and Intermediate Units. Certificates are verified for the job, and Act 34, 151, and 114 clearances are done before you interview.",
  "special-education-staffing-new-jersey":
    "Teachers of students with disabilities, in-class resource and special class teachers, classroom aides, and related service providers. For districts, charter schools, and renaissance schools. Each endorsement is matched to the N.J.A.C. 6A:14 program, and the criminal history review is done before you interview.",
  "special-education-staffing-washington-dc":
    "For DCPS schools and DC public charter LEAs. Certified special ed teachers, case managers, dedicated and one-on-one aides, and related service providers. We filled 100% of certified special ed teacher roles at IDEA Public Charter School. We present four qualified candidates per opening at Cesar Chavez Public Charter School.",
  "special-education-staffing-new-york":
    "Certified Students with Disabilities teachers, integrated co-teaching and special class teachers, teaching assistants, and related service providers. For districts, BOCES, and charter schools. Each NYSED certificate is matched to the Part 200 setting, and fingerprint clearance is done before you interview.",

  // Paraprofessionals by state
  "paraprofessional-staffing-pennsylvania":
    "Instructional paras, personal care assistants, 1:1 aides, and classroom aides. For districts, charters, and Intermediate Units. Every para is screened against the 22 Pa. Code § 14.105 standard and cleared under Acts 34, 151, and 114. Paid weekly, every Friday, and temp-to-perm: converting a worker to your own staff is free after 800 hours worked.",
  "paraprofessional-staffing-new-jersey":
    "Classroom aides, teacher aides, personal aides, and paras. For districts, charter schools, and renaissance schools. Every aide is cleared through the NJ criminal history review and screened for the IEP role. Paid weekly, every Friday, and temp-to-perm: converting a worker to your own staff is free after 800 hours worked.",
  "paraprofessional-staffing-delaware":
    "Instructional and service paraeducators, 1:1 aides, and RBTs. For districts and charter schools, with our deepest record at Odyssey Public Charter School in Wilmington. Each is matched to the right Paraeducator Permit, cleared through the SBI, the FBI, and the Child Protection Registry, and paid weekly, every Friday.",
  "paraprofessional-staffing-maryland":
    "Paras, paraeducators, 1:1 aides, and special ed classroom aides. For MD school systems and charter schools. Each is screened against the federal Title I standard and run through the job history review the state requires of contracting agencies. Paid weekly, every Friday, and temp-to-perm: converting a worker to your own staff is free after 800 hours worked.",
  "paraprofessional-staffing-washington-dc":
    "Paras, dedicated aides, and one-on-one aides. For DCPS schools and DC public charter LEAs. We present four qualified candidates per opening at Cesar Chavez Public Charter School, dedicated aides among them. At IDEA Public Charter School, our partnership covers one-on-one aides, subs, and certified special ed teachers.",
  "paraprofessional-staffing-new-york":
    "Certified teaching assistants, teacher aides, 1:1 aides, and special class paras. For districts, BOCES, and charter schools. Each is matched to the right NYSED role and fingerprint-cleared. Paid weekly, every Friday, and temp-to-perm, free after 800 hours worked, so your 12:1+1 and 8:1+1 rooms stay staffed.",
};
