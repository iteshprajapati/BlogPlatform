import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import { toast } from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'
import { 
  Loader2, 
  CheckCircle, 
  XCircle, 
  Eye, 
  EyeOff, 
  Trash2,
  Users,
  FileText,
  TrendingUp,
  Clock
} from 'lucide-react'

const AdminDashboard = () => {
  const [pendingBlogs, setPendingBlogs] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [statsLoading, setStatsLoading] = useState(true)

  useEffect(() => {
    fetchPendingBlogs()
    fetchStats()
  }, [])

  const fetchPendingBlogs = async () => {
    try {
      setLoading(true)
      const response = await api.get('/admin/pending-blogs')
      setPendingBlogs(response.data.data.blogs)
    } catch (error) {
      console.error('Error fetching pending blogs:', error)
      toast.error('Failed to load pending blogs')
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      setStatsLoading(true)
      const response = await api.get('/admin/stats')
      setStats(response.data.data.stats)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setStatsLoading(false)
    }
  }

  const handleBlogAction = async (blogId, action) => {
    try {
      let endpoint = ''
      let successMessage = ''
      
      switch (action) {
        case 'approve':
          endpoint = `/admin/blogs/${blogId}/approve`
          successMessage = 'Blog approved successfully!'
          break
        case 'reject':
          endpoint = `/admin/blogs/${blogId}/reject`
          successMessage = 'Blog rejected successfully!'
          break
        case 'hide':
          endpoint = `/admin/blogs/${blogId}/hide`
          successMessage = 'Blog hidden successfully!'
          break
        case 'delete':
          endpoint = `/admin/blogs/${blogId}`
          successMessage = 'Blog deleted successfully!'
          break
        default:
          return
      }

      if (action === 'delete') {
        await api.delete(endpoint)
      } else {
        await api.put(endpoint)
      }

      toast.success(successMessage)
      fetchPendingBlogs()
      fetchStats()
    } catch (error) {
      toast.error('Failed to perform action')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <Loader2 className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage blogs and monitor platform activity</p>
      </div>

      {/* Stats Cards */}
      {statsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card">
              <div className="card-body">
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalUsers || 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Blogs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.totalBlogs || 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Blogs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.pendingBlogs || 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Published</p>
                  <p className="text-2xl font-bold text-gray-900">{stats?.publishedBlogs || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pending Blogs */}
      <div className="card">
        <div className="card-header">
          <h2 className="text-xl font-bold text-gray-900">Pending Blogs</h2>
          <p className="text-sm text-gray-600">Review and approve blog submissions</p>
        </div>
        
        <div className="card-body">
          {pendingBlogs.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pending blogs</h3>
              <p className="text-gray-600">All blogs have been reviewed!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {pendingBlogs.map((blog) => (
                <div key={blog._id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <img
                          src={blog.author.avatar}
                          alt={blog.author.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{blog.author.name}</p>
                          <p className="text-sm text-gray-500">{blog.author.email}</p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {formatDistanceToNow(new Date(blog.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {blog.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {blog.excerpt}
                      </p>
                      
                      {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {blog.tags.map((tag, index) => (
                            <span key={index} className="badge badge-primary text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => handleBlogAction(blog._id, 'approve')}
                        className="p-2 bg-green-100 text-green-600 rounded-md hover:bg-green-200 transition-colors"
                        title="Approve"
                      >
                        <CheckCircle size={20} />
                      </button>
                      
                      <button
                        onClick={() => handleBlogAction(blog._id, 'reject')}
                        className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition-colors"
                        title="Reject"
                      >
                        <XCircle size={20} />
                      </button>
                      
                      <button
                        onClick={() => handleBlogAction(blog._id, 'delete')}
                        className="p-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard 