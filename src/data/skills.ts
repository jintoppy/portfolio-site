export type Skill = {
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'tools' | 'automation' | 'ai' | 'seo' | 'other'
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
  { name: 'PostgreSQL', category: 'backend' },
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

  // AI
  { name: 'AI Agents', category: 'ai' },
  { name: 'LLM Integration', category: 'ai' },
  { name: 'Prompt Engineering', category: 'ai' },
  { name: 'OpenAI API', category: 'ai' },
  { name: 'Anthropic API', category: 'ai' },
  { name: 'Google Gemini API', category: 'ai' },
  { name: 'Claude Code', category: 'ai' },
  { name: 'Model Context Protocol (MCP)', category: 'ai' },
  { name: 'CrewAI', category: 'ai' },
  { name: 'LangchainJS', category: 'ai' },

  // SEO
  { name: 'Technical SEO', category: 'seo' },
  { name: 'Core Web Vitals', category: 'seo' },
  { name: 'Google Search Console', category: 'seo' },
  { name: 'Google Analytics', category: 'seo' },
  { name: 'Keyword Research', category: 'seo' },
  { name: 'Content Strategy', category: 'seo' },
]

export const skillCategories = {
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  automation: 'Automation & Workflows',
  devops: 'DevOps & Cloud',
  tools: 'Tools & Testing',
  ai: 'AI & LLM Engineering',
  seo: 'SEO & Growth Engineering',
  other: 'Other'
}
