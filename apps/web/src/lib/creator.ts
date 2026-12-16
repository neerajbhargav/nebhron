export const CREATOR = {
  name: "Neeraj Bhargav Rondla",
  shortName: "Neeraj Bhargav",
  title: "Forward Deployed and Applied AI Engineer",
  location: "Jersey City, NJ",
  website: "https://neerajbhargav.com",
  photo: "https://neerajbhargav.com/lin.jpg",
  email: "rondlanbr@gmail.com",
  bio: "Neeraj takes ambiguous problems to production AI: Claude agents, RAG, eval-gated releases, and the full-stack interfaces and infrastructure underneath. He built Nebhron so anyone can use agent tooling without living in the terminal.",
  bioLong:
    "Head of AI and the only AI engineer at a 15-advisor NYC commercial real estate brokerage, where he runs the AI end to end. Open source on the side: VIBETTER, sidegig, memcon and readable. Nebhron is his answer to a simple problem: great agent tools exist, but most people can't install them.",
  social: {
    github: "https://github.com/neerajbhargav",
    linkedin: "https://www.linkedin.com/in/neerajbhargav",
    website: "https://neerajbhargav.com",
  },
} as const;

export type SocialKey = keyof typeof CREATOR.social;
