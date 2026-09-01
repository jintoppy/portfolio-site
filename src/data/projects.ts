import type { Project } from '../types/project.types'

export const projects: Project[] = [
  {
    id: 'rank-agent',
    title: 'Rank Agent - AI-native SEO Platform',
    description: 'An AI-native SEO platform for agencies, built end-to-end. AI-agent workflows automate website analysis, competitor research, keyword clustering, SEO strategy generation and technical recommendations, with AI-assisted content planning on top of OpenAI, Anthropic and Google Gemini. Currently in beta with SEO agencies.',
    technologies: ['Next.js', 'React', 'Node.js', 'TypeScript', 'OpenAI', 'Anthropic', 'Google Gemini', 'MCP'],
    liveUrl: 'https://therankagent.com',
    featured: true
  },
  {
    id: 'protractor-html-screenshot-reporter',
    title: 'Protractor HTML Screenshot Reporter',
    description: 'NPM module that provides HTML test reports with screenshots for Protractor E2E tests. Widely used in the testing community with 66 stars and significant downloads.',
    technologies: ['JavaScript', 'Protractor', 'Testing', 'HTML', 'Node.js'],
    githubUrl: 'https://github.com/jintoppy/protractor-html-screenshot-reporter',
    npmUrl: 'https://www.npmjs.org/package/protractor-html-screenshot-reporter',
    featured: true
  },
  {
    id: 'react-training',
    title: 'React Training Resources',
    description: 'Comprehensive training resource repository for React developers. Used in corporate training sessions and workshops.',
    technologies: ['React', 'JavaScript', 'Training', 'Documentation'],
    githubUrl: 'https://github.com/jintoppy/react-training',
    featured: true
  },
  {
    id: 'virtual-classroom',
    title: 'Virtual Classroom',
    description: 'WebRTC and WebSocket-based web application for real-time virtual classroom interactions. Features video conferencing, chat, and collaboration tools.',
    technologies: ['WebRTC', 'WebSocket', 'Node.js', 'Real-time', 'JavaScript'],
    githubUrl: 'https://github.com/jintoppy/virtual-classroom',
    featured: true
  },
  {
    id: 'protractor-e2e-bootstrap',
    title: 'Protractor E2E Bootstrap',
    description: 'Testing setup template and boilerplate for Protractor end-to-end testing. Helps teams quickly set up E2E testing infrastructure.',
    technologies: ['Protractor', 'E2E Testing', 'JavaScript', 'Testing Framework'],
    githubUrl: 'https://github.com/jintoppy/protractor-e2e-bootstrap',
    featured: false
  },
  {
    id: 'react-core-contribution',
    title: 'React Core Contribution',
    description: 'Contributed to React core library with PR #14313, improving the framework used by millions of developers worldwide.',
    technologies: ['React', 'JavaScript', 'Open Source'],
    githubUrl: 'https://github.com/facebook/react/pull/14313',
    featured: true
  },
  {
    id: 'enzyme-contribution',
    title: 'Enzyme Contribution',
    description: 'Contributed to Enzyme testing library with PR #1914, enhancing React component testing capabilities.',
    technologies: ['Enzyme', 'Testing', 'React', 'JavaScript'],
    githubUrl: 'https://github.com/enzymejs/enzyme/pull/1914',
    featured: false
  }
]
