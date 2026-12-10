import { createFileRoute } from "@tanstack/react-router";
import {
  BellRing,
  Clapperboard,
  FileWarning,
  KeyRound,
  MailWarning,
  ScanSearch,
  ShieldAlert,
} from "lucide-react";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Videos & Storyboard | VISION Cyber Solutions" },
      { name: "description", content: "Watch, learn, and stay protected with cybersecurity awareness lessons and a short storyboard." },
      { property: "og:title", content: "Videos & Storyboard | VISION Cyber Solutions" },
      { property: "og:description", content: "Short learning topics and a four-scene phishing awareness story." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VideosPage,
});

const videoTopics = [
  { title: "How to Recognise a Phishing Email", description: "Spot unusual senders, unexpected links, pressure tactics, and requests for sensitive information.", icon: MailWarning },
  { title: "Spotting Fake Banking SMS Messages", description: "Learn why shortened links, urgent payment demands, and code requests deserve a pause.", icon: ScanSearch },
  { title: "What to Do After Clicking a Suspicious Link", description: "Know how to stop, report quickly, and use your organisation's incident process.", icon: ShieldAlert },
  { title: "Creating Strong Passwords and Using MFA", description: "Build unique passwords, use approved password tools, and reject unexpected prompts.", icon: KeyRound },
];

const scenes = [
  {
    number: "SCENE 01",
    title: "The email",
    icon: MailWarning,
    description: "A staff member receives an unexpected email claiming their banking account will be suspended unless they verify details.",
    lesson: "Unexpected requests deserve a closer look.",
  },
  {
    number: "SCENE 02",
    title: "The warning signs",
    icon: ScanSearch,
    description: "They notice an unfamiliar sender address, urgent wording, and a link they were not expecting.",
    lesson: "Check the sender, the request, and the destination.",
  },
  {
    number: "SCENE 03",
    title: "The safe decision",
    icon: ShieldAlert,
    description: "Instead of clicking, they open the bank's official website independently and check the account there.",
    lesson: "Use a known route—not the message's link.",
  },
  {
    number: "SCENE 04",
    title: "Report and protect",
    icon: BellRing,
    description: "They report the email through the approved security channel and alert colleagues through the right process.",
    lesson: "Early reporting helps protect everyone.",
  },
];

function VideosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> WATCH · LEARN · STAY PROTECTED</p>
          <h1>Small lessons.<br /><span className="text-primary">Stronger instincts.</span></h1>
          <p>Use these short learning topics to recognise everyday cyber risks. Video slots are clearly marked until approved training videos are added—no unverified or broken links.</p>
        </div>
      </section>

      <section className="site-container page-content">
        <div className="section-heading">
          <p className="eyebrow">Video learning</p>
          <h2>Watch, learn and stay protected.</h2>
        </div>
        <div className="video-grid">
          {videoTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article className="video-card" key={topic.title}>
                <div className="video-placeholder" aria-label={`${topic.title} video placeholder`}>
                  <div className="video-placeholder-inner">
                    <span className="video-play"><Icon size={22} /></span>
                    <span><Clapperboard size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> &nbsp;Video placeholder · not yet published</span>
                  </div>
                </div>
                <div className="video-card-copy">
                  <h2>{topic.title}</h2>
                  <p>{topic.description}</p>
                  <span className="status-pill" style={{ marginTop: ".9rem" }}><FileWarning size={12} /> Video coming soon</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="site-container section-block" style={{ paddingTop: "3rem" }}>
        <div className="section-heading">
          <p className="eyebrow">A short story</p>
          <h2>Phishing awareness: a short story.</h2>
          <p className="section-intro" style={{ marginTop: ".9rem" }}>Follow one employee through four decisions that help protect their account and team.</p>
        </div>
        <div className="storyboard-grid">
          {scenes.map((scene) => {
            const Icon = scene.icon;
            return (
              <article className="story-scene" key={scene.number}>
                <span className="scene-number">{scene.number}</span>
                <span className="scene-illustration"><Icon size={23} /></span>
                <h3>{scene.title}</h3>
                <p>{scene.description}</p>
                <span className="lesson-label">Key lesson</span>
                <strong>{scene.lesson}</strong>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}