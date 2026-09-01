export type Project = {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  npmUrl?: string
  stars?: number
  featured: boolean
}
