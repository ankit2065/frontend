
import { useState, useEffect, useCallback } from "react";
import { deletePost, getPosts } from "../services/postApi";
import CreatePost from "../components/CreatePost.jsx";
import ReactionButton from "../components/ReactionButton.jsx";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [deletingPostId, setDeletingPostId] = useState(null);

  // Fetch all posts
  const fetchPosts = useCallback(async () => {
    try {
      const res = await getPosts();
      setPosts(res.data.posts);
    } catch (error) {
      console.log(
        "Error fetching posts:",
        error.response?.data || error.message
      );
    }
  }, []);

  // Delete your own post
  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    setDeletingPostId(postId);

    try {
      await deletePost(postId);

      setPosts((currentPosts) =>
        currentPosts.filter((post) => post._id !== postId)
      );
    } catch (error) {
      console.log(
        "Error deleting post:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Could not delete post");
    } finally {
      setDeletingPostId(null);
    }
  };

  // Like, unlike, or change reaction
  const handleReaction = async (postId, type) => {
    try {
      const res = await axios.put(
        `${API_URL}/post/${postId}/react`,
        { type },
        { withCredentials: true }
      );

      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === postId ? res.data.post : post
        )
      );
    } catch (error) {
      console.log(
        "Error updating reaction:",
        error.response?.data || error.message
      );
    }
  };

  // Fetch posts when component loads
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-2xl mx-auto p-5">

      {/* Create Post Component */}
      <CreatePost onPostCreated={fetchPosts} />

      {/* Display Posts */}
      <div className="w-full mt-5 space-y-5">

        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-5 rounded-lg shadow-lg w-full border border-gray-200"
          >

            {/* User Name and Delete Button */}
            <div className="flex justify-between items-center">

              <h2 className="font-bold">
                {post.userId?.firstName} {post.userId?.lastName}
              </h2>

              {post.canDelete && (
                <button
                  type="button"
                  onClick={() => handleDeletePost(post._id)}
                  disabled={deletingPostId === post._id}
                  className="text-red-600 hover:text-red-800 disabled:opacity-50"
                >
                  {deletingPostId === post._id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              )}

            </div>

            {/* Post Description */}
            <p className="mt-3">{post.description}</p>

            {/* Post Image */}
            {post.image && (
              <div className="w-full h-100 mt-3 overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={`${API_URL}/uploads/${post.image}`}
                  alt="Post"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Reaction Button */}
            <ReactionButton
              postId={post._id}
              onReact={handleReaction}
            />

          </div>
        ))}

        {/* No posts message */}
        {posts.length === 0 && (
          <p className="text-center text-gray-500 mt-5">
            No posts available.
          </p>
        )}

      </div>
    </div>
  );
};

export default Home;
