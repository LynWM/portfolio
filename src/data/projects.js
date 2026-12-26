export const projects = [
  {
    slug: "anika-initiative",
    title: "Anika Initiative website",
    summary:
      "A public website and admin dashboard for a real organisation, built with a team as our Moringa School capstone. I worked on responsive layouts and login with role-based access.",
    tags: ["React", "Tailwind CSS", "Flask", "SQL"],
    image: "", // e.g. "/projects/anika.png" (file in public/projects/)
    designDecision: "", // one sentence on a choice you made and why. Leave empty to hide it.
    liveUrl: "", // leave empty to hide the button
    codeUrl: "",
    hasCaseStudy: true,

    // Case study
     role: "Frontend and authentication",
    team: "", // e.g. "4 developers"
    timeline: "", // e.g. "Jun to Aug 2026"
    problem: "", // who Anika Initiative is and what they needed
    features: [
      "A public website that tells visitors what Anika Initiative does",
      "An admin dashboard for managing the site's content",
      "Login with role-based access, so each admin only sees what their role allows",
    ],
    myPart:
      "I built and refined components of the public website, focusing on responsive layouts, usability, and user experience. I also implemented login authentication and role-based access for the different administrative users.",
    gallery: [], // e.g. [{ src: "/projects/anika-mobile.png", alt: "Mobile view of the home page" }]
    designDetail: { decision: "", why: "" },
    learned: [], // e.g. ["What working in a team taught me", "One thing I'd change with more time"]
  },

  {
    slug: "quick-aid",
    title: "Quick Aid mobile app",
    summary:
      "A cross-platform first-aid app with step-by-step guides, emergency hotlines, and a map of nearby medical facilities. Built as my final-year project.",
    tags: ["Flutter", "Dart", "Firebase"],
    image: "",
    designDecision: "",
    liveUrl: "", // a demo link or video works here
    codeUrl: "",
    hasCaseStudy: true,

    // case study
     role: "Solo developer",
    team: "",
    timeline: "",
    problem: "", // why first aid, and what people need in an emergency
    features: [
      "First-aid guides for common emergencies",
      "Emergency hotlines you can reach quickly",
      "A map that locates nearby medical facilities",
      "User authentication and saved contacts through Firebase",
    ],
    myPart:
      "I built the frontend in Flutter so the app runs on both Android and iOS from one codebase. Firebase handles the backend: storage, contacts, and user authentication.",
    gallery: [],
    designDetail: { decision: "", why: "" },
    learned: [],
  },
];