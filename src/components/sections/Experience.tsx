import { experiences } from '../../data/experience'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

export function Experience() {
  return (
    <SectionContainer
      id="experience"
      title="Work Experience"
      subtitle="My professional journey and key achievements"
    >
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <AnimatedSection
            key={exp.id}
            animation={index % 2 === 0 ? 'fade-left' : 'fade-right'}
            delay={index * 0.1}
          >
            <Card hover className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-8 hidden lg:block">
                <div className="w-4 h-4 rounded-full bg-[#3b82f6] dark:bg-[#60a5fa] border-4 border-white dark:border-[#0f172a]"></div>
              </div>

              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute -left-[33px] top-12 bottom-0 w-0.5 bg-[#e2e8f0] dark:bg-[#334155] hidden lg:block"></div>
              )}

              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-[#0f172a] dark:text-[#f1f5f9]">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-[#3b82f6] dark:text-[#60a5fa] font-medium">
                      {exp.company}
                    </p>
                  </div>

                  <div className="text-sm text-[#64748b] dark:text-[#94a3b8]">
                    {exp.duration.start} - {exp.duration.end}
                    {exp.location && ` • ${exp.location}`}
                  </div>
                </div>

                {/* Description */}
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm text-[#64748b] dark:text-[#94a3b8] flex gap-2"
                    >
                      <span className="text-[#3b82f6] dark:text-[#60a5fa] mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Achievements (if any) */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="pt-2">
                    <h4 className="text-sm font-semibold text-[#0f172a] dark:text-[#f1f5f9] mb-2">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-[#64748b] dark:text-[#94a3b8] flex gap-2"
                        >
                          <span className="text-green-500 mt-1.5">✓</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="tech">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      {/* Timeline Line (vertical line on the left for desktop) */}
      <div className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-[#e2e8f0] dark:bg-[#334155] hidden lg:block"></div>
    </SectionContainer>
  )
}
