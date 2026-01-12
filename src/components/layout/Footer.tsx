import { FaGithub, FaLinkedin, FaMedium, FaDev, FaTwitter, FaEnvelope, FaArrowUp } from 'react-icons/fa'
import { socialLinks } from '../../data/social'
import { personalInfo } from '../../data/personal'

const iconMap: Record<string, any> = {
  FaGithub,
  FaLinkedin,
  FaMedium,
  FaDev,
  FaTwitter,
  FaEnvelope,
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#f8fafc] dark:bg-[#1e293b] border-t border-[#e2e8f0] dark:border-[#334155]">
      <div className="container-custom py-12 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-lg font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-3">
              {personalInfo.name}
            </h3>
            <p className="text-sm text-[#64748b] dark:text-[#94a3b8]">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-3">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href="#about"
                className="text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
              >
                Projects
              </a>
              <a
                href="#blog"
                className="text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
              >
                Blog
              </a>
              <a
                href={personalInfo.resumePdf}
                download
                className="text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Social Links Column */}
          <div>
            <h3 className="text-lg font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-3">
              Connect
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon]
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-[#64748b] hover:text-[#3b82f6] hover:bg-white dark:text-[#94a3b8] dark:hover:text-[#60a5fa] dark:hover:bg-[#0f172a] transition-all"
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#e2e8f0] dark:border-[#334155] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#64748b] dark:text-[#94a3b8]">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#3b82f6] dark:text-[#94a3b8] dark:hover:text-[#60a5fa] transition-colors"
          >
            Back to top <FaArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
