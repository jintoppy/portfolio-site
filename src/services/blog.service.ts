import axios from 'axios'
import type { BlogPost } from '../types/blog.types'

/**
 * Fetch Medium blog posts via RSS-to-JSON service
 * Using rss2json.com (free tier allows up to 10,000 requests/day)
 */
export const fetchMediumPosts = async (): Promise<BlogPost[]> => {
  try {
    const RSS_URL = 'https://medium.com/feed/@jintoppy'
    const response = await axios.get(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(RSS_URL)}`
    )

    if (response.data.status !== 'ok') {
      throw new Error('Failed to fetch Medium posts')
    }

    return response.data.items.slice(0, 6).map((item: any) => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      thumbnail: item.thumbnail,
      description: item.description
        ? item.description.replace(/<[^>]+>/g, '').slice(0, 150) + '...'
        : '',
      tags: item.categories || [],
    }))
  } catch (error) {
    console.error('Error fetching Medium posts:', error)
    return []
  }
}

/**
 * Fetch Dev.to blog posts via official API
 */
export const fetchDevToPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await axios.get(
      'https://dev.to/api/articles?username=jintoppy&per_page=6'
    )

    return response.data.map((post: any) => ({
      title: post.title,
      link: post.url,
      pubDate: post.published_at,
      thumbnail: post.cover_image,
      description: post.description || '',
      tags: post.tag_list || [],
    }))
  } catch (error) {
    console.error('Error fetching Dev.to posts:', error)
    return []
  }
}
