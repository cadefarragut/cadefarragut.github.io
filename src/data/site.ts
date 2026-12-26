// ─────────────────────────────────────────────────────────────
// All of your personal info lives here. Edit this file to fill
// in the site — layout/components read from it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Cade Farragut",
  tagline: "Firmware engineer at HPE · M.S. CS student at Georgia Tech",
  avatar: "/images/avatar.jpg", // your GitHub profile picture; replace the file to change it
  // DRAFT — rewrite in your own words.
  bio: `I work on firmware for HPE iLO, the system that lets you manage a server remotely, even when it's powered off. Outside of work I'm learning BJJ and reading.`,
  links: [
    { label: "GitHub", href: "https://github.com/cadefarragut" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/cadefarragut/" },
    // Uncomment once your PDF is at public/resume.pdf:
    // { label: "Résumé", href: "/resume.pdf", download: true },
  ],
  // A quote you like. Hidden while null. Example:
  // quote: { text: "A quote you like goes here.", source: "Author, Book" },
  quote: null as { text: string; source: string } | null,
  // The email you want public. Hidden while empty.
  email: "cade_farragut@yahoo.com",
};

// FILLER — one casual line under each section heading. Write these in your own voice.
// Leave any of them as "" to hide it.
export const sectionIntros = {
  experience: "Where I've worked so far.",
  projects: "Things I've built.",
  outside: "What I do when I'm not at work.",
  writing: "Things I've written, mostly about what I'm reading.",
  skills: "What I use day to day.",
  education: "Where I've studied.",
  contact: "The easiest way to reach me is email.",
};

// A short "what I'm up to right now" line under the intro. Update it whenever.
// Hidden while empty. Example: ["Reading Crime and Punishment", "Learning BJJ"]
export const currently: string[] = [];


// Grouped by company; roles listed newest first.
export const experience = [
  {
    org: "Hewlett Packard Enterprise",
    location: "Houston, TX",
    logo: "/images/logos/hpe.png",
    roles: [
      {
        title: "Systems Software Engineer",
        dates: "Jun 2025 – Present",
        points: [
          "Develop low-level C firmware for HPE iLO, the baseboard management controller (BMC) behind out-of-band server management on Synergy platforms",
          "Debugged and resolved 15+ firmware defects, tracing root causes across firmware, BIOS, and hardware teams",
          "Work on register-level configuration, boot initialization, and hardware interface logic",
        ],
      },
      {
        title: "Software Engineering Intern",
        dates: "Summer 2024",
        points: ["Built Python automation tools on the Redfish REST API to validate iLO firmware and catch regressions"],
      },
      {
        title: "Firmware Tester and Developer Intern",
        dates: "Summer 2023",
        points: ["Tested BIOS/UEFI firmware on Synergy blade servers across Windows, Linux, and ESXi, diagnosing boot issues with kernel logs, POST codes, and ACPI"],
      },
    ],
  },
  {
    org: "Louisiana State University IT",
    location: "Baton Rouge, LA",
    logo: "/images/logos/lsu.png",
    roles: [
      {
        title: "Senior Technical Support Agent",
        dates: "Feb 2023 – Nov 2024",
        points: [
          "Promoted from Technical Support Agent; led a team that resolved 1,000+ networking, authentication, OS, and hardware issues",
          "Recognized by LSU's CIO and received 20+ commendations",
        ],
      },
    ],
  },
];

export const education = [
  { school: "Georgia Institute of Technology", degree: "M.S. Computer Science", years: "Expected 2030", logo: "/images/logos/gt.png" },
  { school: "Louisiana State University", degree: "B.S. Computer Engineering", years: "2025", logo: "/images/logos/lsu.png" },
];

export const skills: Record<string, string[]> = {
  Languages: ["C/C++", "Python", "Assembly (x86, MIPS)"],
  Tools: ["Linux", "Git", "Postman", "GDB", "Valgrind"],
  "AI Tools": ["Claude Code", "GitHub Copilot"],
};

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  video?: string;   // local file in /public/videos, e.g. "/videos/demo.mp4"
  youtube?: string; // or a YouTube video ID
  image?: string;
  repo?: string;
  live?: string;
  photos?: { src: string; caption?: string; video?: string }[]; // opens as a gallery
};

const BT = "/images/projects/bartender";

export const projects: Project[] = [
  {
    title: "Automated Bartender",
    blurb: "Senior capstone with Enginuity Global: a PLC-controlled machine that makes 12 different drinks. A team of four (two mechanical engineers, one electrical engineer, and me). I built the touchscreen HMI, wrote the PLC ladder logic, and designed the wiring and power distribution with our EE.",
    tags: ["PLC", "Ladder Logic", "HMI", "Electrical"],
    image: `${BT}/thumb.jpg`, // 16:9 crop of 01.jpg
    repo: "https://github.com/cadefarragut/Automated-Bartender",
    // Captions are my guesses from the photos; edit as needed.
    photos: [
      { src: `${BT}/video-poster.jpg`, video: "/videos/bartender.mp4", caption: "The finished machine running" },
      { src: `${BT}/01.jpg`, caption: "The team with the finished build" },
      { src: `${BT}/02.jpg`, caption: "Finished build" },
      { src: `${BT}/13.jpg`, caption: "Early HMI drink UI" },
      { src: `${BT}/15.jpg`, caption: "HMI mounted on the cabinet" },
      { src: `${BT}/03.jpg`, caption: "Inside: pumps, valves, and control panel" },
      { src: `${BT}/04.jpg`, caption: "Starting the electrical panel" },
      { src: `${BT}/05.jpg`, caption: "Laying out the panel" },
      { src: `${BT}/06.jpg`, caption: "Building the enclosure" },
      { src: `${BT}/07.jpg`, caption: "Wiring and testing on the bench" },
      { src: `${BT}/08.jpg`, caption: "Mounting the casters" },
      { src: `${BT}/09.jpg`, caption: "Panel with PLC and HMI" },
      { src: `${BT}/10.jpg`, caption: "Panel installed in the cabinet" },
      { src: `${BT}/11.jpg`, caption: "Early HMI layout" },
      { src: `${BT}/12.jpg`, caption: "Pump and valve assembly" },
      { src: `${BT}/14.jpg`, caption: "Cabinet internals" },
    ],
  },
  // To add a project, copy the block above. Only title, blurb, and tags are required.
];

// Books page (/books). Add a line to add a book. `article` is the article's
// file name without .md, if you've written about it. `note` is optional.
export type Book = {
  title: string;
  author: string;
  translator?: string;
  cover?: string; // image in /public/images/books
  status: "reading" | "read";
  article?: string;
  note?: string;
};

export const books: Book[] = [
  // Covers live in public/images/books/. A book with no cover file shows its title in a box.
  { title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche", translator: "R.J. Hollingdale", cover: "/images/books/thus-spoke-zarathustra.jpg", status: "reading" },
  { title: "Republic", author: "Plato", cover: "/images/books/republic.jpg", status: "read" },
  { title: "Five Dialogues", author: "Plato", cover: "/images/books/five-dialogues.jpg", status: "read" },
  { title: "Notes from Underground", author: "Fyodor Dostoevsky", translator: "Pevear & Volokhonsky", cover: "/images/books/notes-from-underground.jpg", status: "read", article: "rational-egoism" },
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", translator: "Pevear & Volokhonsky", cover: "/images/books/crime-and-punishment.jpg", status: "read", article: "the-ordinary-vs-the-extraordinary" },
];

// "Outside work" section. `facts` show as small label/value pairs; `list` as a short list.
// Add `image` ("/images/...") or `youtube` (video ID) to any tile to show a photo or clip.
export type Interest = {
  title: string;
  text: string;
  facts?: { label: string; value: string }[];
  list?: string[];
  links?: { label: string; href: string }[];
  image?: string;
  youtube?: string;
  video?: string;
  photos?: { src: string; caption?: string }[]; // opens as a gallery from a "Photos" button
};

// Music page (/music): your Spotify playlist.
// `playlist` is the part after /playlist/ in the share link.
export const music = {
  playlist: "0pV8b4EraAysSy8lFnNcf1",
};

export const interests: Interest[] = [
  {
    title: "BJJ",
    text: "Training BJJ, about five months in.",
    // links: [{ label: "Related articles", href: "/articles?c=Martial%20Arts" }], // once you publish one
  },
  // Swap in once you have a game to show:
  // {
  //   title: "Game Development",
  //   text: "Learning Godot.",
  // },
  // {
  //   title: "Fitness",
  //   text: "I work out regularly.",
  // },
  {
    title: "House Music",
    text: "I listen to a lot of house music, and went to Ibiza for it.",
    links: [{ label: "What I'm listening to", href: "/music" }],
  },
  {
    title: "Reading",
    text: "Recently started reading philosophy and some classic novels. Reading now:",
    // Filled in from the books list above
    list: books.filter((b) => b.status === "reading").map((b) => `${b.title}, ${b.author}`),
    links: [
      { label: "All books", href: "/books" },
      { label: "Related articles", href: "/articles?c=Philosophy" },
    ],
  },
];

export const articleCategories = [
  "Philosophy",
  "Technology",
  "Martial Arts",
] as const;
