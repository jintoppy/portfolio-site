import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FiMail, FiUser, FiSend } from 'react-icons/fi'
import { personalInfo } from '../../data/personal'
import { socialLinks } from '../../data/social'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Button } from '../ui/Button'
import { FaGithub, FaLinkedin, FaMedium, FaDev } from 'react-icons/fa'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactForm = z.infer<typeof contactSchema>

const iconMap: Record<string, any> = {
  FaGithub,
  FaLinkedin,
  FaMedium,
  FaDev,
}

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Using Formspree to send emails
      // Replace 'YOUR_FORM_ID' below with your actual Formspree form ID
      const response = await fetch('https://formspree.io/f/mbddjgyv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _replyto: data.email,
          _subject: `Portfolio Contact from ${data.name}`,
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()

        setTimeout(() => {
          setSubmitStatus('idle')
        }, 5000)
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setSubmitStatus('error')
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionContainer
      id="contact"
      title="Get In Touch"
      subtitle="Have a project in mind? Let's work together!"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <AnimatedSection animation="fade-right">
          <div className="space-y-6">
            <p className="text-lg text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            {/* Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-[#3b82f6]/10 dark:bg-[#60a5fa]/10">
                  <FiMail className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />
                </div>
                <div>
                  <div className="text-sm text-[#64748b] dark:text-[#94a3b8]">Email</div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-base font-medium text-[#0f172a] dark:text-[#f1f5f9] hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-[#3b82f6]/10 dark:bg-[#60a5fa]/10">
                  <FiUser className="w-5 h-5 text-[#3b82f6] dark:text-[#60a5fa]" />
                </div>
                <div>
                  <div className="text-sm text-[#64748b] dark:text-[#94a3b8]">Location</div>
                  <div className="text-base font-medium text-[#0f172a] dark:text-[#f1f5f9]">
                    {personalInfo.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <h4 className="text-lg font-semibold text-[#0f172a] dark:text-[#f1f5f9] mb-4">
                Connect with me
              </h4>
              <div className="flex gap-3">
                {socialLinks.slice(0, 4).map((link) => {
                  const Icon = iconMap[link.icon]
                  if (!Icon) return null

                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-[#f8fafc] hover:bg-[#3b82f6] text-[#64748b] hover:text-white dark:bg-[#1e293b] dark:hover:bg-[#60a5fa] transition-all"
                      aria-label={link.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Contact Form */}
        <AnimatedSection animation="fade-left" delay={0.2}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#0f172a] dark:text-[#f1f5f9] mb-2"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                {...register('name')}
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] dark:focus:ring-[#60a5fa] transition-all"
                placeholder="Your name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#0f172a] dark:text-[#f1f5f9] mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] dark:focus:ring-[#60a5fa] transition-all"
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[#0f172a] dark:text-[#f1f5f9] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                {...register('message')}
                className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] dark:focus:ring-[#60a5fa] transition-all resize-none"
                placeholder="Your message here..."
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
              className="w-full"
            >
              {isSubmitting ? (
                'Sending...'
              ) : (
                <>
                  <FiSend className="mr-2" />
                  Send Message
                </>
              )}
            </Button>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm">
                Thank you for your message! I'll get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm">
                Oops! Something went wrong. Please try again or email me directly.
              </div>
            )}
          </form>
        </AnimatedSection>
      </div>
    </SectionContainer>
  )
}
