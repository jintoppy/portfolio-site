export type Skill = {
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'tools' | 'automation' | 'other'
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'frontend' },
  { name: 'Angular', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'NextJS', category: 'frontend' },
  { name: 'Redux', category: 'frontend' },
  { name: 'RxJS', category: 'frontend' },
  { name: 'Three.js', category: 'frontend' },
  { name: 'PWA', category: 'frontend' },
  { name: 'HTML5', category: 'frontend' },
  { name: 'CSS3', category: 'frontend' },
  { name: 'Aurelia JS', category: 'frontend' },
  { name: 'jQuery', category: 'frontend' },
  { name: 'WebRTC', category: 'frontend' },

  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'GraphQL', category: 'backend' },
  { name: 'Magento', category: 'backend' },
  { name: 'Adobe AEM', category: 'backend' },
  { name: 'REST API', category: 'backend' },

  // Automation & Workflows
  { name: 'n8n', category: 'automation' },
  { name: 'Workflow Automation', category: 'automation' },
  { name: 'Zoho Marketing', category: 'automation' },
  { name: 'Marketing Funnels', category: 'automation' },
  { name: 'Data Integration', category: 'automation' },

  // DevOps
  { name: 'Docker', category: 'devops' },
  { name: 'Kubernetes', category: 'devops' },
  { name: 'Jenkins', category: 'devops' },
  { name: 'AWS', category: 'devops' },
  { name: 'Azure', category: 'devops' },
  { name: 'Helm', category: 'devops' },
  { name: 'Istio', category: 'devops' },
  { name: 'CI/CD', category: 'devops' },
  { name: 'Datadog', category: 'devops' },

  // Tools & Testing
  { name: 'Git', category: 'tools' },
  { name: 'Jest', category: 'tools' },
  { name: 'Cypress', category: 'tools' },
  { name: 'Protractor', category: 'tools' },
  { name: 'Jasmine', category: 'tools' },
  { name: 'TDD', category: 'tools' },
  { name: 'Design Patterns', category: 'tools' },

  // AI & Other
  { name: 'LangchainJS', category: 'other' },
  { name: 'CrewAI', category: 'other' },
]

export const skillCategories = {
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  automation: 'Automation & Workflows',
  devops: 'DevOps & Cloud',
  tools: 'Tools & Testing',
  other: 'AI & Emerging Tech'
}
