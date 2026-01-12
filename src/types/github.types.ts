export type GitHubUser = {
  login: string
  name: string
  bio: string
  avatar_url: string
  followers: number
  following: number
  public_repos: number
  html_url: string
}

export type GitHubRepo = {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string | null
  updated_at: string
  topics: string[]
}
