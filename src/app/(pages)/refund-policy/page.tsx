import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "How returns and refunds work for Lawn Stryper® systems, parts and apparel.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      intro="How returns and refunds work for Lawn Stryper® systems, parts and apparel."
      sections={[
        "Return window and which items qualify",
        "Condition returned items need to be in",
        "How to start a return",
        "Who pays return shipping",
        "When and how refunds are issued",
        "Damaged or defective items (see our warranty)",
      ]}
    />
  );
}
