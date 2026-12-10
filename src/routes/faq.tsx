import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CircleHelp } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | VISION Cyber Solutions" },
      { name: "description", content: "Answers to common employee questions about phishing, MFA, suspicious messages, and reporting." },
      { property: "og:title", content: "FAQ | VISION Cyber Solutions" },
      { property: "og:description", content: "Quick answers for safer everyday cybersecurity decisions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

const questions = [
  {
    question: "What is phishing?",
    answer: "Phishing is a deceptive email, text, call, or other message that tries to get someone to reveal information, open a harmful file, or send money. Attackers often pretend to be a trusted organisation or person.",
  },
  {
    question: "How can I tell if an email is suspicious?",
    answer: "Check the full sender address, unexpected links or attachments, unusual requests, pressure to act quickly, and requests for passwords or payment changes. When unsure, do not use the message's link—verify through a known channel.",
  },
  {
    question: "Can a phishing email use a real company logo?",
    answer: "Yes. Logos and signatures can be copied easily. They do not prove that the sender or link is genuine; check the request and verify it independently.",
  },
  {
    question: "What should I do if I accidentally click a suspicious link?",
    answer: "Stop interacting with the page and report it promptly using your organisation's approved security channel. If you entered a password or other details, tell the security team what happened and follow their instructions. Do not hide the mistake or delay reporting.",
  },
  {
    question: "Should I ever share my password with IT support?",
    answer: "No. Do not share your password or one-time MFA codes with anyone. Contact IT using known official details if someone asks for them.",
  },
  {
    question: "Why should I use multi-factor authentication?",
    answer: "MFA adds another check to a sign-in, which can make it harder for someone to access an account with only a stolen password. Approve only sign-ins you started.",
  },
  {
    question: "Is public Wi-Fi safe for work?",
    answer: "Public networks can be imitated or less protected. Follow your organisation's rules, use approved secure connections, and avoid sensitive work if you are unsure the network is trustworthy.",
  },
  {
    question: "What should I do if I receive a suspicious SMS?",
    answer: "Do not reply, use its links, or share codes. Verify the claim through the organisation's official app, website, or a phone number you already trust. Report it through your workplace process if it targets work accounts.",
  },
  {
    question: "How do I report a phishing attempt?",
    answer: "Use your employer's approved report-phishing button or security contact. If you are unsure which channel to use, contact IT/security using details from a trusted internal directory. Do not forward the message broadly.",
  },
  {
    question: "Why is cybersecurity awareness important for employees?",
    answer: "Many attacks rely on persuading someone to act quickly or share information. Pausing, verifying unexpected requests, and reporting concerns early can help protect colleagues, customers, and workplace systems.",
  },
];

function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> QUICK ANSWERS</p>
          <h1>Good questions<br /><span className="text-primary">make safer habits.</span></h1>
          <p>Short, practical answers to the cybersecurity questions employees ask most often.</p>
        </div>
      </section>
      <section className="site-container page-content">
        <div className="section-heading">
          <p className="eyebrow"><CircleHelp size={15} /> Frequently asked</p>
          <h2>Start with the basics.</h2>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="callout" style={{ maxWidth: "900px", marginTop: "1rem" }}>
          <CircleHelp size={19} />
          <p>Need help with a real incident? Follow your organisation's approved reporting process. This educational prototype is not a monitored security service.</p>
        </div>
        <Link to="/contact" className="text-link" style={{ marginTop: "1.25rem" }}>See the demonstration reporting page <ArrowRight size={15} /></Link>
      </section>
    </>
  );
}