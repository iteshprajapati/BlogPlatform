import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import BlogCard from '../components/BlogCard'
import SearchBar from '../components/SearchBar'
import TrendingSection from '../components/TrendingSection'
import { Loader2 } from 'lucide-react'

const Home = () => {
  const [blogs, setBlogs] = useState([])
  const [trendingBlogs, setTrendingBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [trendingLoading, setTrendingLoading] = useState(true)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNext: false,
    hasPrev: false
  })

  useEffect(() => {
    fetchBlogs()
    fetchTrendingBlogs()
  }, [])

  const fetchBlogs = async (page = 1) => {
    try {
      setLoading(true)
      const response = await api.get(`/blogs?page=${page}&limit=9`)
      const { blogs, pagination: paginationData } = response.data.data
      
      if (page === 1) {
        setBlogs(blogs)
      } else {
        setBlogs(prev => [...prev, ...blogs])
      }
      
      setPagination(paginationData)
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTrendingBlogs = async () => {
    try {
      setTrendingLoading(true)
      const response = await api.get('/blogs/trending?limit=5')
      setTrendingBlogs(response.data.data.blogs)
    } catch (error) {
      console.error('Error fetching trending blogs:', error)
    } finally {
      setTrendingLoading(false)
    }
  }

  const loadMore = () => {
    if (pagination.hasNext) {
      fetchBlogs(pagination.currentPage + 1)
    }
  }

  if (loading && blogs.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <Loader2 className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to VibeHack Blog
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover amazing stories, insights, and ideas from our community
        </p>
        <SearchBar />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Blogs</h2>
            
            {blogs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No blogs found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {blogs.map((blog) => (
                  <BlogCard key={blog._id} blog={blog} />
                ))}
              </div>
            )}
            
            {pagination.hasNext && (
              <div className="text-center mt-8">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="btn-primary"
                >
                  {loading ? (
                    <Loader2 className="animate-spin h-4 w-4 mr-2" />
                  ) : null}
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <TrendingSection 
            blogs={trendingBlogs} 
            loading={trendingLoading} 
          />
        </div>
      </div>
    </div>
  )
}

export default Home 