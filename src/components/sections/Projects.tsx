import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { SiNpm } from 'react-icons/si'
import { projects } from '../../data/projects'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <SectionContainer
      id="projects"
      title="Featured Projects"
      subtitle="Some of my notable open source contributions and projects"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project, index) => (
          <AnimatedSection
            key={project.id}
            animation="fade-up"
            delay={index * 0.1}
          >
            <Card hover className="h-full flex flex-col">
              <div className="flex-1 space-y-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-[#0f172a] dark:text-[#f1f5f9]">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="tech">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <Badge variant="default">
                      +{project.technologies.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3 mt-6 pt-4 border-t border-[#e2e8f0] dark:border-[#334155]">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.npmUrl && (
                  <a
                    href={project.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
                  >
                    <SiNpm className="w-4 h-4" />
                    <span>NPM</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      {/* View All Projects Link */}
      <div className="text-center mt-12">
        <a
          href="https://github.com/jintoppy?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#3b82f6] dark:text-[#60a5fa] hover:underline font-medium"
        >
          View all 293 repositories on GitHub
          <FiExternalLink className="w-4 h-4" />
        </a>
      </div>
    </SectionContainer>
  )
}
