import { useState, useEffect, useRef } from "react"
import { deletePost, getPosts } from "../services/postApi"
import CreatePost from "../components/CreatePost"
import CommentSection from "../components/CommentSection"
import { useAuth } from "../contex/AuthContex"
import { ThumbsUp } from "lucide-react"
import axios from "axios"
import ShareButton from "../components/ShareButton"

const API_URL = import.meta.env.VITE_API_URL

const Home = () => {
  const [posts, setPosts] = useState([])
  const [deletingPostId, setDeletingPostId] = useState(null)

  const { user } = useAuth()

  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)

  const observerTarget = useRef(null)
  const loadingRef = useRef(false)
  const skipRef = useRef(0)
  const hasMoreRef = useRef(true)

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const res = await getPosts()
      setPosts(res.data.posts)
    } catch (error) {
      console.log(
        "Error fetching posts:",
        error.response?.data || error.message,
      )
    }
  }

  // Delete your own post
  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return
    }

    setDeletingPostId(postId)

    try {
      await deletePost(postId)

      setPosts((currentPosts) =>
        currentPosts.filter((post) => post._id !== postId),
      )
    } catch (error) {
      console.log("Error deleting post:", error.response?.data || error.message)
      alert(error.response?.data?.message || "Could not delete post")
    } finally {
      setDeletingPostId(null)
    }
  }

  // Like and unlike posts
  const handleLike = async (postId) => {
    try {
      const res = await axios.put(
        `${API_URL}/post/${postId}/like`,
        {},
        { withCredentials: true },
      )

      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === postId ? res.data.post : post,
        ),
      )
    } catch (error) {
      console.log("Error liking post:", error.response?.data || error.message)
    }
  }

  // Fetch posts when component loads
  useEffect(() => {
    fetchPosts()
  }, [])

  return (
    <div className="max-w-2xl mx-auto p-5">
      {/* Create Post Component */}
      <CreatePost onPostCreated={fetchPosts} />

      {/* Display Posts */}
      <div className="mt-5 space-y-5">
        {posts.map((post) => (
          <div key={post._id} className="bg-white p-5 rounded-lg shadow">
            {/* User Name and Delete Button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {post.userId?.image ? (
                  <img
                    src={`${API_URL}/uploads/${post.userId.image}`}
                    alt={`${post.userId.firstName || "User"}'s profile`}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-600"
                  >
                    {post.userId?.firstName?.charAt(0).toUpperCase() || "?"}
                  </div>
                )}
                <h2 className="font-bold">
                  {post.userId?.firstName} {post.userId?.lastName}
                </h2>
              </div>

              {post.canDelete && (
                <button
                  type="button"
                  onClick={() => handleDeletePost(post._id)}
                  disabled={deletingPostId === post._id}
                  className="text-red-600 hover:text-red-800 disabled:opacity-50"
                >
                  {deletingPostId === post._id ? "Deleting..." : "Delete"}
                </button>
              )}
            </div>

            {/* Post Description */}
            <p className="mt-3">{post.description}</p>

            {/* Post Image */}
            {post.image && (
              <img
                src={`${API_URL}/uploads/${post.image}`}
                alt="Post"
                className="w-full mt-3 rounded-lg"
              />
            )}

            {/* Like and Share Section */}
            <div className="flex items-center justify-between mt-4 border-t pt-3">
              {/* Like Button */}
              <button
                type="button"
                onClick={() => handleLike(post._id)}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
              >
                <ThumbsUp
                  size={20}
                  fill={
                    post.likes?.some(
                      (id) => id.toString() === user?._id?.toString(),
                    )
                      ? "#3B82F6"
                      : "none"
                  }
                  color={
                    post.likes?.some(
                      (id) => id.toString() === user?._id?.toString(),
                    )
                      ? "#3B82F6"
                      : "currentColor"
                  }
                />
                Like ({post.likes?.length || 0})
              </button>

              {/* Share Button */}
              <ShareButton post={post} />
            </div>

            {/* Comment Section */}
            <div className="mt-4 border-t pt-4">
              <CommentSection
                postId={post._id}
                initialComments={post.comments || []}
                currentUser={user}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
