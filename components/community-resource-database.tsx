"use client";

import { Copy } from "lucide-react";
import { useMemo, useState } from "react";
import { PrivacyWarning } from "@/components/privacy-warning";

type CommunityResource = {
  title: string;
  category: string;
  county: string;
  age: string;
  insurance: string;
  urgency: string;
  description: string;
  eligibility: string;
  companyName: string;
  phone: string;
  address: string;
  website: string;
  referralSteps: string;
  suggestedUse: string;
};

const resources: CommunityResource[] = [
  { title: "Food and Basic Needs Search", category: "Food", county: "New Jersey", age: "All ages", insurance: "Not required", urgency: "Routine", description: "Statewide search and phone support for food pantries, meal programs, SNAP help, and basic needs.", eligibility: "Varies by pantry or program; some providers may request proof of residence, income, or household size.", companyName: "NJ 211 Partnership", phone: "Dial 2-1-1 or 1-877-652-1148", address: "Statewide phone and online referral service", website: "https://www.nj211.org", referralSteps: "Search by ZIP code or call 2-1-1, confirm pantry hours, transportation, and documents before sharing the referral.", suggestedUse: "Use when families report food insecurity, limited basic needs, or need help identifying local pantry options." },
  { title: "Housing Stabilization Intake", category: "Housing", county: "New Jersey", age: "Family", insurance: "Not required", urgency: "Urgent", description: "Statewide starting point for housing, shelter, eviction prevention, and county coordinated entry information.", eligibility: "Varies by county, household status, income, documentation, and program availability.", companyName: "NJ 211 Partnership", phone: "Dial 2-1-1 or 1-877-652-1148", address: "Statewide phone and online referral service", website: "https://www.nj211.org/housing", referralSteps: "Use county and urgency filters, then follow local coordinated entry or emergency housing procedures.", suggestedUse: "Use for housing instability, eviction concerns, shelter questions, or family displacement planning." },
  { title: "Utility Assistance Programs", category: "Utilities", county: "New Jersey", age: "Family", insurance: "Not required", urgency: "Routine", description: "Information for LIHEAP, USF, PAGE, Lifeline, and other utility assistance options.", eligibility: "Income, household, utility account, and program rules may apply.", companyName: "New Jersey Board of Public Utilities", phone: "Call 2-1-1 for referral help", address: "44 South Clinton Avenue, Trenton, NJ 08625", website: "https://www.nj.gov/bpu/assistance/programs/", referralSteps: "Review the assistance program, note application deadlines, and remind families to contact the utility company for shutoff concerns.", suggestedUse: "Use when utility shutoff, heating/cooling, or household energy costs are affecting school stability." },
  { title: "Youth Behavioral Health Access", category: "Mental Health", county: "New Jersey", age: "Youth under 21", insurance: "Varies", urgency: "Routine/Urgent", description: "Single point of access for publicly funded youth behavioral health, substance use, intellectual/developmental disability, and related support services in New Jersey.", eligibility: "Service criteria, age requirements, clinical need, and availability vary.", companyName: "PerformCare New Jersey", phone: "1-877-652-7624", address: "300 Horizon Drive, Suite 306, Robbinsville, NJ 08691-1919", website: "https://www.performcarenj.org", referralSteps: "Call with caregiver participation when appropriate, clarify urgency, and follow district procedures for safety concerns.", suggestedUse: "Use when caregivers need help accessing youth behavioral health or developmental support pathways." },
  { title: "Mobile Response Support", category: "Mobile Response", county: "New Jersey", age: "Youth under 21", insurance: "Varies", urgency: "Immediate", description: "Urgent youth behavioral health response pathway accessed through New Jersey's Children's System of Care.", eligibility: "Confirm current criteria with PerformCare and follow local crisis procedures.", companyName: "PerformCare New Jersey", phone: "1-877-652-7624", address: "300 Horizon Drive, Suite 306, Robbinsville, NJ 08691-1919", website: "https://www.performcarenj.org", referralSteps: "Follow emergency, caregiver notification, and district crisis protocols before or alongside any referral.", suggestedUse: "Use only alongside district safety procedures for urgent behavioral health concerns requiring immediate support." },
  { title: "Early Intervention Referral", category: "Early Intervention", county: "New Jersey", age: "Birth to 3", insurance: "Varies", urgency: "Routine", description: "Statewide referral access for evaluation and early intervention services for infants and toddlers with suspected developmental delays.", eligibility: "Child must be under age 3 and meet New Jersey Early Intervention System criteria after evaluation.", companyName: "New Jersey Early Intervention System", phone: "1-888-653-4463", address: "Statewide referral system with county-based providers", website: "https://www.nj.gov/health/fhs/eis/for-families/when/", referralSteps: "Discuss referral with the caregiver, provide the statewide number, and document that referral does not require the family to participate.", suggestedUse: "Use when preschool transition planning or sibling/family concerns suggest developmental screening support for children under 3." },
  { title: "PerformCare Developmental Disability Access", category: "PerformCare", county: "New Jersey", age: "Youth under 21", insurance: "Varies", urgency: "Routine/Urgent", description: "Access pathway for New Jersey Children's System of Care developmental disability and family support services.", eligibility: "Eligibility and documentation requirements vary by service type.", companyName: "PerformCare New Jersey", phone: "1-877-652-7624; TTY 1-866-896-6975", address: "300 Horizon Drive, Suite 306, Robbinsville, NJ 08691-1919", website: "https://www.performcarenj.org/families/disability/index.aspx", referralSteps: "Review caregiver consent, service fit, required documentation, and whether the family should complete an online application.", suggestedUse: "Use when families ask about developmental disability services, respite, family support, or Children's System of Care access." },
  { title: "Family Support and Health Coverage", category: "Family Support", county: "New Jersey", age: "Family", insurance: "Medicaid/private/sliding scale", urgency: "Routine", description: "Health coverage and family support starting point for uninsured or underinsured children and families.", eligibility: "Income, household, immigration, and program rules apply.", companyName: "NJ FamilyCare", phone: "1-800-701-0710; TTY 711", address: "Statewide online and phone application support", website: "https://www.njfamilycare.org", referralSteps: "Provide the application website or phone number, encourage the family to gather income and household information, and avoid collecting identifying details in AdaptSW.", suggestedUse: "Use when health coverage gaps, insurance barriers, or care access concerns affect student well-being." },
  { title: "Transportation Barrier Support", category: "Transportation", county: "New Jersey", age: "Family", insurance: "Not required", urgency: "Routine", description: "Reduced fare and transportation support starting point for eligible riders and families facing access barriers.", eligibility: "Reduced fare eligibility varies by age, disability status, and program rules.", companyName: "NJ TRANSIT Reduced Fare Office", phone: "973-491-7112", address: "One Penn Plaza East, 5th Floor, Newark, NJ 07105", website: "https://www.njtransit.com/schedules-and-fares/reduced-fare-program", referralSteps: "Check eligibility, review application instructions, and identify county transportation alternatives when the family does not qualify.", suggestedUse: "Use when transportation barriers affect attendance, appointments, caregiver meetings, or access to support services." },
  { title: "Crisis Support Contact Card", category: "Crisis", county: "United States", age: "All ages", insurance: "Not required", urgency: "Immediate", description: "Immediate emotional crisis support by call, text, or chat. Use emergency services for immediate danger.", eligibility: "Available for people experiencing suicidal, mental health, substance use, or emotional crisis concerns.", companyName: "988 Suicide & Crisis Lifeline", phone: "Call or text 988", address: "National crisis hotline and chat service", website: "https://988lifeline.org", referralSteps: "For imminent danger call 911 or follow district crisis protocols. Use 988 as a support option, not as a replacement for required emergency procedures.", suggestedUse: "Use as a crisis support contact option while following emergency services, mandated reporting, and district crisis protocols." }
];

const categories = ["All categories", "Food", "Housing", "Utilities", "Mental Health", "Mobile Response", "Early Intervention", "PerformCare", "Family Support", "Transportation", "Crisis"];
const urgencyOptions = ["Any urgency", "Routine", "Urgent", "Immediate"];
const insuranceOptions = ["Any insurance", "Not required", "Medicaid/private/sliding scale", "Varies"];

export function CommunityResourceDatabase() {
  const [need, setNeed] = useState("");
  const [age, setAge] = useState("");
  const [county, setCounty] = useState("");
  const [insurance, setInsurance] = useState(insuranceOptions[0]);
  const [urgency, setUrgency] = useState(urgencyOptions[0]);
  const [category, setCategory] = useState(categories[0]);

  const filtered = useMemo(() => {
    const haystack = (resource: CommunityResource) => `${resource.title} ${resource.category} ${resource.description} ${resource.eligibility} ${resource.companyName} ${resource.phone} ${resource.address} ${resource.website} ${resource.referralSteps} ${resource.suggestedUse}`.toLowerCase();
    return resources.filter((resource) => {
      const needMatch = !need.trim() || haystack(resource).includes(need.toLowerCase());
      const ageMatch = !age.trim() || resource.age.toLowerCase().includes(age.toLowerCase()) || resource.description.toLowerCase().includes(age.toLowerCase());
      const countyMatch = !county.trim() || resource.county.toLowerCase().includes(county.toLowerCase()) || resource.county === "All counties" || resource.county === "New Jersey" || resource.county === "United States";
      const insuranceMatch = insurance === "Any insurance" || resource.insurance.includes(insurance) || resource.insurance === "Varies";
      const urgencyMatch = urgency === "Any urgency" || resource.urgency.includes(urgency);
      const categoryMatch = category === "All categories" || resource.category === category;
      return needMatch && ageMatch && countyMatch && insuranceMatch && urgencyMatch && categoryMatch;
    });
  }, [age, category, county, insurance, need, urgency]);

  async function copyResource(resource: CommunityResource) {
    await navigator.clipboard.writeText(`${resource.title}\n${resource.description}\nEligibility: ${resource.eligibility}\nSuggested use: ${resource.suggestedUse}\nCompany: ${resource.companyName}\nPhone: ${resource.phone}\nAddress/service area: ${resource.address}\nWebsite: ${resource.website}\nReferral steps: ${resource.referralSteps}`);
  }

  return (
    <div>
      <PrivacyWarning extra="Use this as a local customization database. Confirm eligibility, phone numbers, county availability, and referral steps before sharing." />
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" placeholder="Search by need" value={need} onChange={(event) => setNeed(event.target.value)} />
          <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" placeholder="Age or age range" value={age} onChange={(event) => setAge(event.target.value)} />
          <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" placeholder="County" value={county} onChange={(event) => setCounty(event.target.value)} />
          <select className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          <select className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" value={insurance} onChange={(event) => setInsurance(event.target.value)}>{insuranceOptions.map((item) => <option key={item}>{item}</option>)}</select>
          <select className="focus-ring rounded-md border border-clinical-line px-3 py-2.5" value={urgency} onChange={(event) => setUrgency(event.target.value)}>{urgencyOptions.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
      </section>
      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((resource) => (
          <article key={resource.title} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{resource.category} / {resource.urgency}</p>
            <h2 className="mt-2 text-lg font-semibold text-navy-900">{resource.title}</h2>
            <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{resource.description}</p>
            <dl className="mt-4 space-y-3 text-sm text-clinical-ink/75">
              <div><dt className="font-semibold text-clinical-ink">Eligibility</dt><dd>{resource.eligibility}</dd></div>
              <div><dt className="font-semibold text-clinical-ink">Suggested use</dt><dd>{resource.suggestedUse}</dd></div>
              <div>
                <dt className="font-semibold text-clinical-ink">Contact information</dt>
                <dd className="mt-1 space-y-1">
                  <p><span className="font-medium">Company:</span> {resource.companyName}</p>
                  <p><span className="font-medium">Phone:</span> {resource.phone}</p>
                  <p><span className="font-medium">Address/service area:</span> {resource.address}</p>
                  <p>
                    <span className="font-medium">Website:</span>{" "}
                    <a className="text-navy-700 underline decoration-navy-300 underline-offset-2 hover:text-navy-900" href={resource.website} target="_blank" rel="noreferrer">
                      {resource.website.replace("https://", "")}
                    </a>
                  </p>
                </dd>
              </div>
              <div><dt className="font-semibold text-clinical-ink">Referral steps</dt><dd>{resource.referralSteps}</dd></div>
            </dl>
            <button type="button" className="focus-ring mt-5 inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => copyResource(resource)}>
              <Copy className="h-4 w-4" />
              Copy Resource
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
