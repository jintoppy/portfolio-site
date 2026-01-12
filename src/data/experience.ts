import type { Experience } from '../types/experience.types'

export const experiences: Experience[] = [
  {
    id: 'narvar',
    company: 'Narvar',
    role: 'Sr. Software Engineer',
    duration: {
      start: 'Jan 2025',
      end: 'Present'
    },
    description: [
      'Developed and maintained scalable backend services using Node.js, supporting key business applications',
      'Contributed to initial data sync pipelines using n8n to enable ML model training with richer datasets',
      'Built and extended custom Magento modules, enhancing e-commerce integration capabilities',
      'Performed production debugging and monitoring with Datadog, improving system reliability and visibility'
    ],
    technologies: ['Node.js', 'n8n', 'Magento', 'Datadog', 'ML Pipelines'],
    achievements: [
      'Enabled data availability for ML training by implementing foundational ETL flows using n8n',
      'Reduced critical issue resolution time by leveraging advanced observability tools'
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
    description: [
      'Architected and led development of AI-powered web applications utilizing cutting-edge technologies',
      'Designed scalable frontend architectures implementing best practices and modern development patterns',
      'Drove technical innovation through implementation of 3D web experiences using Three.js',
      'Led multiple teams across different projects while maintaining code quality and standards'
    ],
    technologies: ['Three.js', 'LangchainJS', 'CrewAI', 'React', 'TypeScript', 'AI Integration'],
    achievements: [
      'Established architectural guidelines resulting in 30% faster development cycles',
      'Successfully integrated AI capabilities using LangchainJS and CrewAI'
    ]
  },
  {
    id: 'scalable-capital',
    company: 'Scalable Capital',
    role: 'Senior Software Engineer',
    duration: {
      start: 'Aug 2021',
      end: 'Jul 2024'
    },
    description: [
      'Delivered an advanced, high-performing financial application powered by NextJS, GraphQL, and TypeScript',
      'Ensured the app achieved usability, functionality, and scalability goals through working closely with cross teams',
      'Maintained a high level of code quality and done major refactoring'
    ],
    technologies: ['NextJS', 'GraphQL', 'TypeScript', 'React', 'Financial Systems']
  },
  {
    id: 'publicis-sapient',
    company: 'Publicis Sapient',
    role: 'Manager, Experience Technology',
    duration: {
      start: 'Dec 2016',
      end: 'Jul 2021'
    },
    description: [
      'As the Frontend Technology Lead, led and managed multiple projects while mentoring a team of developers',
      'Oversaw the development of a major project utilizing React as frontend and Adobe AEM as backend',
      'Managed development of internal projects such as performance monitoring tools and build improvements',
      'Implemented DevOps practices using tools such as Docker and Kubernetes to streamline development and deployment processes'
    ],
    technologies: ['React', 'Adobe AEM', 'Docker', 'Kubernetes', 'DevOps', 'Performance Monitoring']
  },
  {
    id: 'thoughtworks',
    company: 'ThoughtWorks',
    role: 'UI Consultant',
    duration: {
      start: 'Nov 2014',
      end: 'Nov 2016'
    },
    description: [
      'Developed applications using modern frontend technologies such as Angular2/4, React+Redux and NodeJS',
      'Delivered technology training to different teams',
      'Participated in projects from the early stages, determining key decisions',
      'Assisted with recruitment and onboarding'
    ],
    technologies: ['Angular 2/4', 'React', 'Redux', 'Node.js', 'Training & Mentoring']
  },
  {
    id: 'accion-labs',
    company: 'Accion Labs',
    role: 'Senior Consultant',
    duration: {
      start: 'Dec 2012',
      end: 'Oct 2014'
    },
    description: [
      'Built development team and led successful project completion on Angular',
      'Contributed to recruitment process to identify ideal candidates'
    ],
    technologies: ['Angular', 'Team Building', 'Project Management']
  }
]
