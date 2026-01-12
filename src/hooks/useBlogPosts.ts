import { useQuery } from '@tanstack/react-query'
import { fetchMediumPosts, fetchDevToPosts } from '../services/blog.service'

export const useBlogPosts = (source: 'medium' | 'devto' = 'medium') => {
  return useQuery({
    queryKey: ['blog-posts', source],
    queryFn: source === 'medium' ? fetchMediumPosts : fetchDevToPosts,
    staleTime: 1000 * 60 * 30, // 30 minutes
    retry: 2,
  })
}
