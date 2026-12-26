'use client'

import { useState } from 'react'

import { PostRows } from '@/components/rows'
import { PostMetadata } from '@/lib/posts'

export default function PostsWithSearch({ posts }: { posts: PostMetadata[] }) {
  const [query, setQuery] = useState('')
  const filtered = posts.filter(post =>
    post.title?.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div>
      <input
        type='search'
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder='Search posts'
        aria-label='Search posts'
        className='mb-4 mt-14 w-full border-b bg-transparent pb-3 outline-none transition-colors placeholder:text-muted-foreground focus:border-[hsl(var(--ink-accent))]'
      />

      {filtered.length > 0 ? (
        <PostRows as='h2' posts={filtered} />
      ) : (
        <p className='text-muted-foreground'>
          No posts match &ldquo;{query}&rdquo;.{' '}
          <button
            type='button'
            onClick={() => setQuery('')}
            className='text-link'
          >
            Clear search
          </button>
        </p>
      )}
    </div>
  )
}
