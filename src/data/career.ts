import { createHash } from 'node:crypto';
import type { Locale } from '../i18n/ui';

export type Branch = 'main' | 'cloud' | 'ai';

export interface Commit {
  /** Decimal year; the graph places commits at their real point in time. */
  at: number;
  branch: Branch;
  message: Record<Locale, string>;
  /** Anchor on the CV page. */
  cv?: string;
  head?: boolean;
}

/**
 * Career as a commit history. `main` is the leadership path; `cloud` forks at the
 * AWS practice and merges back when the DevOps lead role starts; `ai` is the
 * current branch, where HEAD lives.
 */
export const commits: Commit[] = [
  {
    at: 2007.45,
    branch: 'main',
    message: { es: 'init: primer trabajo como desarrollador web', en: 'init: first job as a web developer' },
    cv: 'early',
  },
  {
    at: 2010.38,
    branch: 'main',
    message: { es: 'Globant: tech lead para EA Sports y Playdom', en: 'Globant: tech lead for EA Sports and Playdom' },
    cv: 'early',
  },
  {
    at: 2011.92,
    branch: 'main',
    message: {
      es: 'Magento, cuando casi nadie lo usaba en Argentina',
      en: 'Magento, back when almost nobody in Argentina used it',
    },
    cv: 'summa-developer',
  },
  {
    at: 2013.17,
    branch: 'main',
    message: { es: 'Technical Leader · Summa Solutions', en: 'Technical Leader · Summa Solutions' },
    cv: 'summa-leader',
  },
  {
    at: 2015.17,
    branch: 'main',
    message: {
      es: 'Technical Manager · lidero la práctica de AWS',
      en: 'Technical Manager · leading the AWS practice',
    },
    cv: 'summa-manager',
  },
  {
    at: 2018.3,
    branch: 'cloud',
    message: { es: 'Migraciones a la nube y CI/CD', en: 'Cloud migrations and CI/CD' },
    cv: 'carestino',
  },
  {
    at: 2018.79,
    branch: 'cloud',
    message: { es: 'DevOps: Terraform, Jenkins, Kubernetes', en: 'DevOps: Terraform, Jenkins, Kubernetes' },
    cv: 'phi',
  },
  {
    at: 2019.17,
    branch: 'main',
    message: { es: 'Technical Director · Summa Solutions', en: 'Technical Director · Summa Solutions' },
    cv: 'summa-director',
  },
  {
    at: 2021.67,
    branch: 'main',
    message: {
      es: 'merge: lidero DevOps y e-commerce headless',
      en: 'merge: leading DevOps and headless e-commerce',
    },
    cv: 'etailers',
  },
  {
    at: 2024.5,
    branch: 'main',
    message: {
      es: 'DXP Tech Director · Omni.Pro · 140+ personas',
      en: 'DXP Tech Director · Omni.Pro · 140+ people',
    },
    cv: 'omnipro',
  },
  {
    at: 2026.58,
    branch: 'main',
    message: { es: 'Martech Director · Globant', en: 'Martech Director · Globant' },
    cv: 'globant',
  },
  {
    at: 2026.87,
    branch: 'ai',
    message: {
      es: 'AI-first: transformo el equipo de desarrollo',
      en: 'AI-first: transforming the development team',
    },
    cv: 'globant',
    head: true,
  },
];

export const branchLabels: Record<Locale, Record<Branch, string>> = {
  es: { main: 'liderazgo', cloud: 'cloud', ai: 'IA' },
  en: { main: 'leadership', cloud: 'cloud', ai: 'AI' },
};

/** Short, stable git-style hash for a commit (derived from its English message). */
export function commitHash(c: Commit): string {
  return createHash('sha1').update(c.message.en).digest('hex').slice(0, 7);
}

export const headCommit = commits.find((c) => c.head)!;
