import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies the S&B Lawn Systems site uses and how to control them.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="Which cookies this site uses and how you can control them."
      sections={[
        "What cookies are",
        "Cookies this site sets",
        "Third-party cookies (analytics and embedded media)",
        "How to manage or turn off cookies",
        "Changes to this policy",
      ]}
    />
  );
}
