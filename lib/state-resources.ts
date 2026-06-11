export type StateCode = string;

export type StateOption = {
  code: StateCode;
  name: string;
};

export type StateResourceProfile = {
  code: StateCode;
  name: string;
  launchDepth: "Comprehensive" | "Starter";
  specialEducationAgency: string;
  schoolGuidance: string[];
  professionalDevelopmentGuidance: string[];
  resourceCategories: string[];
  verificationReminder: string;
};

export const defaultStateCode: StateCode = "NJ";

export const stateOptions: StateOption[] = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" }
];

export const stateProfiles: StateResourceProfile[] = [
  {
    code: "NJ",
    name: "New Jersey",
    launchDepth: "Comprehensive",
    specialEducationAgency: "NJDOE special education guidance and N.J.A.C. 6A:14",
    schoolGuidance: [
      "Use district procedures alongside IDEA, NJDOE guidance, and N.J.A.C. 6A:14.",
      "CST workflow, referral planning, timeline reminders, eligibility discussion, social history, and parent meeting preparation are available as the most complete launch-state content.",
      "Community resource guidance can reference PerformCare, NJ 211, NJ FamilyCare, Early Intervention, transportation, utility, housing, food, and crisis categories."
    ],
    professionalDevelopmentGuidance: [
      "Prioritize NJ CST roles, special education workflow, timeline verification, eligibility discussions, and parent-friendly meeting communication.",
      "Use NJ-specific case simulations for referral, evaluation planning, eligibility, IEP, reevaluation, attendance, and community referral practice.",
      "Verify current requirements with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."
    ],
    resourceCategories: ["CST workflow", "N.J.A.C. 6A:14", "NJDOE", "PerformCare", "NJ 211", "NJ FamilyCare", "Early Intervention", "NJ TRANSIT"],
    verificationReminder: "Verify timelines, notices, eligibility criteria, and procedural requirements with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."
  },
  {
    code: "PA",
    name: "Pennsylvania",
    launchDepth: "Starter",
    specialEducationAgency: "Pennsylvania Department of Education special education guidance",
    schoolGuidance: [
      "Use local education agency procedures and Pennsylvania Department of Education guidance when adapting school social work tools.",
      "State-specific workflow content is a starter framework and should be verified before use.",
      "Use public agency information only; do not enter family-identifying details into AdaptSW."
    ],
    professionalDevelopmentGuidance: [
      "Use PA-focused simulations to practice referral questions, parent communication, consultation, and documentation with local verification.",
      "Build learning goals around state guidance review, district procedures, mandated reporting, school attendance, and interagency collaboration."
    ],
    resourceCategories: ["PDE guidance", "Intermediate units", "county behavioral health", "child welfare", "attendance supports", "crisis supports"],
    verificationReminder: "Verify with current Pennsylvania Department of Education guidance, local education agency procedures, and applicable state/local rules."
  },
  {
    code: "DE",
    name: "Delaware",
    launchDepth: "Starter",
    specialEducationAgency: "Delaware Department of Education special education guidance",
    schoolGuidance: [
      "Use Delaware Department of Education guidance and district procedures when adapting school-based resources.",
      "State-specific content is a starter framework for future expansion.",
      "Keep resource use educational and de-identified."
    ],
    professionalDevelopmentGuidance: [
      "Use DE-focused practice to review school collaboration, special education process awareness, family engagement, and referral pathways.",
      "Add district-verified timelines, forms, and resource contacts before relying on state-specific details."
    ],
    resourceCategories: ["Delaware DOE guidance", "district procedures", "behavioral health", "child welfare", "early childhood", "crisis supports"],
    verificationReminder: "Verify with current Delaware Department of Education guidance, district procedures, and applicable state/local rules."
  },
  {
    code: "NY",
    name: "New York",
    launchDepth: "Starter",
    specialEducationAgency: "New York State Education Department special education guidance",
    schoolGuidance: [
      "Use NYSED guidance and district procedures when adapting school social work and special education resources.",
      "State-specific content is a starter framework for future expansion.",
      "Verify school, community, and reporting processes locally before sharing resources."
    ],
    professionalDevelopmentGuidance: [
      "Use NY-focused simulations to practice school consultation, special education process awareness, documentation, and parent communication.",
      "Add district-verified procedures and current state guidance before using state-specific details operationally."
    ],
    resourceCategories: ["NYSED guidance", "district procedures", "county services", "behavioral health", "child welfare", "crisis supports"],
    verificationReminder: "Verify with current NYSED guidance, district procedures, and applicable state/local rules."
  }
];

export function getStateProfile(code?: string | null) {
  const profile = stateProfiles.find((item) => item.code === code);
  if (profile) return profile;

  const state = stateOptions.find((item) => item.code === code) ?? stateOptions.find((item) => item.code === defaultStateCode)!;
  return {
    code: state.code,
    name: state.name,
    launchDepth: "Starter",
    specialEducationAgency: `${state.name} state education and licensing agencies`,
    schoolGuidance: [
      `${state.name} is ready for future state-specific expansion through the State Resource Center.`,
      "Use district procedures and current official agency guidance before applying state-specific requirements.",
      "Keep all drafting de-identified and use public agency/resource information only."
    ],
    professionalDevelopmentGuidance: [
      `Build ${state.name}-specific professional learning pathways by adding official licensing, NASW chapter, crisis, DOE, and community resources to the state resource database.`,
      "Use current official agency sources, supervision, and local procedures for operational decisions."
    ],
    resourceCategories: ["Future state expansion", "official agency verification", "district procedures", "licensing", "community supports"],
    verificationReminder: `Verify information with current ${state.name} official agency resources, district procedures, and applicable state/local rules.`
  } satisfies StateResourceProfile;
}
