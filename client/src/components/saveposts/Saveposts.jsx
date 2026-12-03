import { useState, useMemo } from 'react'
import { Bookmark, Search, X } from 'lucide-react'
import Savepost from '../savepost/Savepost'

const sorters = {
  latest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  oldest: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  popular: (a, b) => (b.likes?.length || 0) - (a.likes?.length || 0),
}

const Saveposts = ({ posts, getsavedata }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const results = posts.filter(post =>
      post.title.toLowerCase().includes(q)
    )
    const sorter = sorters[sortBy] || sorters.latest
    return [...results].sort(sorter)
  }, [searchQuery, sortBy, posts])

  const hasActiveSearch = searchQuery.trim().length > 0
  const countLabel = `${filteredPosts.length} ${filteredPosts.length === 1 ? 'Saved Story' : 'Saved Stories'}`

  const controlBar = (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800 gap-4">
        <div className="flex items-center bg-white/80 dark:bg-stone-900 rounded-xl px-3.5 py-2 border border-stone-300/80 dark:border-stone-800 focus-within:border-emerald-600 dark:focus-within:border-emerald-500 transition-all w-full md:max-w-md shadow-xs">
          <Search className="w-4 h-4 text-stone-600 dark:text-stone-300 mr-2.5 shrink-0" />
          <input
            type="text"
            placeholder="Search saved stories..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs sm:text-sm text-stone-900 dark:text-stone-100 placeholder-stone-500 dark:placeholder-stone-400 focus:outline-none"
          />
          {hasActiveSearch && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 p-0.5 transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span className="hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="latest">Latest First</option>
              <option value="popular">Most Liked</option>
              <option value="oldest">Oldest First</option>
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
            <div className="w-16 h-16 rounded-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-8 h-8 text-stone-400" />
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-800 dark:text-stone-200">
              No saved stories
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto mt-1">
              Browse the journal and bookmark your favorite articles to keep them here for later.
            </p>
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
          {filteredPosts.map((p, index) => (
            <Savepost key={p._id} post={p} getsavedata={getsavedata} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Saveposts
