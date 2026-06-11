export type AccessTier = "Free Trial" | "Pro" | "Team";
export type FeatureGate = { tier: AccessTier; priceLabel: string; summary: string; aiGenerations: string; downloads: string; resourceAccess: string; savedDrafts: string; assessmentExports: string; highlights: string[]; cta: string };

export const featureGates: FeatureGate[] = [
  { tier: "Free Trial", priceLabel: "7 days free", summary: "Explore AdaptSW before choosing a paid plan.", aiGenerations: "5 AI generations", downloads: "5 downloads", resourceAccess: "Selected starter resources", savedDrafts: "Up to 10 de-identified items", assessmentExports: "Preview only", highlights: ["No credit card in this starter flow", "Core dashboard and tool access", "De-identified drafting"], cta: "Start 7-Day Trial" },
  { tier: "Pro", priceLabel: "Founding Member Price", summary: "Lock in your rate as an early AdaptSW member.", aiGenerations: "Unlimited AI generations", downloads: "Unlimited downloads", resourceAccess: "Full School Toolkit", savedDrafts: "Full Clinical Toolkit", assessmentExports: "Word and PDF exports", highlights: ["PD Coach 3.0", "AdaptSW Copilot", "Saved Library"], cta: "Choose Pro" },
  { tier: "Team", priceLabel: "Coming soon", summary: "A future shared workspace for schools, agencies, supervisors, and multidisciplinary teams.", aiGenerations: "Supervisor dashboard", downloads: "Shared resource libraries", resourceAccess: "Agency templates", savedDrafts: "Team document sharing", assessmentExports: "Usage analytics", highlights: [], cta: "Join Team Waitlist" }
];
export const noPhiFeatureGateCopy = "No Client Records. No EHR. No PHI Storage. No PII Collection.";
