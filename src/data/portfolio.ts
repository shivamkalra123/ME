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
  { id: 'local-kubernetes-platform', name: 'Local Kubernetes platform', category: 'Kubernetes / Delivery', summary: 'A web app and Orders API deployed to Kind with Docker and Helm. Two API pods run behind a Kubernetes Service with health checks, rolling updates, resource limits, and non-root container security.', technologies: ['Docker', 'Kind', 'Helm', 'Kubernetes'] },
  { id: 'observability-slo-stack', name: 'Observability and SLO stack', category: 'Observability / Reliability', summary: 'A local stack with Prometheus metrics, Grafana provisioning, and an error-budget burn-rate alert for an instrumented API.', technologies: ['Prometheus', 'Grafana', 'SLOs'] },
  { id: 'secure-config-pipeline', name: 'Secure configuration pipeline', category: 'Security / CI', summary: 'Kubernetes manifests validated in pull requests with schema checks, Checkov scans, and Conftest policies for non-root containers and resource limits.', technologies: ['GitHub Actions', 'Checkov', 'Conftest'] },
];

export const experience = [
  { role: 'Role and organisation to add', dates: 'Dates to add', detail: 'Add verified responsibilities and contributions.' },
  { role: 'Previous experience to add', dates: 'Dates to add', detail: 'Add confirmed work, consulting, or migration experience.' },
];

export function currentPage(): PageId {
  const value = window.location.hash.replace('#', '') as PageId;
  return navigation.some((item) => item.id === value) ? value : 'hello';
}
