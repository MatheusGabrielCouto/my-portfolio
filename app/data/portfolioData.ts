import { translations } from "./translations";

/** IDs das seções para navegação e âncoras */
export const SECTION_IDS = {
  about: "sobre",
  experience: "experiencia",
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
