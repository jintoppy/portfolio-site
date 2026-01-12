export type BlogPost = {
  title: string
  link: string
  pubDate: string
  thumbnail?: string
  description: string
  tags?: string[]
}

export type DevToPost = {
  id: number
  title: string
  description: string
  url: string
  published_at: string
  cover_image: string | null
  tag_list: string[]
  reading_time_minutes: number
}
