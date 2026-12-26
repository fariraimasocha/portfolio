import { getPosts } from '@/lib/posts'
import PostsWithSearch from '@/components/post-with-search'
import { PageTitle } from '@/components/rows'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Writing',
  description:
    'Build notes from Farirai Masocha on shipping AI products and developer tools: what broke, what worked and why.',
  path: '/posts'
})

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <section className='column pb-24 pt-14'>
      <PageTitle lead='Writing.'>Build notes on what broke, what worked and why.</PageTitle>
      <PostsWithSearch posts={posts} />
    </section>
  )
}
