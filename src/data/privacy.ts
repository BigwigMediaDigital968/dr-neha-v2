// ─────────────────────────────────────────────────────────────────────────────
// Privacy notice for the website, written to the structure the Digital Personal
// Data Protection Act, 2023 and DPDP Rules, 2025 expect (notice before consent,
// itemised data and purpose, withdrawal, rights, grievance, Board).
// Same file in v1 and v2. This is a draft for the client's legal review, not legal advice.
// TODO(CLIENT): confirm the data fiduciary (Dr. Neha's practice vs. Fortis), the
// grievance contact, and retention periods. Provide a Hindi version (Act s.5(3)).
// ─────────────────────────────────────────────────────────────────────────────

export const privacy = {
  updated: "16 December 2026",
  // TODO(CLIENT): named person and a dedicated inbox for privacy requests.
  grievance: { name: "[Grievance contact name]", email: "privacy@example.com" },
  summary: [
    "This website does not store your form entries. Your request goes straight to the clinic through WhatsApp or email.",
    "We ask only for what is needed to arrange your appointment.",
    "No advertising or tracking cookies are used. The map loads from Google only when you choose to open it.",
    "You can withdraw consent or ask us to delete your details at any time.",
  ],
  sections: [
    {
      h: "Who we are",
      p: [
        "This website is run for the practice of Dr. Neha Rastogi Panda, Infectious Diseases Specialist, Gurugram. For personal data you share through this website, the practice is the “data fiduciary” under the Digital Personal Data Protection Act, 2023.",
        "Hospital records created when you are treated at Fortis Memorial Research Institute are governed by the hospital's own privacy policy.",
      ],
    },
    {
      h: "What we collect, and why",
      list: [
        "Name and phone number: to confirm your appointment.",
        "Patient age, preferred date and visit type (optional): to offer a suitable slot.",
        "A short description of the concern (optional): to prepare for the consultation. Please don't share detailed medical information through the form.",
        "Emails and WhatsApp messages you send us: to reply to you.",
      ],
      p: ["We do not use this information for marketing unless you separately agree to receive health updates or vaccination reminders."],
    },
    {
      h: "How your request is sent",
      p: [
        "The appointment form does not save anything on this website. When you press “Send”, it opens WhatsApp or your email app with your message filled in, and you choose whether to send it. WhatsApp (Meta) and the email provider then handle the message under their own terms.",
      ],
    },
    {
      h: "Who we share it with",
      p: [
        "Only the clinic team and the hospital appointment desk, to arrange your visit. We never sell personal data. We share it with others only where the law requires.",
      ],
    },
    {
      h: "How long we keep it",
      p: [
        "Appointment messages are deleted once they are no longer needed for your appointment or follow-up, unless the law requires us to keep them longer. Medical records are kept as required by medical-records rules.",
      ],
    },
    {
      h: "Your rights",
      list: [
        "Ask what personal data we hold about you and who it was shared with.",
        "Ask us to correct, complete, update or delete it.",
        "Withdraw your consent at any time. This is as easy as giving it: message or email us. It doesn't affect anything done before you withdrew.",
        "Nominate someone to act for you in case of death or incapacity.",
        "Raise a grievance with us, and if it isn't resolved, complain to the Data Protection Board of India.",
      ],
    },
    {
      h: "Children",
      p: [
        "If the patient is under 18, a parent or lawful guardian should contact us and give consent on their behalf.",
      ],
    },
    {
      h: "Cookies and third-party content",
      p: [
        "This website does not use advertising or tracking cookies. The Google Map loads only after you press “Load map”. If we add analytics later, we will ask for your consent first and update this notice.",
      ],
    },
    {
      h: "Security",
      p: [
        "We take reasonable steps to protect the personal data we hold. If a breach affects your data, we will inform you and the Data Protection Board as the law requires.",
      ],
    },
  ],
};
