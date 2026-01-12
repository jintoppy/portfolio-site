export type SocialLink = {
  name: string
  url: string
  icon: string // Will use react-icons
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/jintoppy',
    icon: 'FaGithub'
  },
  {
    name: 'LinkedIn',
    url: 'https://in.linkedin.com/in/jintoppy',
    icon: 'FaLinkedin'
  },
  {
    name: 'Medium',
    url: 'https://medium.com/@jintoppy',
    icon: 'FaMedium'
  },
  {
    name: 'Dev.to',
    url: 'https://dev.to/jintoppy',
    icon: 'FaDev'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/jintoppy',
    icon: 'FaTwitter'
  },
  {
    name: 'Email',
    url: 'mailto:jintoppy@gmail.com',
    icon: 'FaEnvelope'
  }
]

export const blogSources = {
  medium: 'https://medium.com/@jintoppy',
  devto: 'https://dev.to/jintoppy',
  oldBlog: 'https://programmerbuddy.blogspot.com'
}
