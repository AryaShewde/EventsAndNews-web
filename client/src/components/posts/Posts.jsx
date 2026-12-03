import { useState, useRef, useLayoutEffect } from 'react'
import { Search, X } from 'lucide-react'
import Post from '../post/Post'

const Posts = ({ posts, getsavedata, totalArticles = 0, sortBy, setSortBy }) => {
  const [searchQuery, setSearchQuery] = useState('')

  // `posts` arrives already sorted + sliced from Home. We only filter by the
  // active search. (No re-sorting here — re-sorting a growing list is what
  // used to shuffle new posts into the middle and make old posts jump.)
  const q = searchQuery.trim().toLowerCase()
  const filteredPosts = q
    ? posts.filter(p => p.title.toLowerCase().includes(q))
    : posts

  // ---- Entrance-animation bookkeeping -----------------------------------
  // A post animates (bottom -> top, staggered in load order) the FIRST time
  // it is shown, and never again. This set only ever grows, so:
  //   - first load: posts 1,2,3 are new -> they animate in order
  //   - load-more: posts 4,5,6 are new -> they animate; 1-3 stay still
  //   - search / sort: nothing new -> no animation
  // We record ids after commit (layout effect) so the first batch still
  // animates even under StrictMode's double-mount.
  const everShownRef = useRef(new Set())

  const newIds = filteredPosts.filter(p => !everShownRef.current.has(p._id)).map(p => p._id)
  const newSet = new Set(newIds)

  useLayoutEffect(() => {
    filteredPosts.forEach(p => everShownRef.current.add(p._id))
  })

  const hasActiveSearch = q.length > 0
  const countLabel = hasActiveSearch
    ? `${filteredPosts.length} ${filteredPosts.length === 1 ? 'Result' : 'Results'}`
    : `${totalArticles} ${totalArticles === 1 ? 'Article' : 'Articles'}`

  const controlBar = (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800 gap-4">
        {/* Search */}
        <div className="flex items-center bg-white/80 dark:bg-stone-900 rounded-xl px-3.5 py-2 border border-stone-300/80 dark:border-stone-800 focus-within:border-emerald-600 dark:focus-within:border-emerald-500 transition-all w-full md:max-w-md shadow-xs">
          <Search className="w-4 h-4 text-stone-600 dark:text-stone-300 mr-2.5 shrink-0" />
          <input
            type="text"
            placeholder="Search posts by title..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder-stone-500 dark:placeholder-stone-400 focus:outline-none"
          />
          {hasActiveSearch && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 p-0.5 transition-colors"
              title="Clear search"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort + count */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span className="hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="oldest">Oldest First</option>
              <option value="latest">Latest First</option>
              <option value="popular">Most Liked</option>
            </select>
          </div>
          <span className="text-xs font-mono text-stone-400 dark:text-stone-500 tabular-nums">
            {countLabel}
          </span>
        </div>
      </div>
    </div>
  )

  if (filteredPosts.length < 1) {
    return (
      <div>
        {controlBar}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center py-20 px-4 rounded-3xl border border-dashed border-stone-300 dark:border-stone-800 bg-stone-100/50 dark:bg-stone-900/50">
            <Search className="w-8 h-8 text-stone-400 mx-auto mb-3" />
            <h3 className="text-lg font-serif font-bold text-stone-800 dark:text-stone-200">
              No articles found
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto mt-1">
              We couldn&apos;t find any posts matching your active search. Try
              adjusting your query.
            </p>
            {hasActiveSearch && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-medium rounded-xl hover:bg-emerald-500 transition-colors"
              >
                Reset Search
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {controlBar}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPosts.map((p) => {
            // New posts (first batch or a fresh load-more batch) rise in from
            // bottom to top, staggered in load order (1st, 2nd, 3rd).
            // Already-shown posts have isNew=false and stay perfectly still.
            const isNew = newSet.has(p._id)
            const staggerIndex = isNew ? newIds.indexOf(p._id) : 0
            return (
              <Post
                key={p._id}
                post={p}
                getsavedata={getsavedata}
                isNew={isNew}
                staggerIndex={staggerIndex}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Posts
