import { PageHeader } from "@/components/page-header";
import { SubscriptionManager } from "@/components/subscription-manager";
export default function BillingPage() { return <div><PageHeader eyebrow="Billing and upgrade" title="Billing/Upgrade" description="Manage trial access, review usage limits, and compare individual and future team plans." /><SubscriptionManager /></div>; }
