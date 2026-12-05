import {
  siExpo,
  siFastify,
  siGithubactions,
  siGraphql,
  siJavascript,
  siKotlin,
  siKubernetes,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOwasp,
  siPostgresql,
  siPrisma,
  siReact,
  siRedux,
  siSwift,
  siTypescript,
  siVtex,
  siWebauthn,
  type SimpleIcon,
} from "simple-icons";

/** Logos oficiais; o que não tiver aqui usa o ícone da categoria. */
export const LOGOS: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  "React Native": siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Redux: siRedux,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  Fastify: siFastify,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  Kotlin: siKotlin,
  Swift: siSwift,
  Kubernetes: siKubernetes,
  "GitHub Actions": siGithubactions,
  "EAS Build": siExpo,
  "VTEX IO": siVtex,
  "OWASP MASVS": siOwasp,
  WebAuthn: siWebauthn,
};

/** Marcas escuras demais para o fundo acendem em branco. */
export function visibleColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70 ? "#ffffff" : `#${hex}`;
}
