import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiUsers, FiAward, FiTrendingUp, FiBookOpen, FiGlobe } from 'react-icons/fi'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'

const keyFacts = [
  {
    icon: FiCode,
    title: '14+ Years',
    subtitle: 'Full Stack Engineering',
    description: 'Building scalable solutions across Financial Services, Ecommerce, HR Tech & Customer Support',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: FiUsers,
    title: '100+ Companies',
    subtitle: 'Corporate Training',
    description: 'Delivered hands-on training on React, Angular, Node.js & more',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: FiAward,
    title: 'Azure Certified',
    subtitle: 'Developer Associate',
    description: 'AZ-204 & AZ-900 certifications - Cloud & Development expertise',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: FiTrendingUp,
    title: 'AI-native Builder',
    subtitle: 'Rank Agent',
    description: 'Building an AI-native SEO platform end-to-end - AI agents, LLM workflows & automation',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: FiBookOpen,
    title: 'Open Source',
    subtitle: 'Contributor',
    description: 'Contributions to React core, Enzyme & popular NPM packages',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: FiGlobe,
    title: 'Conference Speaker',
    subtitle: 'Community Leader',
    description: 'Regular speaker at JSChannel, ThoughtWorks & tech meetups',
    color: 'from-pink-500 to-rose-500'
  }
]

function FlipCard({ fact, index }: { fact: typeof keyFacts[0]; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="relative h-full cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        onHoverStart={() => setIsFlipped(true)}
        onHoverEnd={() => setIsFlipped(false)}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full rounded-xl p-6 shadow-lg"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <div className={`h-full flex flex-col items-center justify-center text-center bg-gradient-to-br ${fact.color} p-6 rounded-xl`}>
            <fact.icon className="w-12 h-12 text-white mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">{fact.title}</h3>
            <p className="text-white/90 font-medium">{fact.subtitle}</p>
            <p className="text-xs text-white/70 mt-4">Hover or tap to learn more</p>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full rounded-xl p-6 shadow-lg bg-white dark:bg-[#1e293b] border-2 border-[#e2e8f0] dark:border-[#334155]"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="h-full flex flex-col justify-center">
            <fact.icon className={`w-10 h-10 mb-4 bg-gradient-to-r ${fact.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
            <h4 className="text-lg font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-2">
              {fact.title}
            </h4>
            <p className="text-sm text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
              {fact.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function About() {
  return (
    <SectionContainer
      id="about"
      title="About Me"
      subtitle="Hover over the cards to discover what drives my passion for building software"
    >
      <div className="space-y-12">
        {/* Interactive 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyFacts.map((fact, index) => (
            <div key={index} className="h-64">
              <FlipCard fact={fact} index={index} />
            </div>
          ))}
        </div>

        {/* Quick Bio */}
        <AnimatedSection animation="fade-up">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
              I'm a <span className="font-semibold text-[#3b82f6] dark:text-[#60a5fa]">full stack engineer</span> from
              India with <span className="font-semibold text-[#3b82f6] dark:text-[#60a5fa]">14+ years of experience</span> designing,
              building and scaling enterprise-grade web applications. These days I build AI-native systems - agent workflows,
              LLM integrations and automation - most of all on Rank Agent, my own SEO platform for agencies. When I'm not
              shipping, you'll find me training development teams or contributing to open source projects.
            </p>
          </div>
        </AnimatedSection>

        {/* Animated Timeline */}
        <AnimatedSection animation="fade-up" delay={0.2}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-[#0f172a] dark:text-[#f1f5f9] mb-8">
              My Journey So Far
            </h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#3b82f6] via-[#8b5cf6] to-[#ec4899]"></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {[
                  { year: '2026', event: 'Building Rank Agent - AI-native SEO Platform' },
                  { year: '2025', event: 'Sr. Engineer at Narvar - n8n & ML Pipelines' },
                  { year: '2024', event: 'UI Architect at Webtiga - AI & Three.js' },
                  { year: '2021', event: 'Senior Engineer at Scalable Capital - FinTech' },
                  { year: '2016', event: 'Manager at Publicis Sapient - Leading Teams' },
                  { year: '2014', event: 'Started Corporate Training Journey' },
                  { year: '2012', event: 'Career Began - Building Web Solutions' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <div className="inline-block bg-white dark:bg-[#1e293b] rounded-lg p-4 shadow-lg border border-[#e2e8f0] dark:border-[#334155]">
                        <span className="text-sm font-bold text-[#3b82f6] dark:text-[#60a5fa]">{item.year}</span>
                        <p className="text-sm text-[#64748b] dark:text-[#94a3b8] mt-1">{item.event}</p>
                      </div>
                    </div>
                    <div className="w-2/12 flex justify-center">
                      <div className="w-4 h-4 rounded-full bg-white dark:bg-[#0f172a] border-4 border-[#3b82f6] dark:border-[#60a5fa] z-10"></div>
                    </div>
                    <div className="w-5/12"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionContainer>
  )
}
