import type { Experience } from '../types/experience.types'

export const experiences: Experience[] = [
  {
    id: 'rank-agent',
    company: 'Rank Agent (Independent Product)',
    role: 'Founder & Full Stack Engineer',
    duration: {
      start: 'Mar 2026',
      end: 'Present'
    },
    location: 'Bengaluru, India',
    description: [
      'Building an AI-native SEO platform for agencies end-to-end: product discovery, system architecture, full stack development, AI integration and deployment',
      'Architected the platform using React, Next.js, Node.js and TypeScript with a modular architecture designed for scalability and future AI capabilities',
      'Designed AI-agent workflows that automate website analysis, competitor research, keyword clustering, SEO strategy generation and technical recommendations',
      'Built AI-assisted content generation workflows using OpenAI, Anthropic and Google Gemini for automated research, content planning and SEO-optimized article generation'
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'TypeScript', 'OpenAI', 'Anthropic', 'Google Gemini', 'MCP', 'Claude Code'],
    achievements: [
      'Shipped the platform to beta with SEO agencies, refining workflows against real customer feedback',
      'Accelerated development using Claude Code and Model Context Protocol (MCP) driven engineering workflows'
    ]
  },
  {
    id: 'narvar',
    company: 'Narvar',
    role: 'Senior Software Engineer',
    duration: {
      start: 'Jan 2025',
      end: 'Mar 2026'
    },
    location: 'Bengaluru, India',
    description: [
      'Designed and implemented automated ETL workflows using n8n to collect, transform and distribute operational data for downstream Machine Learning pipelines',
      'Developed backend services and APIs supporting customer support workflows, improving maintainability while enabling faster delivery of new capabilities',
      'Built and enhanced customer-facing modules using Next.js, delivering performant and scalable experiences for enterprise retail customers',
      'Partnered with Data Science teams to understand evolving data requirements and design reliable ingestion pipelines supporting ML use cases'
    ],
    technologies: ['Next.js', 'Node.js', 'n8n', 'Datadog', 'ETL', 'ML Pipelines'],
    achievements: [
      'Replaced manual data preparation with reliable automated pipelines, unblocking AI initiatives',
      'Used Datadog extensively for production monitoring and root cause analysis, reducing issue resolution time'
    ]
  },
  {
    id: 'webtiga',
    company: 'Webtiga Pvt Ltd',
    role: 'UI Architect',
    duration: {
      start: 'Mar 2024',
      end: 'Nov 2024'
    },
    location: 'Bengaluru, India',
    description: [
      'Designed a scalable frontend architecture that became the foundation for multiple AI-powered applications',
      'Built autonomous workflows using CrewAI, enabling multiple AI agents to collaborate on business processes and automate complex tasks',
      'Introduced reusable architectural patterns, project structures and engineering guidelines across new projects',
      'Developed immersive customer experiences using Three.js, enabling interactive 3D visualizations within web applications'
    ],
    technologies: ['Three.js', 'CrewAI', 'LangchainJS', 'React', 'TypeScript', 'AI Integration'],
    achievements: [
      'Reduced development effort by approximately 30% across new projects through reusable architecture',
      'Improved consistency and accelerated feature development for AI-powered applications'
    ]
  },
  {
    id: 'scalable-capital',
    company: 'Scalable Capital',
    role: 'Senior Software Engineer',
    duration: {
      start: 'Aug 2021',
      end: 'Jul 2023'
    },
    location: 'Bengaluru, India',
    description: [
      'Delivered investment workflows using React, Next.js, GraphQL and TypeScript, contributing to features used daily by European brokerage customers',
      'Led significant frontend refactoring initiatives that reduced technical debt and improved long-term maintainability',
      'Improved frontend performance through continuous optimization of rendering, state management and application architecture',
      'Collaborated closely with Product Managers, UX Designers and Backend Engineers to deliver complex financial features'
    ],
    technologies: ['Next.js', 'React', 'GraphQL', 'TypeScript', 'Financial Systems']
  },
  {
    id: 'publicis-sapient',
    company: 'Publicis Sapient',
    role: 'Manager - Experience Technology',
    duration: {
      start: 'Dec 2016',
      end: 'Jul 2021'
    },
    location: 'Bengaluru, India',
    description: [
      'Led frontend architecture for multiple enterprise applications built using React and Adobe Experience Manager (AEM)',
      'Managed and mentored a team of 8-10 engineers, conducting technical design reviews, sprint planning, code reviews and career mentoring',
      'Built internal engineering tools that improved build performance, simplified development workflows and enhanced developer productivity',
      'Championed adoption of Docker, Kubernetes and modern DevOps practices across engineering teams'
    ],
    technologies: ['React', 'Adobe AEM', 'Docker', 'Kubernetes', 'DevOps', 'Performance Monitoring']
  },
  {
    id: 'thoughtworks',
    company: 'Thoughtworks',
    role: 'UI Consultant',
    duration: {
      start: 'Nov 2014',
      end: 'Nov 2016'
    },
    location: 'Bengaluru, India',
    description: [
      'Developed enterprise web applications using React, Angular and Node.js across multiple business domains',
      'Collaborated directly with client engineering teams to design scalable application architectures and establish frontend best practices',
      'Conducted technical workshops, internal training sessions and knowledge-sharing initiatives',
      'Presented technical sessions at internal engineering communities and external meetups'
    ],
    technologies: ['React', 'Angular', 'Redux', 'Node.js', 'Training & Mentoring']
  },
  {
    id: 'accion-labs',
    company: 'Accion Labs',
    role: 'Senior Consultant',
    duration: {
      start: 'Dec 2012',
      end: 'Oct 2014'
    },
    location: 'Bengaluru, India',
    description: [
      'Built and led a frontend engineering team responsible for delivering Angular-based enterprise applications',
      'Worked closely with business stakeholders to translate requirements into scalable web solutions',
      'Introduced frontend development practices and coding standards that improved maintainability across the team',
      'Participated in technical hiring, candidate evaluation and onboarding, and mentored junior developers'
    ],
    technologies: ['Angular', 'JavaScript', 'Team Building', 'Mentoring']
  }
]
