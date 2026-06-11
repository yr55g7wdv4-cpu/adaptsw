export type LegalPageKey = "privacy" | "terms" | "no-phi" | "crisis" | "professional" | "ai-use";
export const legalPages: Record<LegalPageKey, { title: string; description: string; sections: Array<{ title: string; body: string[] }> }> = {
  privacy: { title: "Privacy Policy", description: "A plain-language starter privacy notice for AdaptSW user testing.", sections: [
    { title: "Data minimization", body: ["AdaptSW is designed for de-identified educational drafting, professional support, and resource use. Users must not enter student, client, parent, or family names, dates of birth, IDs, addresses, phone numbers, email addresses, or identifiable case details.", "Public agency directory information may be displayed as a resource and is not treated as a private client record."] },
    { title: "Account and saved-resource data", body: ["Authentication and saved-resource features may use Supabase. Saved content should contain de-identified professional material only. Users are responsible for reviewing content before saving.", "This starter notice should be reviewed by qualified privacy counsel before commercial launch."] },
    { title: "Official references", body: ["Consult HHS de-identification guidance, the U.S. Department of Education FERPA resources, and applicable organizational policies when determining privacy obligations."] }
  ] },
  terms: { title: "Terms of Use", description: "Conditions for responsible professional use of AdaptSW.", sections: [
    { title: "Permitted use", body: ["AdaptSW supports educational resources, professional development, de-identified drafting, and decision support. It is not an EHR, client-record system, emergency service, law firm, medical provider, or substitute for supervision."] },
    { title: "User responsibilities", body: ["Users must verify generated content, follow scope of practice, obtain required supervision and consent, and comply with agency, district, state, federal, licensing, and professional requirements.", "Users may not enter identifying student, client, or family information."] },
    { title: "No guarantees", body: ["Generated content may be incomplete or inaccurate. AdaptSW does not guarantee outcomes, legal compliance, eligibility, diagnosis, reimbursement, or clinical suitability."] }
  ] },
  "no-phi": { title: "No PHI / No PII Policy", description: "AdaptSW's core rule for de-identified use.", sections: [
    { title: "Information that must not be entered", body: ["Do not enter names, dates of birth, student or client IDs, addresses, phone numbers, email addresses, account numbers, photographs, exact dates linked to an individual, or unique details that could reasonably identify a student, client, or family."] },
    { title: "De-identified use", body: ["Use general age, grade band, setting, observable concern, strengths, needs, barriers, and non-identifying context only.", "Removing obvious fields does not guarantee de-identification when remaining details could identify someone. Follow HHS guidance and organizational policy."] }
  ] },
  crisis: { title: "Crisis Disclaimer", description: "Emergency and mandated-reporting boundaries for AdaptSW.", sections: [
    { title: "Not an emergency service", body: ["AdaptSW does not monitor entries and cannot respond to emergencies. For imminent danger or a medical emergency, contact local emergency services. In the United States, call or text 988 for Suicide & Crisis Lifeline support."] },
    { title: "Professional response", body: ["For suicide risk, self-harm, abuse or neglect, threats, violence, or other urgent concerns, stop routine drafting and follow agency or school crisis policy, mandated-reporting law, supervision requirements, and local emergency procedures."] }
  ] },
  professional: { title: "Professional Disclaimer", description: "The role of professional judgment when using AdaptSW.", sections: [
    { title: "Support, not determination", body: ["AdaptSW does not provide legal or medical advice, establish diagnosis, determine special-education eligibility, replace assessment, prescribe treatment, or make safety decisions.", "Recommendations must be reviewed by appropriately qualified professionals using comprehensive information and current standards."] },
    { title: "Local requirements control", body: ["Follow approved agency and district systems, supervision, professional ethics, official assessment publishers, state and federal law, collective agreements, and organizational procedure."] }
  ] },
  "ai-use": { title: "AI Use Disclaimer", description: "Responsible review of AI-assisted drafts and recommendations.", sections: [
    { title: "Human review required", body: ["AI output may contain errors, omissions, outdated information, inappropriate assumptions, or fabricated references. Review, edit, verify, and contextualize every output before use."] },
    { title: "Appropriate reliance", body: ["Do not rely on AI output as the sole basis for diagnosis, eligibility, crisis response, mandated reporting, legal interpretation, treatment, placement, or disciplinary decisions.", "Use original professional reasoning and document the actual sources, observations, collaboration, and data relied upon."] }
  ] }
};
