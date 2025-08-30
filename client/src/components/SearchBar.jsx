import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search blogs, tags, or authors..."
          className="input pl-10 pr-4 py-3 text-base"
        />
        <button
          type="submit"
          className="absolute inset-y-0 right-0 px-4 bg-primary-600 text-white rounded-r-md hover:bg-primary-700 transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  )
}

export default SearchBar 