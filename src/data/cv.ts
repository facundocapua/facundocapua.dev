import type { Locale } from '../i18n/ui';

type T = Record<Locale, string>;
type TList = Record<Locale, string[]>;

export interface Role {
  id: string;
  company: string | T;
  title: T;
  /** ISO month, e.g. "2024-07". */
  start: string;
  /** ISO month, or null when current. */
  end: string | null;
  summary?: T;
  points?: TList;
  stack?: string[];
}

/** Main roles, newest first. Detailed from 2011 onward. */
export const roles: Role[] = [
  {
    id: 'globant',
    company: 'Globant',
    title: { es: 'Martech Director', en: 'Martech Director' },
    start: '2026-08',
    end: null,
    summary: {
      es: 'Globant adquirió Omni.Pro y continúo el mismo trabajo como Martech Director. Lidero la transformación del equipo de desarrollo hacia un paradigma AI-first.',
      en: 'Globant acquired Omni.Pro and I continue the same work as Martech Director. I am leading the development team’s transformation to an AI-first paradigm.',
    },
  },
  {
    id: 'omnipro',
    company: 'Omni.Pro',
    title: { es: 'DXP Tech Director', en: 'DXP Tech Director' },
    start: '2024-07',
    end: '2026-07',
    summary: {
      es: 'Lideré la organización de ingeniería responsable de soluciones de comercio y experiencia digital sobre Adobe Commerce y Adobe Experience Manager.',
      en: 'Led the engineering organization delivering digital commerce and experience solutions built on Adobe Commerce and Adobe Experience Manager.',
    },
    points: {
      es: [
        'Equipo de más de 140 profesionales en ingeniería, DevOps y arquitectura.',
        'Definición de arquitecturas de solución, modelos de integración y estándares técnicos.',
        'Excelencia operativa con prácticas ágiles, automatización DevOps y observabilidad.',
        'Implementaciones para empresas globales, equilibrando consistencia global y autonomía regional.',
      ],
      en: [
        'A team of 140+ professionals across engineering, DevOps and architecture.',
        'Defined solution architectures, integration models and technical standards.',
        'Operational excellence through agile practices, DevOps automation and observability.',
        'Implementations for global enterprises, balancing global consistency with regional autonomy.',
      ],
    },
    stack: ['Adobe Commerce', 'Adobe Experience Manager', 'DevOps', 'Observability'],
  },
  {
    id: 'etailers',
    company: 'The Etailers',
    title: { es: 'Lead Magento & DevOps Engineer', en: 'Lead Magento & DevOps Engineer' },
    start: '2021-09',
    end: '2024-10',
    summary: {
      es: 'Lideré la práctica de DevOps de la empresa y el desarrollo de soluciones de e-commerce headless.',
      en: 'Led the company’s DevOps practice and the development of headless e-commerce solutions.',
    },
    points: {
      es: [
        'Jenkins multinodo con autoescalado sobre spot instances y SSO con Google Workspace.',
        'Herramienta interna de reportes con versiones, paquetes, credenciales (Vault) y resultados de despliegues.',
        'E-commerce headless con Next.js, Tailwind y GraphQL.',
        'Análisis estático en cada pull request y tests end-to-end con Playwright.',
      ],
      en: [
        'Multi-node Jenkins autoscaling on spot instances, with Google Workspace single sign-on.',
        'Internal reporting tool covering versions, packages, credentials (Vault) and deployment results.',
        'Headless e-commerce with Next.js, Tailwind and GraphQL.',
        'Static analysis on every pull request and end-to-end tests with Playwright.',
      ],
    },
    stack: ['Magento', 'Jenkins', 'Next.js', 'GraphQL', 'Playwright'],
  },
  {
    id: 'summa-director',
    company: 'Summa Solutions',
    title: { es: 'Technical Director', en: 'Technical Director' },
    start: '2019-03',
    end: '2021-04',
    summary: {
      es: 'Lideré el equipo core, que construye las herramientas que hacen más efectivos a los equipos operativos, y el área de DevOps.',
      en: 'Led the core team, which builds the tools that make delivery teams more effective, and the DevOps area.',
    },
    points: {
      es: [
        'CLI interna para la experiencia de desarrollo: credenciales con Vault, gestión de Satis y datos de proyectos.',
        'Entornos de desarrollo bajo demanda y plantillas Terraform/Ansible para Magento y OroCommerce.',
        'Automatización del inicio de proyectos: repositorio, entornos y proceso de despliegue.',
        'Dashboard de métricas de proyectos, incluidos costos de AWS por entorno.',
      ],
      en: [
        'Internal developer-experience CLI: Vault credentials, Satis management and project data.',
        'On-demand development environments and Terraform/Ansible templates for Magento and OroCommerce.',
        'Automated project bootstrap: repository, environments and deployment process.',
        'Project metrics dashboard, including AWS costs per environment.',
      ],
    },
    stack: ['Terraform', 'Ansible', 'Jenkins', 'Vault', 'AWS'],
  },
  {
    id: 'summa-manager',
    company: 'Summa Solutions',
    title: { es: 'Technical Manager', en: 'Technical Manager' },
    start: '2015-03',
    end: '2018-04',
    points: {
      es: [
        'Liderazgo y coaching de líderes técnicos para asegurar la entrega y la salud de los proyectos.',
        'Líder de la práctica de AWS, integrando buenas prácticas de la comunidad a los procesos internos.',
        'Diseño de procesos y políticas: planes de carrera, escalamiento, gobierno, despliegues y calidad.',
      ],
      en: [
        'Led and coached technical leaders to ensure project delivery and health.',
        'Led the AWS practice, bringing community best practices into internal processes.',
        'Designed processes and policies: career paths, escalation, governance, deployments and quality.',
      ],
    },
  },
  {
    id: 'summa-leader',
    company: 'Summa Solutions',
    title: { es: 'Technical Leader', en: 'Technical Leader' },
    start: '2013-03',
    end: '2015-03',
    points: {
      es: [
        'Responsable técnico de proyectos Magento Community y Enterprise.',
        'Decisiones técnicas, diseño de soluciones, estándares de código y proceso de despliegue.',
        'Mentoring del equipo y negociación técnica directa con clientes.',
      ],
      en: [
        'Technical owner of Magento Community and Enterprise projects.',
        'Technical decisions, solution design, coding standards and the deployment process.',
        'Mentored the team and negotiated technical matters directly with clients.',
      ],
    },
  },
  {
    id: 'summa-developer',
    company: 'Summa Solutions',
    title: { es: 'PHP Senior Developer · Magento', en: 'PHP Senior Developer · Magento' },
    start: '2011-12',
    end: '2013-02',
    summary: {
      es: 'Especialista en Magento: proyectos desde cero, mantenimiento de sitios en producción y proyectos heredados de otras agencias.',
      en: 'Magento specialist: greenfield projects, production maintenance and projects taken over from other agencies.',
    },
  },
];

/** Consulting work that ran alongside the main roles. */
export const consulting: Role[] = [
  {
    id: 'carestino',
    company: 'Carestino',
    title: { es: 'Technical Consultant', en: 'Technical Consultant' },
    start: '2018-05',
    end: '2026-03',
    points: {
      es: [
        'Migración completa de hosting compartido a la nube, con CI/CD automatizado.',
        'Mejora de patrones de diseño en código legado y planificación del paso de monolito a microservicios.',
        'Coaching del equipo técnico.',
      ],
      en: [
        'Full migration from shared hosting to the cloud, with automated CI/CD.',
        'Improved design patterns in legacy code and planned the move from monolith to microservices.',
        'Coached the technical team.',
      ],
    },
    stack: ['AWS', 'Laravel', 'Symfony', 'Terraform'],
  },
  {
    id: 'glamit',
    company: 'Glamit',
    title: { es: 'Technical Consultant', en: 'Technical Consultant' },
    start: '2021-06',
    end: '2023-01',
    points: {
      es: [
        'Magento 2 sobre Kubernetes y migración de Magento 1 a Magento 2.',
        'CI/CD automatizado e integraciones entre Magento y otros servicios.',
      ],
      en: [
        'Magento 2 on Kubernetes and the Magento 1 to Magento 2 migration.',
        'Automated CI/CD and integrations between Magento and other services.',
      ],
    },
    stack: ['Magento 2', 'Kubernetes', 'AWS'],
  },
  {
    id: 'phi',
    company: 'Phi Professional Services',
    title: { es: 'DevOps Engineer', en: 'DevOps Engineer' },
    start: '2018-10',
    end: '2019-03',
    points: {
      es: [
        'Para empresas líderes de fotografía de stock y bebidas en EE. UU.: infraestructura como código, pipelines de Jenkins y migración de datacenter on-prem a AWS.',
      ],
      en: [
        'For leading US stock-photo and beverage companies: infrastructure as code, Jenkins pipelines and an on-prem datacenter migration to AWS.',
      ],
    },
    stack: ['Terraform', 'Jenkins', 'Kubernetes', 'AWS'],
  },
  {
    id: 'independent',
    company: { es: 'Independiente', en: 'Self-employed' },
    title: { es: 'Software Developer', en: 'Software Developer' },
    start: '2018-04',
    end: '2019-02',
    points: {
      es: ['Migraciones a AWS, desarrollo de APIs y desarrollo Magento.'],
      en: ['AWS migrations, API development and Magento development.'],
    },
    stack: ['Python', 'Docker', 'Laravel', 'RabbitMQ', 'Elasticsearch'],
  },
];

export const earlyYears: T = {
  es: 'Entre 2007 y 2011 trabajé como desarrollador web en Proyectiva, BHDM, NoblinkTV y Pixable, y en Globant como software engineer y tech lead para EA Sports y Playdom.',
  en: 'Between 2007 and 2011 I worked as a web developer at Proyectiva, BHDM, NoblinkTV and Pixable, and at Globant as a software engineer and tech lead for EA Sports and Playdom.',
};

export interface Certification {
  name: string;
  issuer: string;
  /** Verification URL; empty until Facundo provides it. */
  url: string;
}

export const certifications: Certification[] = [
  { name: 'AWS Certified Solutions Architect – Professional', issuer: 'Amazon Web Services', url: '' },
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', url: '' },
  { name: 'Adobe Certified Professional – Adobe Commerce Business Practitioner', issuer: 'Adobe', url: '' },
  { name: 'Magento Certified Developer Plus', issuer: 'Magento', url: '' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', url: '' },
  { name: 'EF SET English Certificate · C1 Advanced', issuer: 'EF', url: '' },
];

export const education: { school: string; detail: T; years: string }[] = [
  {
    school: 'UTN',
    detail: { es: 'Ingeniería en Sistemas (incompleta)', en: 'Systems Engineering (incomplete)' },
    years: '2006–2008',
  },
  {
    school: 'ORT Argentina',
    detail: {
      es: 'Bachillerato técnico con orientación en informática',
      en: 'Technical high school diploma, computing track',
    },
    years: '1998–2003',
  },
];

export const languages: T[] = [
  { es: 'Español · nativo', en: 'Spanish · native' },
  { es: 'Inglés · profesional (EF SET C1)', en: 'English · professional (EF SET C1)' },
];

export const skills = [
  'Adobe Commerce / Magento',
  'Adobe Experience Manager',
  'AWS',
  'DevOps · CI/CD',
  'Terraform',
  'Kubernetes',
  'Docker',
  'PHP',
  'Node.js',
  'TypeScript',
  'Next.js',
  'GraphQL',
  'Claude',
];

export function formatPeriod(role: Pick<Role, 'start' | 'end'>, locale: Locale): string {
  const fmt = (iso: string) => {
    const [y, m] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(y, m - 1, 1)));
  };
  const end = role.end ? fmt(role.end) : locale === 'es' ? 'hoy' : 'present';
  return `${fmt(role.start)} – ${end}`;
}

export function companyName(role: Pick<Role, 'company'>, locale: Locale): string {
  return typeof role.company === 'string' ? role.company : role.company[locale];
}
