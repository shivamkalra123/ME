export type PageId = 'hello' | 'about-me' | 'projects' | 'contact-me';

export const navigation: { id: PageId; label: string }[] = [
  { id: 'hello', label: '_hello' },
  { id: 'about-me', label: '_about-me' },
  { id: 'projects', label: '_projects' },
  { id: 'contact-me', label: '_contact-me' },
];

export const portfolio = {
  name: 'Shivam Kalra',
  handle: 'shivam-kalra',
  role: 'DevOps Engineer',
  focus: [
    'Cloud infrastructure', 'GitHub Enterprise', 'GitHub Actions', 'CI/CD pipelines', 'AWS',
    'Automation', 'Docker', 'Terraform', 'SAML & SCIM integrations', 'DevOps consulting & migrations',
  ],
  social: { x: '', linkedin: '', github: '' },
};

export const projects = [
  { id: 'ghes-upgrades', name: 'GitHub Enterprise Server upgrades', category: 'GitHub Enterprise / Migration', summary: 'Potential case study. Add the environment, upgrade path, role, and verified outcome.', technologies: ['GitHub Enterprise Server', 'Migration'] },
  { id: 'actions-automation', name: 'GitHub Actions automation', category: 'CI/CD / Automation', summary: 'Potential case study. Add the workflow problem, implementation, and verified outcome.', technologies: ['GitHub Actions', 'CI/CD'] },
  { id: 'aws-docker', name: 'AWS & Docker deployments', category: 'Cloud / Containers', summary: 'Potential case study. Add the deployment architecture and confirmed contribution.', technologies: ['AWS', 'Docker'] },
  { id: 'terraform-identity', name: 'Terraform & identity integrations', category: 'Infrastructure / Identity', summary: 'Potential case study. Add scope, SAML or SCIM details, and verified results.', technologies: ['Terraform', 'SAML', 'SCIM'] },
];

export const experience = [
  { role: 'Role and organisation to add', dates: 'Dates to add', detail: 'Add verified responsibilities and contributions.' },
  { role: 'Previous experience to add', dates: 'Dates to add', detail: 'Add confirmed work, consulting, or migration experience.' },
];

export function currentPage(): PageId {
  const value = window.location.hash.replace('#', '') as PageId;
  return navigation.some((item) => item.id === value) ? value : 'hello';
}
