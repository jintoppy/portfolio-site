import { personalInfo } from '../../data/personal'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { FiAward, FiUsers, FiCode } from 'react-icons/fi'

export function About() {
  return (
    <SectionContainer
      id="about"
      title="About Me"
      subtitle="Get to know more about my journey and expertise"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Bio Text */}
        <AnimatedSection animation="fade-right">
          <div className="space-y-4">
            {personalInfo.bio.full.map((paragraph, index) => (
              <p
                key={index}
                className="text-base text-[#64748b] dark:text-[#94a3b8] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </AnimatedSection>

        {/* Highlights */}
        <AnimatedSection animation="fade-left" delay={0.2}>
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-6">
              Highlights
            </h3>

            <div className="space-y-4">
              {personalInfo.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-[#f8fafc] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155]"
                >
                  <div className="mt-1">
                    {index === 0 && <FiCode className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />}
                    {index === 1 && <FiAward className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />}
                    {index === 2 && <FiUsers className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />}
                    {index > 2 && <FiCode className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />}
                  </div>
                  <p className="text-sm text-[#64748b] dark:text-[#94a3b8]">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-6 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#2563eb] dark:from-[#60a5fa] dark:to-[#3b82f6]">
                <div className="text-3xl font-bold text-white mb-1">
                  {personalInfo.yearsExperience}+
                </div>
                <div className="text-sm text-white/90">Years Experience</div>
              </div>

              <div className="text-center p-6 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#7c3aed] dark:from-[#a78bfa] dark:to-[#8b5cf6]">
                <div className="text-3xl font-bold text-white mb-1">293</div>
                <div className="text-sm text-white/90">GitHub Repos</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionContainer>
  )
}
