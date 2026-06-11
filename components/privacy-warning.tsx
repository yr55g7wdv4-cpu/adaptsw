import { AlertTriangle } from "lucide-react";

export function PrivacyWarning({ extra }: { extra?: string }) {
  return (
    <div className="mb-6 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="font-semibold">Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families.</p>
          <p className="mt-1">Keep entries de-identified. Resource directories may display public agency contact information.</p>
          {extra ? <p className="mt-1">{extra}</p> : null}
        </div>
      </div>
    </div>
  );
}
