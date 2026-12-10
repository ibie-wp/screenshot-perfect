import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, FileWarning, Mail, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Reporting | VISION Cyber Solutions" },
      { name: "description", content: "Learn how to report security concerns and try the clearly labelled demonstration-only form." },
      { property: "og:title", content: "Contact & Reporting | VISION Cyber Solutions" },
      { property: "og:description", content: "Training-only reporting examples and guidance for workplace incidents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> PAUSE · VERIFY · REPORT</p>
          <h1>When something feels wrong,<br /><span className="text-primary">speak up.</span></h1>
          <p>Learn what to report and how to use the right channel. The contact details and form below are fictional training examples only.</p>
        </div>
      </section>
      <section className="site-container page-content">
        <div className="callout demo-warning">
          <AlertTriangle size={20} />
          <p>
            <strong>DEMO CONTACT DETAILS — NOT A REAL BANK OR MONITORED SECURITY SERVICE.</strong>
            This educational prototype is not connected to a bank, employer, or security team. The form does not transmit or save reports.
          </p>
        </div>

        <div className="contact-layout">
          <article className="contact-card">
            <span className="icon-chip"><ShieldAlert size={21} /></span>
            <h2>What to report at work</h2>
            <p>Use your actual organisation's approved reporting channel for concerns such as:</p>
            <ul>
              <li>Suspicious emails or SMS messages</li>
              <li>Unusual account activity or unexpected MFA prompts</li>
              <li>Possible data exposure or breach</li>
              <li>Lost or stolen work devices</li>
              <li>Urgent payment or supplier bank-detail changes</li>
            </ul>
            <div className="callout" style={{ marginTop: "1.15rem" }}>
              <FileWarning size={17} />
              <p>If you clicked a suspicious link or shared details, report it promptly. Early reporting helps your security team respond.</p>
            </div>
          </article>

          <article className="contact-card">
            <h2>Fictional demonstration contact</h2>
            <p>These details are examples for the prototype only and are not monitored:</p>
            <div className="contact-card" style={{ marginTop: ".85rem", padding: "1rem" }}>
              <p style={{ margin: 0 }}><Mail size={15} style={{ display: "inline", verticalAlign: "-3px" }} /> &nbsp;awareness@vision-demo.example</p>
              <p style={{ margin: ".5rem 0 0" }}>Practice line: +1 (555) 010-2026</p>
              <p style={{ margin: ".5rem 0 0", fontSize: ".74rem" }}>VISION training desk · fictional contact details</p>
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
                event.currentTarget.reset();
              }}
              style={{ marginTop: "1.2rem" }}
            >
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="demo-name">Name</label>
                  <input id="demo-name" name="name" autoComplete="name" maxLength={100} placeholder="Your name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="demo-email">Work email</label>
                  <input id="demo-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
                </div>
                <div className="form-field form-field-full">
                  <label htmlFor="demo-type">Incident type</label>
                  <select id="demo-type" name="incidentType" required defaultValue="">
                    <option value="" disabled>Select an example incident</option>
                    <option>Suspicious email</option>
                    <option>Suspicious SMS</option>
                    <option>Unusual account activity</option>
                    <option>Possible data breach</option>
                    <option>Lost or stolen device</option>
                    <option>Other training example</option>
                  </select>
                </div>
                <div className="form-field form-field-full">
                  <label htmlFor="demo-description">Description</label>
                  <textarea id="demo-description" name="description" maxLength={1500} placeholder="Describe a fictional training example—do not enter real passwords or sensitive information." required />
                </div>
              </div>
              <button type="submit" className="button button-primary" style={{ marginTop: ".95rem" }}>Show demo confirmation</button>
            </form>
            {submitted && (
              <p className="form-response" role="status">
                Demonstration complete: nothing was transmitted or saved. In a real workplace, report through your organisation's approved security channel.
              </p>
            )}
          </article>
        </div>
      </section>
    </>
  );
}