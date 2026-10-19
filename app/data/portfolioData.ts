import { translations } from "./translations";

/** IDs das seções para navegação e âncoras */
export const SECTION_IDS = {
  about: "sobre",
  experience: "experiencia",
  projects: "projetos",
  skills: "skills",
  contact: "contato",
} as const;

/** Lista de tecnologias (sem tradução) */
export const SKILLS_LIST = [
  "React",
  "Next.js",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Redux",
  "Node.js",
  "NestJS",
  "Fastify",
  "REST APIs",
  "GraphQL",
  "PostgreSQL",
  "Prisma",
  "Kotlin",
  "Swift",
  "AWS",
  "Kubernetes",
  "GitHub Actions",
  "CI/CD",
  "EAS Build",
  "CodePush",
  "VTEX IO",
  "SSL Pinning",
  "OWASP MASVS",
  "WebAuthn",
] as const;

/** Tags por experiência (não traduzidas) */
export const EXPERIENCE_TAGS = {
  ica: [
    "React Native",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Kotlin",
    "Swift",
    "WebAuthn",
    "OWASP MASVS",
    "PostgreSQL",
  ],
  cigam: ["React", "TypeScript", "Redux", "REST APIs", "GraphQL", "CI/CD"],
  codeby: ["VTEX IO", "React", "TypeScript", "Jest", "REST APIs"],
  allnftshop: ["AWS", "Kubernetes", "EC2", "S3", "CloudFront", "CI/CD", "Route 53"],
} as const;

/** Tipo de acesso ao projeto publicado */
export type ProjectAccess = "demo" | "public" | "login";

/** Projetos: identidade, prints e metadados (não traduzidos) */
export const PROJECTS = [
  {
    key: "delivery",
    slug: "delivery-saas",
    name: "Delivery SaaS",
    url: "https://dashboard.kodexasystems.com/",
    domain: "dashboard.kodexasystems.com",
    accent: "#3b82f6",
    access: "login",
    secondary: {
      url: "https://delivery.kodexasystems.com/",
      domain: "delivery.kodexasystems.com",
    },
    tags: ["SaaS", "Admin Panel", "Online Menu", "Passkeys"],
    screens: [
      { src: "/projects/delivery/dashboard.webp" },
      { src: "/projects/delivery/produtos.webp" },
      { src: "/projects/delivery/cupons.webp" },
      { src: "/projects/delivery/cardapio.webp", domain: "delivery.kodexasystems.com" },
    ],
    mobile: "/projects/delivery/mobile.webp",
  },
  {
    key: "cinetrack",
    slug: "cinetrack",
    name: "CineTrack",
    url: "https://cinetrack.kodexasystems.com/",
    domain: "cinetrack.kodexasystems.com",
    accent: "#e11d2e",
    access: "public",
    tags: ["Watchlist", "Calendar", "Recommendations"],
    screens: [
      { src: "/projects/cinetrack/d1.webp" },
      { src: "/projects/cinetrack/d2.webp" },
      { src: "/projects/cinetrack/d3.webp" },
    ],
    mobile: "/projects/cinetrack/m1.webp",
  },
  {
    key: "controleAnimal",
    slug: "controle-animal",
    name: "Controle Animal",
    url: "https://controle-animal-front.vercel.app/",
    domain: "controle-animal-front.vercel.app",
    accent: "#ea580c",
    access: "demo",
    tags: ["Adoptions", "Donations", "Agenda"],
    screens: [
      { src: "/projects/animal/d1.webp" },
      { src: "/projects/animal/d2.webp" },
      { src: "/projects/animal/d3.webp" },
    ],
    mobile: "/projects/animal/m1.webp",
  },
  {
    key: "nexo",
    slug: "nexo",
    name: "Nexo",
    url: "https://financeiro.kodexasystems.com/",
    domain: "financeiro.kodexasystems.com",
    accent: "#7c5cf0",
    access: "login",
    tags: ["Finance", "Insights", "Modular"],
    screens: [
      { src: "/projects/nexo/inicio.webp" },
      { src: "/projects/nexo/insights.webp" },
      { src: "/projects/nexo/relatorios.webp" },
      { src: "/projects/nexo/simulador.webp" },
    ],
    mobile: "/projects/nexo/mobile.webp",
  },
  {
    key: "alicerce",
    slug: "alicerce",
    name: "Alicerce",
    url: "https://alicerce-eta.vercel.app/",
    domain: "alicerce-eta.vercel.app",
    accent: "#f59e0b",
    access: "demo",
    tags: ["Dashboard", "FIIs", "Dividends"],
    screens: [
      { src: "/projects/alicerce/d1.webp" },
      { src: "/projects/alicerce/d2.webp" },
      { src: "/projects/alicerce/d3.webp" },
    ],
    mobile: "/projects/alicerce/m1.webp",
  },
  {
    key: "englishLab",
    slug: "english-lab",
    name: "English Lab",
    url: "https://english.kodexasystems.com",
    domain: "english.kodexasystems.com",
    accent: "#22a85a",
    access: "public",
    tags: ["FSRS", "Flashcards", "Anki import"],
    screens: [{ src: "/projects/english/d1.webp" }, { src: "/projects/english/d2.webp" }],
    mobile: "/projects/english/m1.webp",
  },
] as const;

/** Links de contato externos */
export const CONTACT_LINKS = {
  email: "mailto:matheus.gabriel.couto@hotmail.com",
  phone: "tel:+5569999598313",
  github: "https://github.com/MatheusGabrielCouto",
  linkedin: "https://linkedin.com/in/matheus-gabriel-pereira-do-couto-1248611b3",
  cvPdf: "/Curriculum.pdf",
} as const;

export type TranslationLocale = (typeof translations)["pt"] | (typeof translations)["en"];

export function buildNavLinks(t: TranslationLocale) {
  return [
    { href: `#${SECTION_IDS.about}`, label: t.nav.about },
    { href: `#${SECTION_IDS.experience}`, label: t.nav.experience },
    { href: `#${SECTION_IDS.projects}`, label: t.nav.projects },
    { href: `#${SECTION_IDS.skills}`, label: t.nav.skills },
    { href: `#${SECTION_IDS.contact}`, label: t.nav.contact },
  ];
}

export function buildStats(t: TranslationLocale) {
  return [
    { value: "5+", label: t.stats.years },
    { value: "30k+", label: t.stats.activeUsers },
    { value: "50k+", label: t.stats.downloads },
    { value: "120k+", label: t.stats.concurrent },
  ];
}

export function buildProjects(t: TranslationLocale) {
  return PROJECTS.map((project) => {
    const copy = t.projects[project.key];
    return {
      key: project.key,
      slug: project.slug,
      name: project.name,
      url: project.url,
      domain: project.domain,
      accent: project.accent,
      tags: [...project.tags],
      mobile: project.mobile,
      category: copy.category,
      description: copy.description,
      highlights: [...copy.highlights] as string[],
      accessLabel: t.projects.access[project.access],
      secondary: "secondary" in project ? project.secondary : undefined,
      screens: project.screens.map((screen, i) => ({
        src: screen.src,
        domain: "domain" in screen ? screen.domain : project.domain,
        label: copy.screens[i] as string,
      })),
    };
  });
}

export type Project = ReturnType<typeof buildProjects>[number];

export function buildExperiences(t: TranslationLocale) {
  return [
    {
      company: "Grupo Ica",
      role: t.experience.ica.role,
      period: t.experience.ica.period,
      location: t.experience.ica.location,
      highlights: [t.experience.ica.h1, t.experience.ica.h2, t.experience.ica.h3, t.experience.ica.h4],
      tags: [...EXPERIENCE_TAGS.ica],
    },
    {
      company: "CIGAM Software de Gestão",
      role: t.experience.cigam.role,
      period: t.experience.cigam.period,
      location: t.experience.cigam.location,
      highlights: [t.experience.cigam.h1, t.experience.cigam.h2, t.experience.cigam.h3],
      tags: [...EXPERIENCE_TAGS.cigam],
    },
    {
      company: "Codeby",
      role: t.experience.codeby.role,
      period: t.experience.codeby.period,
      location: t.experience.codeby.location,
      highlights: [t.experience.codeby.h1, t.experience.codeby.h2, t.experience.codeby.h3],
      tags: [...EXPERIENCE_TAGS.codeby],
    },
    {
      company: "AllNftShop",
      role: t.experience.allnftshop.role,
      period: t.experience.allnftshop.period,
      location: t.experience.allnftshop.location,
      highlights: [
        t.experience.allnftshop.h1,
        t.experience.allnftshop.h2,
        t.experience.allnftshop.h3,
        t.experience.allnftshop.h4,
      ],
      tags: [...EXPERIENCE_TAGS.allnftshop],
    },
  ];
}
