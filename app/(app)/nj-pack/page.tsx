import { PageHeader } from "@/components/page-header";
import { ToolkitResourcePage } from "@/components/toolkit-resource-page";

const items = [
  {
    title: "NJ CST Referral Workflow Draft",
    category: "Referral Workflow",
    description: "A printable organizer for school referral questions, intervention history, and next-step planning.",
    details: ["Clarify referral concern.", "Summarize supports tried.", "Follow district and state procedures."],
    templateIntro: "Use this de-identified planning template to organize a CST referral discussion. This is not legal advice and does not replace district forms, timelines, consent procedures, or supervisor guidance.",
    templateSections: [
      { heading: "Referral Question", prompts: ["Primary educational concern:", "Area(s) of suspected need:", "Reason the team is considering CST consultation or referral:"], notesLabel: "Team notes" },
      { heading: "Existing Supports and Data", checklist: ["Tiered interventions or classroom supports have been reviewed.", "Academic data has been gathered.", "Attendance data has been reviewed.", "Behavior or social-emotional patterns have been summarized.", "Family/caregiver input process has been considered."] },
      { heading: "Parent/Guardian Communication Prep", prompts: ["How concerns will be explained in parent-friendly language:", "Strengths to share:", "Questions for caregiver:", "Interpreter/accessibility needs:"], notesLabel: "Communication plan" },
      { heading: "Next-Step Checklist", checklist: ["Confirm district referral workflow.", "Identify required team members.", "Use approved forms and documentation.", "Confirm consent/timeline responsibilities with appropriate staff.", "Schedule follow-up according to district practice."] }
    ]
  },
  {
    title: "NJ Parent Meeting Prep",
    category: "Parent Meeting Prep",
    description: "A structured meeting agenda for CST, intervention, or evaluation planning conversations.",
    details: ["Use parent-friendly language.", "List strengths and concerns.", "Prepare caregiver questions."],
    templateIntro: "Use this template to prepare for parent/guardian meetings connected to school concerns, CST planning, or intervention review. Follow district procedures and avoid entering identifying information in AdaptSW.",
    templateSections: [
      { heading: "Meeting Purpose", prompts: ["Purpose of meeting:", "Main concern to discuss:", "Desired outcome of the conversation:"], notesLabel: "Agenda notes" },
      { heading: "Strengths to Begin With", checklist: ["Academic strength.", "Relationship or peer strength.", "Coping or resilience strength.", "Family/community strength.", "Interest, talent, or motivation."] },
      { heading: "Parent-Friendly Concern Summary", prompts: ["What school is noticing:", "How it affects learning or school participation:", "What has already been tried:", "What the team is considering next:"], notesLabel: "Plain-language wording" },
      { heading: "Caregiver Questions", prompts: ["What do you notice at home?", "What helps your child when things are difficult?", "Are there recent changes or stressors we should understand?", "What would you like the school team to know?"], notesLabel: "Caregiver input" },
      { heading: "Access and Follow-Up", checklist: ["Interpreter needs considered.", "Meeting format/accessibility needs considered.", "Next contact person identified.", "Follow-up date or next meeting step noted."] }
    ]
  },
  {
    title: "NJ Evaluation Planning Checklist",
    category: "Evaluation Planning",
    description: "A CST planning worksheet for organizing evaluation questions and available information.",
    details: ["Clarify areas of concern.", "Review existing data.", "Coordinate team member roles."],
    templateIntro: "Use this worksheet to organize evaluation planning discussions. It is a planning aid only and does not replace required notices, consents, timelines, eligibility criteria, or district/state procedures.",
    templateSections: [
      { heading: "Evaluation Planning Questions", prompts: ["What question is the team trying to answer?", "What educational impact is being discussed?", "What information is missing?", "What setting(s) should be considered?"], notesLabel: "Planning notes" },
      { heading: "Data Sources to Review", checklist: ["Teacher input.", "Parent/guardian input.", "Academic records.", "Attendance records.", "Behavior or discipline data.", "Social-emotional observations.", "Health or developmental information available through appropriate process.", "Prior interventions and response."] },
      { heading: "Possible Team Input Areas", checklist: ["School psychology.", "Learning consultant/educational evaluation.", "School social work/social history.", "Speech-language input if relevant.", "Occupational or physical therapy input if relevant.", "Medical or outside provider information if provided through proper channels."] },
      { heading: "Coordination Steps", prompts: ["Who will gather existing data:", "Who will contact caregiver:", "What forms or district procedures are required:", "Date for team review:"], notesLabel: "Next steps" }
    ]
  },
  {
    title: "NJ School Social Work/CST Checklist",
    category: "CST Checklist",
    description: "A school social work organization template for CST-related information gathering.",
    details: ["Organize referral reason.", "Plan social history needs.", "Review attendance, behavior, and family context."],
    templateIntro: "Use this de-identified checklist to organize school social work information for CST planning. Follow district procedures for records, consent, confidentiality, and documentation.",
    templateSections: [
      { heading: "Referral and Consent Status", prompts: ["Referral concern:", "Current stage of process:", "Consent or documentation status to confirm through district process:"], notesLabel: "Status notes" },
      { heading: "Social History Domains", checklist: ["Family/home context.", "Developmental history.", "Medical/mental health history as appropriately shared.", "Educational history.", "Attendance history.", "Behavioral/social-emotional concerns.", "Strengths and protective factors.", "Services or interventions previously tried."] },
      { heading: "School Data to Organize", checklist: ["Current grades or academic performance summary.", "Attendance pattern.", "Behavior incident pattern if applicable.", "Teacher observations.", "Counseling or intervention supports.", "Community or outside agency involvement shared by caregiver."] },
      { heading: "Professional Summary Prep", prompts: ["Primary strengths:", "Primary needs:", "Educational impact statement draft:", "Recommendations or next steps to discuss with team:"], notesLabel: "Summary notes" }
    ]
  },
  {
    title: "NJ Community Resource Categories",
    category: "Community Resource Categories",
    description: "A printable NJ resource planning map for school social work referrals and local customization.",
    details: ["Include behavioral health supports.", "Map food, housing, utilities, and transportation needs.", "Keep local contacts current."],
    templateIntro: "Use this resource map to organize community support categories for New Jersey families. Confirm current eligibility, phone numbers, county availability, and referral procedures before sharing.",
    templateSections: [
      { heading: "Behavioral Health and Crisis", checklist: ["PerformCare / Children's System of Care.", "Mobile response pathway.", "988 crisis support.", "County crisis or screening center information.", "Outpatient counseling intake options."] },
      { heading: "Basic Needs", checklist: ["Food pantry or SNAP support.", "Housing or coordinated entry.", "Utility assistance.", "Transportation support.", "Health coverage or NJ FamilyCare support."] },
      { heading: "Early Childhood and Family Support", checklist: ["Early Intervention referral pathway.", "Family support organizations.", "Parent coaching or caregiver education.", "Child care or early learning support.", "County-based prevention resources."] },
      { heading: "Local Customization Fields", prompts: ["County-specific contact:", "Agency name:", "Phone:", "Address/service area:", "Website:", "Referral steps:"], notesLabel: "Verification date" }
    ]
  },
  {
    title: "Child Study Team Roles and Responsibilities",
    category: "New Jersey CST Reference Guides",
    description: "Educational overview of common CST member roles for school-based planning.",
    details: ["Summarize CST role areas.", "Clarify collaborative team responsibilities.", "Use district role descriptions for official guidance."],
    templateIntro: "Educational reference only. Users must verify role expectations with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Core CST Role Areas", checklist: ["Review referrals and educational concerns.", "Participate in evaluation planning and eligibility discussions.", "Collaborate with families, teachers, school leaders, and related service providers.", "Support IEP development, implementation review, and reevaluation planning.", "Use district-approved documentation and communication procedures."] },
      { heading: "School Social Worker Responsibilities", checklist: ["Gather family, developmental, social, emotional, attendance, and community context.", "Complete social history activities when assigned through district process.", "Support parent/caregiver engagement and resource linkage.", "Contribute to educational impact discussions.", "Assist with crisis, attendance, and social-emotional planning as appropriate."] },
      { heading: "School Psychologist Responsibilities", checklist: ["Support cognitive, behavioral, emotional, and adaptive functioning questions when assigned.", "Conduct observations or assessments according to district procedures.", "Contribute to eligibility and educational impact discussions.", "Support intervention, behavior, and mental health planning as appropriate."] },
      { heading: "LDTC Responsibilities", checklist: ["Review academic performance and learning concerns.", "Support educational assessment and instructional planning when assigned.", "Analyze curriculum access, achievement data, and learning patterns.", "Collaborate on academic interventions, eligibility, and IEP development."] },
      { heading: "Case Manager Responsibilities", checklist: ["Coordinate communication among family, student, teachers, and team members.", "Monitor timelines and required district procedures.", "Organize meetings and documentation through approved systems.", "Support IEP implementation review and annual/reevaluation planning."] }
    ]
  },
  {
    title: "New Jersey Special Education Workflow Map",
    category: "New Jersey Special Education Workflow",
    description: "Printable workflow guide for common special education process stages.",
    details: ["Referral process.", "Evaluation planning.", "Eligibility, IEP, reevaluation, annual review, and transition planning."],
    templateIntro: "Educational workflow organizer only. This does not replace district procedures, required notices, consent forms, IDEA, NJDOE guidance, or N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Referral Process", checklist: ["Concern is identified through parent request, staff referral, intervention review, or team discussion.", "Existing data and interventions are gathered.", "District referral procedures and required forms are followed.", "Parent/caregiver communication is completed according to district practice."] },
      { heading: "Evaluation Planning Meeting", checklist: ["Team reviews referral question and existing information.", "Areas of suspected disability or need are discussed.", "Evaluation components are planned according to student need and district procedure.", "Consent and notice requirements are handled through approved district process."] },
      { heading: "Initial Evaluation and Eligibility", checklist: ["Assigned evaluations are completed by qualified team members.", "Reports summarize findings and educational impact.", "Eligibility is discussed by the required team.", "Parent/caregiver participation is supported."] },
      { heading: "IEP, Annual Review, Reevaluation, and Transition", checklist: ["IEP is developed if eligibility is determined.", "Annual review examines progress, services, goals, and placement.", "Reevaluation planning reviews current data and continued need.", "Transition planning is addressed according to age, needs, and district/state requirements."] }
    ]
  },
  {
    title: "New Jersey Timelines Dashboard",
    category: "New Jersey Timelines Dashboard",
    description: "Quick-reference timeline dashboard with verification reminders.",
    details: ["Referral timelines.", "Evaluation planning timelines.", "Initial evaluation timelines.", "Eligibility and IEP timelines.", "Reevaluation timelines."],
    templateIntro: "Users must verify timelines and requirements with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Quick-Reference Areas to Verify", checklist: ["Referral receipt and meeting requirements.", "Evaluation planning meeting requirements.", "Consent requirements before evaluation.", "Initial evaluation completion timelines.", "Eligibility meeting timelines.", "IEP development and implementation timelines.", "Annual review requirements.", "Reevaluation planning and triennial reevaluation requirements."] },
      { heading: "Timeline Tracking Template", prompts: ["Referral received date:", "Evaluation planning meeting date:", "Consent date:", "Evaluation completion target:", "Eligibility meeting target:", "IEP meeting target:", "Annual review target:", "Reevaluation target:"], notesLabel: "District timeline verification notes" },
      { heading: "Documentation Reminders", checklist: ["Use official district tracking systems.", "Confirm date calculations with district procedures.", "Account for school calendar and district closure rules as applicable.", "Consult supervisor or case manager when a timeline question arises."] }
    ]
  },
  {
    title: "CST Documentation Library",
    category: "CST Documentation Library",
    description: "Drafting template hub for common CST school social work documentation.",
    details: ["Social History.", "Parent and Teacher Interview.", "Classroom Observation.", "Evaluation and Eligibility Summary.", "Meeting Notes."],
    templateIntro: "Drafting support only. Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families in AdaptSW.",
    templateSections: [
      { heading: "Social History Draft", prompts: ["Reason for referral:", "Family/home context:", "Developmental history:", "Medical/mental health history as appropriately shared:", "Educational history:", "Strengths and needs:"], notesLabel: "Draft notes" },
      { heading: "Parent Interview Draft", prompts: ["Parent/caregiver concerns:", "Strengths shared by caregiver:", "Home routines or stressors:", "Developmental or health information shared:", "Parent goals or questions:"], notesLabel: "Interview notes" },
      { heading: "Teacher Interview Draft", prompts: ["Academic concerns:", "Behavioral/social-emotional concerns:", "Attendance or participation concerns:", "Interventions tried:", "Strengths observed:"], notesLabel: "Teacher input notes" },
      { heading: "Observation and Summary Drafts", checklist: ["Classroom Observation.", "Evaluation Summary.", "Eligibility Summary.", "Reevaluation Planning.", "Parent Contact Log.", "Meeting Notes."] }
    ]
  },
  {
    title: "Eligibility Categories Reference",
    category: "Eligibility Categories Reference",
    description: "Educational quick-reference summaries for New Jersey special education eligibility categories.",
    details: ["Educational information only.", "No legal advice.", "Verify with current NJDOE guidance and district procedures."],
    templateIntro: "Educational information only. This is not legal advice and does not determine eligibility. Users must verify category definitions and criteria with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Common Reference Categories to Verify", checklist: ["Auditory impairment.", "Autism.", "Communication impairment.", "Emotional regulation impairment / emotional disability terminology as currently defined.", "Intellectual disability.", "Multiple disabilities.", "Other health impairment.", "Preschool child with a disability.", "Specific learning disability.", "Speech or language impairment.", "Traumatic brain injury.", "Visual impairment."] },
      { heading: "Eligibility Discussion Questions", prompts: ["What evaluation data supports or does not support the category being considered?", "What is the educational impact?", "What services, accommodations, or supports are being discussed?", "What parent/caregiver input has been considered?"], notesLabel: "Team discussion notes" },
      { heading: "Important Reminders", checklist: ["Eligibility decisions are made by the required team using current rules and district procedures.", "Medical diagnosis alone is not the same as educational eligibility.", "Use official language from current NJDOE/N.J.A.C. sources."] }
    ]
  },
  {
    title: "New Jersey School Social Work Toolkit",
    category: "New Jersey School Social Work Toolkit",
    description: "School social work interview, attendance, refusal, resource, and crisis support tools.",
    details: ["Social Development Interview Questions.", "Family Interview Guides.", "Attendance and School Refusal Toolkits.", "Parent and Community Resource Toolkits.", "Crisis Response Resources."],
    templateIntro: "Use this de-identified school social work toolkit for planning and drafting. Follow district procedures for documentation, consent, confidentiality, and crisis response.",
    templateSections: [
      { heading: "Social Development Interview Questions", prompts: ["How does the student interact with peers?", "What helps the student feel successful at school?", "What situations are difficult socially or emotionally?", "What coping strategies has the student used?", "What strengths should the team understand?"] },
      { heading: "Family Interview Guide", prompts: ["What are the family's main concerns?", "What routines or supports are working at home?", "Are there recent changes, stressors, or transitions?", "What services or community supports have been tried?", "What goals does the family have for school support?"], notesLabel: "Family input notes" },
      { heading: "Attendance and School Refusal Toolkit", checklist: ["Review attendance patterns.", "Explore barriers without blame.", "Identify trusted adult connection.", "Create a gradual return or support plan when appropriate.", "Coordinate with caregiver and school team.", "Monitor progress with non-identifying data."] },
      { heading: "Parent, Community, and Crisis Resources", checklist: ["Parent-friendly explanation templates.", "PerformCare and behavioral health categories.", "Food, housing, utilities, and transportation categories.", "Early Intervention and family support categories.", "Crisis response reminders and district protocol links."] }
    ]
  },
  {
    title: "New Jersey CST Checklists",
    category: "New Jersey CST Checklists",
    description: "Printable checklists for referral, evaluation, eligibility, IEP, reevaluation, and transition planning.",
    details: ["Initial referral checklist.", "Evaluation checklist.", "Eligibility meeting checklist.", "IEP meeting checklist.", "Reevaluation checklist.", "Transition planning checklist."],
    templateIntro: "Checklist support only. Confirm all requirements with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Initial Referral Checklist", checklist: ["Referral concern clarified.", "Existing data gathered.", "Interventions tried summarized.", "Parent/caregiver communication planned.", "District referral form/process confirmed."] },
      { heading: "Evaluation Checklist", checklist: ["Evaluation questions identified.", "Areas of suspected need discussed.", "Required team members consulted.", "Consent and notice handled through district process.", "Evaluation assignments and due dates tracked."] },
      { heading: "Eligibility and IEP Checklist", checklist: ["Reports reviewed.", "Educational impact discussed.", "Parent/caregiver input included.", "Eligibility category verified using current sources.", "Present levels, goals, services, accommodations, and placement discussed if eligible."] },
      { heading: "Reevaluation and Transition Checklist", checklist: ["Current data reviewed.", "Continued eligibility and service needs discussed.", "Transition planning needs reviewed when applicable.", "Annual review and reevaluation dates tracked.", "District documentation completed."] }
    ]
  },
  {
    title: "New Jersey Parent Meeting Prep Tools",
    category: "New Jersey Parent Meeting Prep Tools",
    description: "Parent-friendly explanations, FAQs, preparation guides, and procedural safeguard reminders.",
    details: ["Parent-friendly explanations.", "Frequently asked questions.", "Meeting preparation guides.", "Procedural safeguards reminders."],
    templateIntro: "Educational meeting preparation only. This is not legal advice. Use district-approved procedural safeguards documents and official parent notice materials.",
    templateSections: [
      { heading: "Parent-Friendly Explanations", prompts: ["What the meeting is for:", "Who may attend:", "What information the team will review:", "What decisions may or may not be made:", "How parent/caregiver input will be included:"], notesLabel: "Plain-language explanation" },
      { heading: "Frequently Asked Questions", checklist: ["What does CST mean?", "What is an evaluation planning meeting?", "What does consent mean?", "What is eligibility?", "What is an IEP?", "What happens at an annual review?", "What is reevaluation?"] },
      { heading: "Meeting Preparation Guide", prompts: ["Questions the parent/caregiver wants to ask:", "Strengths they want the team to know:", "Concerns they want discussed:", "Outside information they may want to share:", "Preferred communication method:"], notesLabel: "Preparation notes" },
      { heading: "Procedural Safeguards Reminder", checklist: ["Use official district/NJDOE procedural safeguards materials.", "Do not summarize rights as legal advice.", "Refer questions about rights, disputes, or legal interpretation to approved district resources or appropriate guidance."] }
    ]
  }
];

export default function NjPackPage() {
  return (
    <>
      <PageHeader eyebrow="New Jersey CST Toolkit" title="New Jersey CST & Special Education Resource Center" description="Searchable NJ-focused CST, special education workflow, documentation, school social work, checklist, and parent meeting preparation resources." />
      <ToolkitResourcePage title="New Jersey CST & Special Education Resource Center" items={items} disclaimer="Users must verify timelines and requirements with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14. Educational resource only. No legal advice." />
    </>
  );
}
