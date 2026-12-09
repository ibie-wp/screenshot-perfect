export type Difficulty = "Beginner" | "Intermediate" | "Challenging";

export type SafeLinkQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
  category: string;
};

export type PhishHookScenario = {
  id: string;
  title: string;
  channel: "Email" | "SMS" | "Workplace";
  message: string;
  isPhishing: boolean;
  explanation: string;
  difficulty: Difficulty;
  category: string;
};

export const safeLinkQuestions: SafeLinkQuestion[] = [
  {
    id: "sender-domain",
    prompt: "A message says it is from your bank, but the sender address ends in @secure-bank-help.example. What is the safest next step?",
    options: ["Reply and ask if it is real", "Avoid its links and contact the bank using a known channel", "Forward it to a colleague to decide"],
    correctIndex: 1,
    explanation: "A sender name can be copied. An unfamiliar or lookalike domain is a warning; verify independently using an official number or saved website.",
    difficulty: "Beginner",
    category: "Email safety",
  },
  {
    id: "safe-url",
    prompt: "You receive an unexpected link asking you to sign in. Which action is safest?",
    options: ["Open the link on your phone instead", "Type the known official address yourself or use a saved bookmark", "Click it, then check the page logo"],
    correctIndex: 1,
    explanation: "A copied logo does not prove a site is genuine. Navigate independently instead of using an unexpected sign-in link.",
    difficulty: "Beginner",
    category: "Safe browsing",
  },
  {
    id: "password-reuse",
    prompt: "Why should work and personal accounts use different passwords?",
    options: ["Reused passwords are easier to remember", "A breach at one service could unlock other accounts", "Different passwords make MFA unnecessary"],
    correctIndex: 1,
    explanation: "Attackers try exposed passwords on other services. Unique passwords limit the damage from one compromised account.",
    difficulty: "Beginner",
    category: "Passwords",
  },
  {
    id: "mfa-push",
    prompt: "An MFA approval prompt appears, but you are not signing in. What should you do?",
    options: ["Approve it to make the notification stop", "Deny it and report the unexpected request", "Share the prompt code with IT"],
    correctIndex: 1,
    explanation: "An unexpected prompt may mean someone has your password. Deny it and use your organisation's approved reporting channel.",
    difficulty: "Beginner",
    category: "Multi-factor authentication",
  },
  {
    id: "password-manager",
    prompt: "What is a password manager useful for?",
    options: ["Saving unique, strong passwords in an approved protected vault", "Sending passwords to coworkers automatically", "Making every account use one memorable password"],
    correctIndex: 0,
    explanation: "An approved password manager helps create and store different strong passwords without reusing them.",
    difficulty: "Beginner",
    category: "Passwords",
  },
  {
    id: "public-wifi",
    prompt: "You need to access work information while connected to public Wi-Fi. What is the safer choice?",
    options: ["Use your organisation's approved VPN or secure connection, and avoid sensitive work if unsure", "Turn off your screen lock", "Use any network with a familiar name"],
    correctIndex: 0,
    explanation: "Public network names can be imitated. Follow workplace rules, use approved protection, and avoid sensitive activity on untrusted networks.",
    difficulty: "Intermediate",
    category: "Safe browsing",
  },
  {
    id: "file-sharing",
    prompt: "Before sharing a confidential file, what should you check?",
    options: ["That the link says anyone can edit", "That recipients and permissions are limited to the people who need access", "That the file name is difficult to guess"],
    correctIndex: 1,
    explanation: "Use an approved sharing service and check both the recipients and their permissions before sending sensitive information.",
    difficulty: "Intermediate",
    category: "Data protection",
  },
  {
    id: "software-update",
    prompt: "A work device offers an update through the organisation's approved update tool. What should you do?",
    options: ["Install it according to workplace guidance", "Ignore it forever if the device still works", "Search for an unofficial download mirror"],
    correctIndex: 0,
    explanation: "Updates often fix security weaknesses. Use the approved update process and ask IT if an update looks unexpected.",
    difficulty: "Beginner",
    category: "Device safety",
  },
  {
    id: "report-email",
    prompt: "You receive a suspicious email at work. What is the best response?",
    options: ["Use the approved report-phishing control or contact security", "Forward it to everyone as a warning", "Delete it and say nothing"],
    correctIndex: 0,
    explanation: "Reporting through the approved channel helps the security team investigate and warn others. Do not spread the message further.",
    difficulty: "Beginner",
    category: "Incident response",
  },
  {
    id: "confidential-info",
    prompt: "A public online tool asks you to paste a customer record to summarise it. What should you do?",
    options: ["Paste it if you remove the customer's name", "Use only tools approved for that information, and follow data-handling rules", "Send it from a personal account instead"],
    correctIndex: 1,
    explanation: "Sensitive information can remain identifiable even after removing a name. Use only approved tools and follow your organisation's data rules.",
    difficulty: "Challenging",
    category: "Data protection",
  },
  {
    id: "unexpected-zip",
    prompt: "An unexpected email contains a password-protected ZIP file and says the password is in a separate message. What should you do?",
    options: ["Open it because password protection means it is safe", "Verify with the sender through a known channel and report it if unexpected", "Upload it to a personal file converter"],
    correctIndex: 1,
    explanation: "Archives can hide harmful files, and password protection can prevent scanning. Verify unexpected files before opening them.",
    difficulty: "Intermediate",
    category: "Attachments",
  },
  {
    id: "payment-verification",
    prompt: "A manager urgently asks you to change a supplier's bank details by email. What is safest?",
    options: ["Call a known, previously verified number and follow the payment-change process", "Reply to the email to confirm the new details", "Make a small test payment to see if the account works"],
    correctIndex: 0,
    explanation: "Payment-change requests are a common impersonation tactic. Verify out-of-band using a trusted contact and the formal process.",
    difficulty: "Challenging",
    category: "Social engineering",
  },
  {
    id: "backups",
    prompt: "Why are protected backups useful to an organisation?",
    options: ["They make phishing impossible", "They can help restore data after loss, damage, or ransomware", "They remove the need to report incidents"],
    correctIndex: 1,
    explanation: "Backups can support recovery, but they do not prevent every attack. They should be protected and tested under the organisation's process.",
    difficulty: "Intermediate",
    category: "Data protection",
  },
  {
    id: "never-share-password",
    prompt: "A caller says they are IT support and asks for your password to fix an account. What should you do?",
    options: ["Share it if they know your name", "Never share it; end the call and contact IT through a known channel", "Send it in a message that disappears"],
    correctIndex: 1,
    explanation: "Legitimate support staff should not need your password. Verify the caller and report the request using official contact details.",
    difficulty: "Beginner",
    category: "Social engineering",
  },
  {
    id: "qr-check",
    prompt: "A QR code on an unexpected notice asks you to enter payment details. What is a safe approach?",
    options: ["Scan and pay quickly before it expires", "Check the source and destination independently; do not enter details if uncertain", "Ask a stranger nearby to scan it"],
    correctIndex: 1,
    explanation: "A QR code can conceal a destination. Treat it like any other link and verify the request through an official source.",
    difficulty: "Intermediate",
    category: "Safe browsing",
  },
  {
    id: "urgency-language",
    prompt: "Which message detail is a common warning sign, especially when paired with an unfamiliar sender?",
    options: ["A clear reference you can verify independently", "Threats of immediate account closure unless you act through a link", "A routine notice with no request for credentials"],
    correctIndex: 1,
    explanation: "Pressure and threats are often used to stop people from thinking. Pause and verify independently before acting.",
    difficulty: "Beginner",
    category: "Phishing awareness",
  },
  {
    id: "external-share",
    prompt: "A file-share notification arrives from a supplier you do not recognise. What should you do?",
    options: ["Sign in to view it because the service looks familiar", "Confirm with a known supplier contact before opening or signing in", "Forward the link to your personal email"],
    correctIndex: 1,
    explanation: "Attackers can imitate familiar sharing services. Verify unexpected shares through a known contact before opening them.",
    difficulty: "Intermediate",
    category: "Attachments",
  },
  {
    id: "lost-device",
    prompt: "A work phone is lost during a commute. What should happen first?",
    options: ["Wait a few days in case it turns up", "Report it promptly using the organisation's device-loss process", "Post the device serial number publicly"],
    correctIndex: 1,
    explanation: "Prompt reporting lets the organisation take protective steps, such as locking or locating a managed device.",
    difficulty: "Beginner",
    category: "Incident response",
  },
  {
    id: "unknown-usb",
    prompt: "You find an unlabelled USB drive in the office car park. What should you do?",
    options: ["Plug it into your work laptop to identify the owner", "Give it to the approved IT/security contact without connecting it", "Take it home to inspect on a personal device"],
    correctIndex: 1,
    explanation: "Unknown removable devices can contain harmful software. Do not connect them; hand them to the approved team.",
    difficulty: "Intermediate",
    category: "Device safety",
  },
  {
    id: "mfa-code",
    prompt: "A person on the phone asks you to read out a one-time MFA code to stop an account lockout. What should you do?",
    options: ["Read the code if the caller sounds professional", "Do not share it; end the call and verify through an official channel", "Send a screenshot of the prompt"],
    correctIndex: 1,
    explanation: "One-time codes are for your sign-in, not for support staff to collect. A caller may be trying to access your account.",
    difficulty: "Challenging",
    category: "Multi-factor authentication",
  },
];

export const phishHookScenarios: PhishHookScenario[] = [
  {
    id: "bank-suspension",
    title: "Account suspension threat",
    channel: "Email",
    message: "From: Account Review <secure-alert@northstar-bank-help.example>\n\nYour account will be suspended in 30 minutes. Confirm your full login and card details at the link below to restore access.",
    isPhishing: true,
    explanation: "The unfamiliar lookalike sender, extreme urgency, and request for login and card details are major warning signs. Contact the bank using its official number.",
    difficulty: "Beginner",
    category: "Bank impersonation",
  },
  {
    id: "planned-maintenance",
    title: "Planned maintenance notice",
    channel: "Email",
    message: "From: Northstar Bank Service Updates <updates@northstar.example>\n\nScheduled maintenance will take place Saturday from 01:00–02:00. You do not need to sign in or provide any information. For details, open the bank app as usual.",
    isPhishing: false,
    explanation: "This notice does not pressure the reader to click a sign-in link or share credentials, and it directs them to open the app independently. Verify unexpected messages if unsure.",
    difficulty: "Intermediate",
    category: "Legitimate communication",
  },
  {
    id: "payroll-sms",
    title: "Payroll details by text",
    channel: "SMS",
    message: "PAYROLL: Your salary is paused. Reply with your employee login and password to confirm your payslip: pay-confirm.example/verify",
    isPhishing: true,
    explanation: "Payroll teams should not ask for a password by text. The unexpected link and credential request are clear red flags.",
    difficulty: "Beginner",
    category: "Credential theft",
  },
  {
    id: "gift-card-ceo",
    title: "Urgent executive favour",
    channel: "Workplace",
    message: "Message from “Managing Director”: I am in a confidential meeting. Buy six gift cards now and send me the codes. I will reimburse you. Do not call.",
    isPhishing: true,
    explanation: "Urgency, secrecy, gift-card codes, and discouraging verification are classic impersonation tactics. Verify using a known number and internal process.",
    difficulty: "Intermediate",
    category: "Impersonation",
  },
  {
    id: "hr-intranet",
    title: "HR policy update",
    channel: "Email",
    message: "From: People Team <people@vision-demo.example>\n\nThe updated leave policy is available on the staff intranet. Open your usual intranet bookmark and select People → Policies. No reply or sign-in link is included here.",
    isPhishing: false,
    explanation: "This message points employees to a known internal destination rather than collecting credentials through an email link. Stay alert for unexpected changes to this pattern.",
    difficulty: "Intermediate",
    category: "Legitimate communication",
  },
  {
    id: "courier-short-link",
    title: "Missed parcel fee",
    channel: "SMS",
    message: "Parcel waiting. Pay a 1.20 delivery fee now to reschedule: bit.example/3Xq. Reply STOP to avoid a return fee.",
    isPhishing: true,
    explanation: "An unexpected delivery fee, shortened link, and pressure to act are suspicious. Check delivery status through the courier's official app or website.",
    difficulty: "Beginner",
    category: "Fraudulent SMS",
  },
  {
    id: "zip-attachment",
    title: "Unexpected compressed file",
    channel: "Email",
    message: "From: Invoices <billing@unknown-vendor.example>\n\nPlease review the attached invoice_update.zip. The password is 4821. We need payment today.",
    isPhishing: true,
    explanation: "The unexpected ZIP file, unknown sender, and urgent payment request should be verified before opening. Report it through your approved channel.",
    difficulty: "Intermediate",
    category: "Malicious attachment",
  },
  {
    id: "official-number-alert",
    title: "Security alert with safe next step",
    channel: "Email",
    message: "From: Northstar Bank Security <security@northstar.example>\n\nWe noticed a sign-in from a new device. If this was not you, call the number printed on your bank card. We will never ask you to reply with a password or one-time code.",
    isPhishing: false,
    explanation: "The message directs the customer to a known contact source and explicitly avoids asking for credentials. If in doubt, use the number on the card rather than links in a message.",
    difficulty: "Challenging",
    category: "Legitimate communication",
  },
  {
    id: "it-password-request",
    title: "IT needs your password",
    channel: "Workplace",
    message: "From: IT Service Desk <helpdesk@vision-demo-support.example>\n\nWe are resetting your profile. Reply with your current password and the MFA number you receive so we can complete the change.",
    isPhishing: true,
    explanation: "Real support staff should not ask for a password or MFA code. The lookalike domain and credential request are suspicious; report it and verify with known IT details.",
    difficulty: "Beginner",
    category: "Credential theft",
  },
  {
    id: "m365-expiry",
    title: "Password expires today",
    channel: "Email",
    message: "From: Microsoft 365 Desk <m365-renew@office-login.example>\n\nYour mailbox will close today. Keep your current password by signing in at this link within 10 minutes.",
    isPhishing: true,
    explanation: "The lookalike domain, threat of closure, and demand to sign in through an unexpected link point to credential theft. Use the approved sign-in route.",
    difficulty: "Intermediate",
    category: "Credential theft",
  },
  {
    id: "invoice-attachment",
    title: "Invoice from an unknown supplier",
    channel: "Email",
    message: "From: Accounts <accounts@new-supplier-billing.example>\n\nAttached is the overdue invoice. Enable macros to view the balance. Payment is required before close of business.",
    isPhishing: true,
    explanation: "An unknown supplier, macro request, and deadline are suspicious. Do not enable macros; verify the supplier and invoice through approved records.",
    difficulty: "Challenging",
    category: "Malicious attachment",
  },
  {
    id: "meeting-invite",
    title: "Routine team meeting",
    channel: "Workplace",
    message: "Calendar invitation from a colleague you work with: “Weekly operations check-in”, scheduled for the usual time. It contains the standard internal meeting link and no request for account details.",
    isPhishing: false,
    explanation: "This matches an expected meeting and uses the normal internal process. If the sender, timing, or link is unusual, confirm with the organiser before joining.",
    difficulty: "Beginner",
    category: "Legitimate communication",
  },
  {
    id: "fake-password-reset",
    title: "Password reset you did not request",
    channel: "SMS",
    message: "VISION Security: reset requested. If this was not you, reply with the 6-digit code we just sent to cancel: 804122.",
    isPhishing: true,
    explanation: "A code should never be shared by text. If you did not request a reset, do not reply; go to the known sign-in page and report the message.",
    difficulty: "Intermediate",
    category: "Credential theft",
  },
  {
    id: "supplier-bank-change",
    title: "Supplier account change",
    channel: "Email",
    message: "From: Acme Supplies <finance@acme-supplies-payments.example>\n\nWe have changed banks. Please update our account details using the attached form and pay today's order to the new account. Our usual contact is away.",
    isPhishing: true,
    explanation: "Bank-detail changes require independent verification. An unfamiliar payment domain and an excuse to bypass the usual contact are concerning.",
    difficulty: "Challenging",
    category: "Payment fraud",
  },
  {
    id: "qr-payment",
    title: "QR code payment request",
    channel: "SMS",
    message: "Your account has an unpaid service fee. Scan the attached QR code and enter your card and online banking details to prevent a penalty.",
    isPhishing: true,
    explanation: "The QR destination is hidden and the message asks for sensitive payment and login details under pressure. Verify fees through the official service.",
    difficulty: "Intermediate",
    category: "Fraudulent SMS",
  },
  {
    id: "delivery-confirmation",
    title: "Expected delivery update",
    channel: "SMS",
    message: "Parcel update from the courier you selected: your delivery is scheduled for Thursday, 10:00–12:00. Track it in the courier's official app. No payment or reply is requested.",
    isPhishing: false,
    explanation: "A routine update can be legitimate, especially when it matches an expected delivery and does not ask for payment or credentials. Verify in the official app if uncertain.",
    difficulty: "Intermediate",
    category: "Legitimate communication",
  },
  {
    id: "fake-voicemail",
    title: "Voice message attachment",
    channel: "Email",
    message: "From: Teams Voice <message@teams-audio-alert.example>\n\nYou missed a confidential voice message from Finance. Open the attached player_update.html and sign in to listen.",
    isPhishing: true,
    explanation: "An unexpected attachment that leads to a sign-in page from an unfamiliar domain is suspicious. Check voicemail only through the approved application.",
    difficulty: "Challenging",
    category: "Malicious attachment",
  },
  {
    id: "planned-training",
    title: "Scheduled security training",
    channel: "Workplace",
    message: "From: Learning Team <learning@vision-demo.example>\n\nYour quarterly security refresher is due this month. Open the training portal using your existing bookmark. The message does not ask for a password by email.",
    isPhishing: false,
    explanation: "The request uses the expected internal process and points to a known portal. Check with the learning team if the timing or sender seems unusual.",
    difficulty: "Beginner",
    category: "Legitimate communication",
  },
  {
    id: "fake-bank-refund",
    title: "Unexpected bank refund",
    channel: "Email",
    message: "From: Northstar Refund Team <refunds@northstar-bonus.example>\n\nA 240.00 refund is waiting. Enter your card number, PIN, and online banking password to release it today.",
    isPhishing: true,
    explanation: "A bank would not need a PIN and password to release a refund. The unfamiliar domain, sensitive-data request, and urgency identify this as suspicious.",
    difficulty: "Challenging",
    category: "Bank impersonation",
  },
  {
    id: "approved-it-update",
    title: "Expected managed update",
    channel: "Workplace",
    message: "A scheduled notice appears inside the organisation's standard device-management tool. It names the approved update and offers a normal restart option. It does not ask for your password.",
    isPhishing: false,
    explanation: "An expected update through the approved device-management tool can be legitimate. If it appears outside that tool or asks for credentials, stop and check with IT.",
    difficulty: "Intermediate",
    category: "Legitimate communication",
  },
];

export const ladders = [
  { from: 3, to: 16 },
  { from: 8, to: 23 },
  { from: 20, to: 38 },
  { from: 28, to: 47 },
  { from: 36, to: 57 },
  { from: 51, to: 67 },
  { from: 71, to: 91 },
] as const;

export const snakes = [
  { from: 18, to: 6 },
  { from: 32, to: 10 },
  { from: 48, to: 26 },
  { from: 62, to: 43 },
  { from: 79, to: 58 },
  { from: 94, to: 74 },
  { from: 99, to: 78 },
] as const;

export function positionAfterRoll(position: number, roll: number): number {
  return Math.min(100, Math.max(1, position + roll));
}

export function resolveSpecialLanding(
  kind: "ladder" | "snake",
  landedAt: number,
  destination: number,
  answerCorrect: boolean,
): number {
  if (kind === "ladder") return answerCorrect ? destination : landedAt;
  return answerCorrect ? landedAt : destination;
}

export function boardCell(position: number): { row: number; column: number } {
  const clamped = Math.min(100, Math.max(1, position));
  const zeroBased = clamped - 1;
  const rowFromBottom = Math.floor(zeroBased / 10);
  const offset = zeroBased % 10;
  const column = rowFromBottom % 2 === 0 ? offset + 1 : 10 - offset;
  return { row: 10 - rowFromBottom, column };
}

export function shuffleDeck<T>(items: readonly T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const current = shuffled[index];
    const other = shuffled[swapIndex];
    if (current !== undefined && other !== undefined) {
      shuffled[index] = other;
      shuffled[swapIndex] = current;
    }
  }
  return shuffled;
}

export function drawDeckCard<T>(
  deck: readonly T[],
  index: number,
  source: readonly T[],
): { card: T; deck: T[]; nextIndex: number } | null {
  if (index >= 0 && index < deck.length) {
    const current = deck[index];
    if (current !== undefined) return { card: current, deck: [...deck], nextIndex: index + 1 };
  }
  const nextDeck = shuffleDeck(source);
  const first = nextDeck[0];
  if (first === undefined) return null;
  return { card: first, deck: nextDeck, nextIndex: 1 };
}