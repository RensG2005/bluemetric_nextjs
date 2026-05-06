import { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import BlogClient from './BlogClient'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Independent market intelligence and insights from the Bluemetric investment committee.',
}

export default function BlogPage() {
  const posts = getAllPosts()
  return <BlogClient posts={posts} />
}
