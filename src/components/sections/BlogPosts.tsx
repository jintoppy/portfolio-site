import { FiExternalLink, FiCalendar } from 'react-icons/fi'
import { useBlogPosts } from '../../hooks/useBlogPosts'
import { SectionContainer } from '../ui/SectionContainer'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Loader } from '../ui/Loader'

export function BlogPosts() {
  const { data: posts, isLoading, error } = useBlogPosts('medium')

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <SectionContainer
      id="blog"
      title="Latest Blog Posts"
      subtitle="Thoughts, tutorials, and insights on web development"
    >
      {isLoading && (
        <div className="flex justify-center py-12">
          <Loader size="lg" />
        </div>
      )}

      {error && (
        <div className="text-center py-12">
          <p className="text-[#64748b] dark:text-[#94a3b8]">
            Unable to load blog posts. Please visit my{' '}
            <a
              href="https://medium.com/@jintoppy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3b82f6] dark:text-[#60a5fa] hover:underline"
            >
              Medium profile
            </a>{' '}
            directly.
          </p>
        </div>
      )}

      {posts && posts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <AnimatedSection
              key={post.link}
              animation="fade-up"
              delay={index * 0.1}
            >
              <Card hover className="h-full flex flex-col">
                {/* Thumbnail */}
                {post.thumbnail && (
                  <div className="w-full h-48 overflow-hidden rounded-t-lg -mx-6 -mt-6 mb-4">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-sm text-[#64748b] dark:text-[#94a3b8] mb-3">
                    <FiCalendar className="w-4 h-4" />
                    <span>{formatDate(post.pubDate)}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0f172a] dark:text-[#f1f5f9] mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#64748b] dark:text-[#94a3b8] mb-4 line-clamp-3 flex-1">
                    {post.description}
                  </p>

                  {/* Tags */}
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="default">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Read More Link */}
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#3b82f6] dark:text-[#60a5fa] hover:underline font-medium text-sm mt-auto"
                  >
                    Read More
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      )}

      {/* View All Link */}
      <div className="text-center mt-12">
        <a
          href="https://medium.com/@jintoppy"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#3b82f6] dark:text-[#60a5fa] hover:underline font-medium"
        >
          View all posts on Medium
          <FiExternalLink className="w-4 h-4" />
        </a>
      </div>
    </SectionContainer>
  )
}
