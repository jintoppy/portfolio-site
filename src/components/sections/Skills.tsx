import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills, skillCategories } from '../../data/skills'
import { SectionContainer } from '../ui/SectionContainer'
import { Badge } from '../ui/Badge'
import { staggerContainer, staggerItem } from '../../utils/animations'

export function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof skills>)

  return (
    <SectionContainer
      id="skills"
      title="Skills & Technologies"
      subtitle="Technologies I work with to build amazing products"
    >
      <motion.div
        ref={ref}
        variants={staggerContainer as any}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="space-y-10"
      >
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <motion.div key={category} variants={staggerItem as any}>
            <h3 className="text-xl font-semibold text-[#0f172a] dark:text-[#f1f5f9] mb-4">
              {skillCategories[category as keyof typeof skillCategories]}
            </h3>

            <div className="flex flex-wrap gap-3">
              {categorySkills.map((skill) => (
                <Badge
                  key={skill.name}
                  variant={
                    category === 'frontend'
                      ? 'skill'
                      : category === 'backend'
                      ? 'tech'
                      : 'default'
                  }
                >
                  {skill.name}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionContainer>
  )
}
