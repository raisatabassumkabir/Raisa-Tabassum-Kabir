export const site = {
  name: "Raisa Tabassum Kabir",
  role: "Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "kabirraisatabassum@gmail.com",
  github: "https://github.com/raisatabassumkabir",
  linkedin: "https://www.linkedin.com/in/raisa-tabassum-kabir-5898ba298",
  url: "https://raisa-tabassum-kabir.onrender.com",
};

export const meetingTypes = [
  {
    id: "quick-chat",
    title: "Quick Chat",
    duration: "15 min",
    description: "A short introduction, a quick question, or just to say hello.",
  },
  {
    id: "project-call",
    title: "Project Call",
    duration: "30 min",
    description: "Talk through a project, a role, or a technical challenge.",
  },
  {
    id: "deep-dive",
    title: "Deep Dive",
    duration: "60 min",
    description: "A longer session on architecture, collaboration or hiring.",
  },
] as const;

export type MeetingTypeId = (typeof meetingTypes)[number]["id"];

/** Opens Gmail's web composer — works even when no desktop mail app is set up. */
export function gmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: site.email, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function mailtoUrl(subject = "", body = "") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
