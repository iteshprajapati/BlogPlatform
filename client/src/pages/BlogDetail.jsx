import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { api } from '../utils/api'
import { toast } from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'
import { Heart, MessageCircle, Eye, Clock, Loader2, Send } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

const BlogDetail = () => {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)
  const [liking, setLiking] = useState(false)

  useEffect(() => {
    fetchBlog()
  }, [id])

  const fetchBlog = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/blogs/${id}`)
      setBlog(response.data.data.blog)
    } catch (error) {
      console.error('Error fetching blog:', error)
      toast.error('Failed to load blog')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like blogs')
      return
    }

    try {
      setLiking(true)
      const response = await api.post(`/blogs/${id}/like`)
      const { liked, likeCount } = response.data.data
      
      setBlog(prev => ({
        ...prev,
        likes: liked ? [...prev.likes, user._id] : prev.likes.filter(id => id !== user._id),
        likeCount
      }))
      
      toast.success(liked ? 'Blog liked!' : 'Blog unliked!')
    } catch (error) {
      toast.error('Failed to like blog')
    } finally {
      setLiking(false)
    }
  }

  const handleComment = async (e) => {
    e.preventDefault()
    
    if (!comment.trim()) {
      toast.error('Please enter a comment')
      return
    }

    try {
      setSubmittingComment(true)
      const response = await api.post(`/blogs/${id}/comment`, { content: comment })
      
      setBlog(prev => ({
        ...prev,
        comments: [...prev.comments, response.data.data.comment]
      }))
      
      setComment('')
      toast.success('Comment added successfully!')
    } catch (error) {
      toast.error('Failed to add comment')
    } finally {
      setSubmittingComment(false)
    }
  }

  const isLiked = blog?.likes?.includes(user?._id)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <Loader2 className="animate-spin h-8 w-8 text-primary-600" />
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h2>
        <p className="text-gray-600">The blog you're looking for doesn't exist.</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Blog Header */}
      <div className="mb-8">
        <div className="aspect-video overflow-hidden rounded-lg mb-6">
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{blog.title}</h1>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-medium text-gray-900">{blog.author.name}</p>
              <p className="text-sm text-gray-500">
                {formatDistanceToNow(new Date(blog.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Eye size={16} />
              <span>{blog.views} views</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{blog.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {blog.tags.map((tag, index) => (
              <span key={index} className="badge badge-primary">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Blog Content */}
      <div className="prose prose-lg max-w-none mb-8">
        <ReactMarkdown>{blog.content}</ReactMarkdown>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between py-6 border-t border-gray-200">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            disabled={liking}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              isLiked 
                ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart size={20} className={isLiked ? 'fill-current' : ''} />
            <span>{blog.likeCount || 0}</span>
          </button>
          
          <div className="flex items-center space-x-2 text-gray-600">
            <MessageCircle size={20} />
            <span>{blog.commentCount || 0} comments</span>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-gray-200 pt-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Comments</h3>
        
        {/* Add Comment */}
        {isAuthenticated ? (
          <form onSubmit={handleComment} className="mb-8">
            <div className="flex space-x-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full flex-shrink-0"
              />
              <div className="flex-1">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="input resize-none"
                  rows={3}
                  maxLength={500}
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-500">
                    {comment.length}/500 characters
                  </span>
                  <button
                    type="submit"
                    disabled={submittingComment || !comment.trim()}
                    className="btn-primary"
                  >
                    {submittingComment ? (
                      <Loader2 className="animate-spin h-4 w-4 mr-2" />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 bg-gray-50 rounded-lg mb-8">
            <p className="text-gray-600">Please login to leave a comment.</p>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-6">
          {blog.comments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No comments yet. Be the first to comment!</p>
          ) : (
            blog.comments.map((comment) => (
              <div key={comment._id} className="flex space-x-3">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">
                        {comment.user.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-gray-700">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default BlogDetail 