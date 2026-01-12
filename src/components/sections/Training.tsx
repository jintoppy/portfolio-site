import { FiUsers, FiAward, FiBookOpen, FiTrendingUp } from 'react-icons/fi'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

const trainingStats = [
  {
    icon: FiUsers,
    number: '100+',
    label: 'Companies Trained',
    description: 'Delivered training to major corporations'
  },
  {
    icon: FiBookOpen,
    number: '20+',
    label: 'Topics Covered',
    description: 'From React to Angular, Node.js to TypeScript'
  },
  {
    icon: FiAward,
    number: '1000+',
    label: 'Professionals Trained',
    description: 'Helping developers level up their skills'
  },
  {
    icon: FiTrendingUp,
    number: '8+',
    label: 'Years Teaching',
    description: 'Consistent knowledge sharing since 2014'
  }
]

const trainingTopics = [
  'React & Redux',
  'Angular',
  'Node.js',
  'TypeScript',
  'JavaScript ES6+',
  'NextJS',
  'GraphQL',
  'Testing (Jest, Cypress)',
  'Modern Web Development',
  'Architecture & Design Patterns'
]

export function Training() {
  return (
    <SectionContainer
      id="training"
      title="Corporate Training & Speaking"
      subtitle="Empowering developers and teams across 100+ companies with cutting-edge web technologies"
    >
      <div className="space-y-16">
        {/* Stats Grid */}
        <AnimatedSection animation="fade-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainingStats.map((stat, index) => (
              <Card key={index} hover className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-[#3b82f6]/10 dark:bg-[#60a5fa]/10">
                    <stat.icon className="w-8 h-8 text-[#3b82f6] dark:text-[#60a5fa]" />
                  </div>
                </div>
                <div className="text-4xl font-bold text-[#3b82f6] dark:text-[#60a5fa] mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9] mb-2">
                  {stat.label}
                </div>
                <p className="text-sm text-[#64748b] dark:text-[#94a3b8]">
                  {stat.description}
                </p>
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Training Images & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: Images */}
          <AnimatedSection animation="fade-right">
            <div className="space-y-4">
              {/* Main Training Image */}
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/training2.jpg"
                  alt="Angular and NodeJS Training Session"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Caption */}
              <p className="text-sm text-center text-[#64748b] dark:text-[#94a3b8] italic">
                Angular(4.0) + Node.js Training Session with participants
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Content */}
          <AnimatedSection animation="fade-left" delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-[#0f172a] dark:text-[#f1f5f9]">
                Expert Technical Trainer & Speaker
              </h3>

              <p className="text-base text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
                With over 8 years of experience in corporate training, I've had the privilege of
                training development teams at 100+ companies across various industries. My training
                sessions focus on modern web technologies, best practices, and real-world application
                of concepts.
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                  Training Specializations:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {trainingTopics.map((topic) => (
                    <Badge key={topic} variant="skill">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <h4 className="font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                  Highlights:
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-[#64748b] dark:text-[#94a3b8]">
                    <span className="text-[#3b82f6] dark:text-[#60a5fa] mt-1">✓</span>
                    <span>Delivered hands-on training sessions on React, Angular, Node.js, and modern web frameworks</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#64748b] dark:text-[#94a3b8]">
                    <span className="text-[#3b82f6] dark:text-[#60a5fa] mt-1">✓</span>
                    <span>Conducted workshops at major tech conferences and meetups</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#64748b] dark:text-[#94a3b8]">
                    <span className="text-[#3b82f6] dark:text-[#60a5fa] mt-1">✓</span>
                    <span>Customized training programs based on team skill levels and project requirements</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#64748b] dark:text-[#94a3b8]">
                    <span className="text-[#3b82f6] dark:text-[#60a5fa] mt-1">✓</span>
                    <span>Created comprehensive training materials and repositories for continued learning</span>
                  </li>
                </ul>
              </div>

              {/* Speaking Engagements */}
              <div className="pt-4">
                <h4 className="font-semibold text-[#0f172a] dark:text-[#f1f5f9] mb-3">
                  Conference & Meetup Talks:
                </h4>
                <div className="space-y-2">
                  <a
                    href="http://www.meetup.com/JSChannel-Bengaluru/events/1795"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#3b82f6] dark:text-[#60a5fa] hover:underline"
                  >
                    → JSChannel Bengaluru Meetup
                  </a>
                  <a
                    href="https://www.meetup.com/ThoughtWorks-Bangalore/events/247048257/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#3b82f6] dark:text-[#60a5fa] hover:underline"
                  >
                    → ThoughtWorks Bangalore Meetup
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </SectionContainer>
  )
}
