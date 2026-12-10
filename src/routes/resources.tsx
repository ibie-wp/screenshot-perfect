import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  BadgeCheck,
  Globe2,
  KeyRound,
  MailWarning,
  ShieldAlert,
  Smartphone,
  UsersRound,
} from "lucide-react";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Learning Resources | VISION Cyber Solutions" },
      { name: "description", content: "Practical, plain-language guidance for safer passwords, phishing, MFA, browsing, and incident response." },
      { property: "og:title", content: "Learning Resources | VISION Cyber Solutions" },
      { property: "og:description", content: "Clear workplace cybersecurity guidance for everyday decisions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResourcesPage,
});

const topics = [
  {
    id: "phishing",
    title: "Phishing awareness",
    intro: "Phishing is a deceptive message designed to make someone reveal information, open a harmful file, or send money.",
    icon: MailWarning,
    details: [
      "Watch for unfamiliar or slightly altered sender addresses, unexpected requests, and links that do not match the claimed organisation.",
      "Impersonation and urgent or threatening language are used to make people act before checking.",
      "Do not reply, open attachments, or follow unexpected sign-in links. Report suspicious messages using your workplace's approved channel.",
    ],
  },
  {
    id: "passwords",
    title: "Password security",
    intro: "Unique passwords limit the impact if one account is exposed. A password manager approved by your organisation can make this practical.",
    icon: KeyRound,
    details: [
      "Use a long, unique password for each account; avoid predictable personal details and common phrases.",
      "Use an approved password manager to create and store passwords securely.",
      "Never share your password with colleagues or support staff, and never reuse a work password for personal services.",
    ],
  },
  {
    id: "mfa",
    title: "Multi-factor authentication",
    intro: "MFA adds another check to a sign-in, such as an authenticator app, security key, or approved one-time code.",
    icon: Smartphone,
    details: [
      "MFA can help protect an account even if its password is exposed.",
      "Approve only sign-ins you started. Deny unexpected prompts and report repeated requests.",
      "Never read a one-time code to someone who calls or messages you, even if they claim to be IT.",
    ],
  },
  {
    id: "internet-email",
    title: "Safe internet and email practices",
    intro: "Treat links, files, networks, and software prompts with care—especially when they arrive unexpectedly.",
    icon: Globe2,
    details: [
      "Open important services through a known bookmark or typed address, not a surprise link.",
      "Verify unexpected attachments with the sender through a known channel; never enable macros just to view a document.",
      "Follow workplace guidance for public Wi-Fi, approved VPNs, secure browsing, and device updates.",
    ],
  },
  {
    id: "social-engineering",
    title: "Social engineering",
    intro: "Social engineering uses trust, authority, urgency, or helpfulness to persuade someone to bypass normal safeguards.",
    icon: UsersRound,
    details: [
      "Impersonators may pose as executives, suppliers, colleagues, or technical support.",
      "Pause when someone asks for secrecy, a quick payment, gift cards, a password, or a change to bank details.",
      "Verify the request using a contact method you already trust and follow the formal approval process.",
    ],
  },
  {
    id: "incident-response",
    title: "What to do after a security incident",
    intro: "Quick, honest reporting gives the right team a chance to help. Do not hide a mistake or wait for certainty.",
    icon: ShieldAlert,
    details: [
      "Stop interacting with the message or website. Do not forward it to others.",
      "Contact your organisation's IT/security team promptly through its approved incident process.",
      "If credentials may be affected, change them through the official channel when instructed and follow the response team's guidance.",
      "Report possible data exposure, unusual account activity, and lost devices as soon as possible.",
    ],
  },
];

function ResourcesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> PRACTICAL KNOWLEDGE</p>
          <h1>Everyday habits.<br /><span className="text-primary">Lasting protection.</span></h1>
          <p>Clear guidance for employees at work and at home. Open a topic for simple steps you can use the next time a request feels unusual.</p>
        </div>
      </section>
      <section className="site-container page-content">
        <div className="callout" style={{ marginBottom: "1rem" }}>
          <BadgeCheck size={19} />
          <p>When in doubt, pause and verify through a known channel. Use your organisation's real policies and approved tools in a real workplace.</p>
        </div>
        <div className="resource-stack">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article className="resource-card" key={topic.id}>
                <span className="icon-chip"><Icon size={21} /></span>
                <div>
                  <h2>{topic.title}</h2>
                  <p>{topic.intro}</p>
                  <details>
                    <summary>Read practical steps <span aria-hidden="true">⌄</span></summary>
                    <ul>{topic.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
        <div className="callout" style={{ marginTop: "1rem" }}>
          <AlertTriangle size={19} />
          <p>These materials are educational examples, not a substitute for your organisation's security policies, incident-response plan, or professional advice.</p>
        </div>
      </section>
    </>
  );
}