import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information S&B Lawn Systems collects when you visit or order, and how it's used.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What information we collect when you visit or place an order, and how we use it."
      sections={[
        "Information we collect",
        "How we use it",
        "Who we share it with (such as shipping and payment providers)",
        "Cookies and analytics",
        "How long we keep it",
        "Your choices and rights",
        "How to reach us about privacy",
      ]}
    />
  );
}
