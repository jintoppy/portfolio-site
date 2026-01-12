import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiArrowDown } from 'react-icons/fi'
import { personalInfo } from '../../data/personal'
import { Button } from '../ui/Button'
import { staggerContainer, staggerItem } from '../../utils/animations'

export function Hero() {
  const handleScrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleScrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f8fafc] to-white dark:from-[#0f172a] dark:to-[#1e293b] pt-20"
    >
      <motion.div
        className="container-custom px-4 md:px-8 py-16"
        variants={staggerContainer as any}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <motion.div variants={staggerItem as any} className="mb-8">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#3b82f6] dark:border-[#60a5fa] shadow-xl">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#3b82f6] dark:bg-[#60a5fa] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                {personalInfo.yearsExperience}+ years
              </div>
            </div>
          </motion.div>

          {/* Name & Title */}
          <motion.h1
            variants={staggerItem as any}
            className="text-4xl md:text-6xl font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-4"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.h2
            variants={staggerItem as any}
            className="text-xl md:text-2xl font-semibold text-gradient mb-6"
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            variants={staggerItem as any}
            className="text-lg md:text-xl text-[#64748b] dark:text-[#94a3b8] max-w-2xl mb-8"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem as any}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleScrollToProjects}
            >
              View My Work
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleScrollToContact}
            >
              <FiMail className="mr-2" />
              Contact Me
            </Button>

            <a
              href={personalInfo.resumePdf}
              download
              className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 px-8 py-3 text-lg bg-[#8b5cf6] text-white hover:bg-[#7c3aed] dark:bg-[#a78bfa] dark:hover:bg-[#8b5cf6]"
            >
              <FiDownload className="mr-2" />
              Resume
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={staggerItem as any}
            className="flex flex-col items-center gap-2 text-[#64748b] dark:text-[#94a3b8]"
          >
            <span className="text-sm">Scroll to explore</span>
            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <FiArrowDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
