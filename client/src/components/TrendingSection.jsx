import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { TrendingUp, Loader2 } from 'lucide-react'

const TrendingSection = ({ blogs, loading }) => {
  if (loading) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">Trending Now</h3>
        </div>
        <div className="card-body">
          <div className="flex items-center justify-center py-8">
            <Loader2 className="animate-spin h-6 w-6 text-primary-600" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Trending Now</h3>
        </div>
      </div>
      <div className="card-body">
        {blogs.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No trending blogs yet.</p>
        ) : (
          <div className="space-y-4">
            {blogs.map((blog, index) => (
              <div key={blog._id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/blog/${blog._id}`}
                    className="text-sm font-medium text-gray-900 hover:text-primary-600 line-clamp-2"
                  >
                    {blog.title}
                  </Link>
                  <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
                    <span>{blog.author.name}</span>
                    <span>•</span>
                    <span>{formatDistanceToNow(new Date(blog.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TrendingSection 