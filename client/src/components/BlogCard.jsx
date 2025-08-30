import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { Heart, MessageCircle, Eye, Clock } from 'lucide-react'

const BlogCard = ({ blog }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { class: 'badge-warning', text: 'Pending' },
      published: { class: 'badge-success', text: 'Published' },
      rejected: { class: 'badge-danger', text: 'Rejected' },
      hidden: { class: 'badge-secondary', text: 'Hidden' }
    }
    
    const config = statusConfig[status] || statusConfig.pending
    return <span className={`badge ${config.class}`}>{config.text}</span>
  }

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="aspect-video overflow-hidden">
        <img
          src={blog.featuredImage}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="card-body">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm text-gray-600">{blog.author.name}</span>
          </div>
          {blog.status && getStatusBadge(blog.status)}
        </div>
        
        <Link to={`/blog/${blog._id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
            {blog.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {blog.excerpt}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Heart size={16} />
              <span>{blog.likeCount || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle size={16} />
              <span>{blog.commentCount || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Eye size={16} />
              <span>{blog.views || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{blog.readTime} min read</span>
            </div>
          </div>
          
          <span className="text-xs">
            {formatDistanceToNow(new Date(blog.createdAt), { addSuffix: true })}
          </span>
        </div>
        
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {blog.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="badge badge-primary text-xs"
              >
                {tag}
              </span>
            ))}
            {blog.tags.length > 3 && (
              <span className="text-xs text-gray-500">
                +{blog.tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogCard 