export type Experience = {
  id: string
  company: string
  role: string
  duration: {
    start: string
    end: string | 'Present'
  }
  location?: string
  description: string[]
  technologies: string[]
  achievements?: string[]
}
