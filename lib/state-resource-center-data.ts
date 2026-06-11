import { stateOptions } from "@/lib/state-resources";

export type StateResourceCategory =
  | "Licensing Resources"
  | "NASW Resources"
  | "Crisis Resources"
  | "School Social Work Resources"
  | "Community Resources";

export type StateResourceEntry = {
  id: string;
  state_code: string;
  state_name: string;
  category: StateResourceCategory;
  resource_type: string;
  title: string;
  description: string;
  url: string;
  source_label: string;
  tags: string[];
  sort_order: number;
};

export const stateResourceCategories: StateResourceCategory[] = [
  "Licensing Resources",
  "NASW Resources",
  "Crisis Resources",
  "School Social Work Resources",
  "Community Resources"
];

export const fallbackStateResourceEntries: StateResourceEntry[] = [
  resource("nj-licensing-board", "NJ", "Licensing Resources", "Licensing board", "New Jersey State Board of Social Work Examiners", "Official licensing board for New Jersey social work credentials.", "https://www.njconsumeraffairs.gov/sw", "NJ Division of Consumer Affairs", ["licensing", "board"], 10),
  resource("nj-license-verification", "NJ", "Licensing Resources", "License verification link", "New Jersey License Verification", "Official verification page for New Jersey social work licenses.", "https://www.njconsumeraffairs.gov/sw/Pages/verification.aspx", "NJ Division of Consumer Affairs", ["verification", "license lookup"], 20),
  resource("nj-license-renewal", "NJ", "Licensing Resources", "Renewal information", "New Jersey License Renewal", "Renewal application and licensing update information from the New Jersey board.", "https://www.njconsumeraffairs.gov/sw/Pages/applications.aspx", "NJ Division of Consumer Affairs", ["renewal", "applications"], 30),
  resource("nj-nasw-chapter", "NJ", "NASW Resources", "State NASW chapter", "NASW New Jersey Chapter", "State chapter resources, advocacy, training, membership, and professional updates.", "https://naswnj.socialworkers.org/", "NASW-NJ", ["NASW", "membership", "training"], 40),
  resource("nj-988", "NJ", "Crisis Resources", "988", "988 Suicide & Crisis Lifeline", "National crisis support resource available by calling or texting 988.", "https://988lifeline.org/", "988 Lifeline", ["988", "crisis"], 50),
  resource("nj-mental-health", "NJ", "Crisis Resources", "State mental health resources", "NJ Department of Human Services Division of Mental Health and Addiction Services", "State behavioral health information and service pathways.", "https://www.nj.gov/humanservices/dmhas/", "NJ DHS", ["mental health", "addiction"], 60),
  resource("nj-child-welfare", "NJ", "Crisis Resources", "Child welfare contacts", "NJ Child Protection and Permanency", "Official child protection and child welfare agency information.", "https://www.nj.gov/dcf/about/divisions/dcpp/", "NJ DCF", ["child welfare", "reporting"], 70),
  resource("nj-doe", "NJ", "School Social Work Resources", "State DOE links", "New Jersey Department of Education", "Official NJDOE school and education guidance.", "https://www.nj.gov/education/", "NJDOE", ["DOE", "school"], 80),
  resource("nj-special-education", "NJ", "School Social Work Resources", "Special education resources", "NJDOE Special Education", "New Jersey special education guidance, parent resources, and compliance information.", "https://www.nj.gov/education/specialed/", "NJDOE", ["special education", "IDEA", "CST"], 90),
  resource("nj-idea", "NJ", "School Social Work Resources", "IDEA resources", "IDEA Official Site", "Federal IDEA information to pair with state and district procedures.", "https://sites.ed.gov/idea/", "U.S. Department of Education", ["IDEA", "federal"], 100),
  resource("nj-autism", "NJ", "Community Resources", "Autism resources", "Autism New Jersey", "Statewide autism education, advocacy, and family support resource.", "https://www.autismnj.org/", "Autism New Jersey", ["autism", "family support"], 110),
  resource("nj-ddd", "NJ", "Community Resources", "Developmental disability services", "NJ Division of Developmental Disabilities", "Official state developmental disability services information.", "https://www.nj.gov/humanservices/ddd/", "NJ DHS", ["developmental disabilities", "DDD"], 120),
  resource("nj-family-support", "NJ", "Community Resources", "Family support organizations", "NJ 211", "Public information and referral resource for health, human services, housing, food, and crisis support.", "https://www.nj211.org/", "NJ 211", ["family support", "referrals"], 130),

  resource("pa-licensing-board", "PA", "Licensing Resources", "Licensing board", "Pennsylvania State Board of Social Workers, Marriage and Family Therapists and Professional Counselors", "Official licensing board for Pennsylvania social work credentials.", "https://www.pa.gov/agencies/dos/department-and-offices/bpoa/boards-commissions/social-workers-marriage-family-therapists-professional-counselors.html", "PA Department of State", ["licensing", "board"], 10),
  resource("pa-license-verification", "PA", "Licensing Resources", "License verification link", "Pennsylvania License Verification", "Official Pennsylvania professional license verification through PALS.", "https://www.pa.gov/agencies/dos/programs/professional-licensing/verify-a-professional", "PA Department of State", ["verification", "PALS"], 20),
  resource("pa-renewal", "PA", "Licensing Resources", "Renewal information", "Pennsylvania Professional Licensing", "Official professional licensing, renewal, and PALS access information.", "https://www.pa.gov/agencies/dos/programs/professional-licensing.html", "PA Department of State", ["renewal", "PALS"], 30),
  resource("pa-nasw", "PA", "NASW Resources", "State NASW chapter", "NASW Pennsylvania Chapter", "Pennsylvania chapter membership, continuing education, advocacy, and training opportunities.", "https://www.nasw-pa.org/", "NASW-PA", ["NASW", "training", "membership"], 40),
  resource("pa-988", "PA", "Crisis Resources", "988", "988 Suicide & Crisis Lifeline", "National crisis support resource available by calling or texting 988.", "https://988lifeline.org/", "988 Lifeline", ["988", "crisis"], 50),
  resource("pa-mental-health", "PA", "Crisis Resources", "State mental health resources", "Pennsylvania Mental Health and Substance Use Disorder Services", "State mental health and substance use service information.", "https://www.pa.gov/agencies/dhs/resources/mental-health-substance-use-disorder.html", "PA DHS", ["mental health", "substance use"], 60),
  resource("pa-child-welfare", "PA", "Crisis Resources", "Child welfare contacts", "Pennsylvania ChildLine", "Official child abuse reporting and child welfare contact information.", "https://www.pa.gov/agencies/dhs/resources/keep-kids-safe/childline.html", "PA DHS", ["child welfare", "reporting"], 70),
  resource("pa-doe", "PA", "School Social Work Resources", "State DOE links", "Pennsylvania Department of Education", "Official Pennsylvania education and school guidance.", "https://www.pa.gov/agencies/education.html", "PDE", ["DOE", "school"], 80),
  resource("pa-special-education", "PA", "School Social Work Resources", "Special education resources", "Pennsylvania Special Education", "State special education information and resources.", "https://www.pa.gov/agencies/education/programs-and-services/special-education.html", "PDE", ["special education", "IDEA"], 90),
  resource("pa-community", "PA", "Community Resources", "Family support organizations", "PA 211", "Public information and referral for local community resources.", "https://www.pa211.org/", "PA 211", ["family support", "referrals"], 100),

  resource("de-licensing-board", "DE", "Licensing Resources", "Licensing board", "Delaware Board of Social Work Examiners", "Official Delaware social work licensing board information.", "https://dpr.delaware.gov/boards/socialworkers/", "Delaware DPR", ["licensing", "board"], 10),
  resource("de-license-verification", "DE", "Licensing Resources", "License verification link", "Delaware License Look-Up", "Official Delaware professional license verification.", "https://delpros.delaware.gov/oh_verifylicense", "Delaware DPR", ["verification", "license lookup"], 20),
  resource("de-renewal", "DE", "Licensing Resources", "Renewal information", "Delaware Social Work Renewal", "Official renewal information for Delaware social work licenses.", "https://dpr.delaware.gov/boards/socialworkers/renewal/", "Delaware DPR", ["renewal"], 30),
  resource("de-nasw", "DE", "NASW Resources", "State NASW chapter", "NASW Delaware Chapter", "Delaware chapter information through NASW chapter resources.", "https://www.socialworkers.org/About/Chapters/Find-a-Chapter", "NASW", ["NASW", "membership"], 40),
  resource("de-988", "DE", "Crisis Resources", "988", "988 Suicide & Crisis Lifeline", "National crisis support resource available by calling or texting 988.", "https://988lifeline.org/", "988 Lifeline", ["988", "crisis"], 50),
  resource("de-mental-health", "DE", "Crisis Resources", "State mental health resources", "Delaware Division of Substance Abuse and Mental Health", "State behavioral health and substance use service information.", "https://dhss.delaware.gov/dsamh/", "Delaware DHSS", ["mental health", "substance use"], 60),
  resource("de-child-welfare", "DE", "Crisis Resources", "Child welfare contacts", "Delaware Report Child Abuse and Neglect", "Official child abuse and neglect reporting information.", "https://kids.delaware.gov/family-services/report-child-abuse/", "Delaware DSCYF", ["child welfare", "reporting"], 70),
  resource("de-doe", "DE", "School Social Work Resources", "State DOE links", "Delaware Department of Education", "Official Delaware education and school guidance.", "https://education.delaware.gov/", "Delaware DOE", ["DOE", "school"], 80),
  resource("de-special-education", "DE", "School Social Work Resources", "Special education resources", "Delaware Exceptional Children Resources", "State special education and exceptional children resources.", "https://education.delaware.gov/families/special_education/", "Delaware DOE", ["special education", "IDEA"], 90),
  resource("de-community", "DE", "Community Resources", "Family support organizations", "Delaware 211", "Public information and referral for local community resources.", "https://delaware211.org/", "Delaware 211", ["family support", "referrals"], 100),

  resource("ny-licensing-board", "NY", "Licensing Resources", "Licensing board", "New York State Education Department Office of the Professions", "Official New York social work licensing information.", "https://www.op.nysed.gov/professions/social-work", "NYSED Office of the Professions", ["licensing", "board"], 10),
  resource("ny-license-verification", "NY", "Licensing Resources", "License verification link", "New York Professional License Verification", "Official New York professional verification search.", "https://www.op.nysed.gov/verification-search", "NYSED Office of the Professions", ["verification", "license lookup"], 20),
  resource("ny-renewal", "NY", "Licensing Resources", "Renewal information", "New York LMSW License Information", "New York LMSW registration, verification, and renewal links.", "https://www.op.nysed.gov/licensed-master-social-worker", "NYSED Office of the Professions", ["renewal", "registration"], 30),
  resource("ny-nasw", "NY", "NASW Resources", "State NASW chapter", "NASW New York Chapter", "New York chapter membership, advocacy, professional updates, and training information.", "https://naswny.socialworkers.org/", "NASW-NY", ["NASW", "training", "membership"], 40),
  resource("ny-988", "NY", "Crisis Resources", "988", "988 Suicide & Crisis Lifeline", "National crisis support resource available by calling or texting 988.", "https://988lifeline.org/", "988 Lifeline", ["988", "crisis"], 50),
  resource("ny-mental-health", "NY", "Crisis Resources", "State mental health resources", "New York State Office of Mental Health", "State mental health information, programs, and resources.", "https://omh.ny.gov/", "NYS OMH", ["mental health"], 60),
  resource("ny-child-welfare", "NY", "Crisis Resources", "Child welfare contacts", "New York State Child Protective Services", "Official child protective services information and mandated reporter guidance.", "https://ocfs.ny.gov/programs/cps/", "NYS OCFS", ["child welfare", "reporting"], 70),
  resource("ny-doe", "NY", "School Social Work Resources", "State DOE links", "New York State Education Department", "Official New York education and school guidance.", "https://www.nysed.gov/", "NYSED", ["DOE", "school"], 80),
  resource("ny-special-education", "NY", "School Social Work Resources", "Special education resources", "NYSED Special Education", "State special education policy, resources, and guidance.", "https://www.nysed.gov/special-education", "NYSED", ["special education", "IDEA"], 90),
  resource("ny-community", "NY", "Community Resources", "Family support organizations", "New York 211", "Public information and referral for local community resources.", "https://www.211ny.org/", "211 NY", ["family support", "referrals"], 100)
];

export const stateResourceStateOptions = stateOptions;

function resource(
  id: string,
  stateCode: string,
  category: StateResourceCategory,
  resourceType: string,
  title: string,
  description: string,
  url: string,
  sourceLabel: string,
  tags: string[],
  sortOrder: number
): StateResourceEntry {
  const state = stateOptions.find((item) => item.code === stateCode);
  return {
    id,
    state_code: stateCode,
    state_name: state?.name ?? stateCode,
    category,
    resource_type: resourceType,
    title,
    description,
    url,
    source_label: sourceLabel,
    tags,
    sort_order: sortOrder
  };
}
