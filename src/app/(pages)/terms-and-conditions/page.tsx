import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use this site and order from S&B Lawn Systems, Inc.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms that apply when you use this site and order from S&B Lawn Systems, Inc."
      sections={[
        "Using this website",
        "Orders, pricing and availability",
        "Payment",
        "Shipping and delivery",
        "Returns, refunds and warranty",
        "Trademarks and site content",
        "Limitation of liability",
        "Governing law",
        "Changes to these terms",
      ]}
    />
  );
}
