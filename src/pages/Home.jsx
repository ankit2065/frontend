
import { useState, useEffect, useCallback } from "react";
import { deletePost, getPosts } from "../services/postApi.js";
import CreatePost from "../components/CreatePost.jsx";
import ReactionButton, { REACTIONS } from "../components/ReactionButton.jsx";
import CommentSection from "../components/CommentSection.jsx";
import { useAuth } from "../contex/AuthContext.jsx";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [deletingPostId, setDeletingPostId] = useState(null);

  const { user } = useAuth();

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

  // Handle reactions
  const handleReaction = async (postId, type) => {
    try {
      const res = await axios.put(
        `${API_URL}/post/${postId}/react`,
        { type },
        { withCredentials: true }
      );

      setPosts((currentPosts) =>
        currentPosts.map((post) =>
          post._id === postId
            ? { ...post, reactions: res.data.post.reactions }
            : post
        )
      );
    } catch (error) {
      console.log(
        "Error updating reaction:",
        error.response?.data || error.message
      );
    }
  };

  // Get current user's reaction
  const getCurrentUserReaction = (post) => {
    if (!user?._id) return null;

    const myReaction = post.reactions?.find((reaction) => {
      const reactionUserId =
        reaction.user?._id || reaction.user;

      return reactionUserId?.toString() === user._id.toString();
    });

    return myReaction?.type || null;
  };

  // Fetch posts when component loads
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-2xl mx-auto p-5">

      {/* Create Post */}
      <CreatePost onPostCreated={fetchPosts} />

      {/* Display Posts */}
      <div className="w-full mt-5 space-y-5">

        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-5 rounded-lg shadow-lg w-full border border-gray-200"
          >

            {/* User Name and Delete Button */}
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">

                {post.userId?.image ? (
                  <img
                    src={`${API_URL}/uploads/${post.userId.image}`}
                    alt="User profile"
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-600">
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
              <div className="w-full h-[400px] mt-3 overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={`${API_URL}/uploads/${post.image}`}
                  alt="Post"
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            {/* Reaction Summary */}
            {post.reactions?.length > 0 && (
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  {REACTIONS.filter((r) =>
                    post.reactions.some((pr) => pr.type === r.type)
                  ).map((r) => {
                    const count = post.reactions.filter(
                      (pr) => pr.type === r.type
                    ).length;
                    return (
                      <span
                        key={r.type}
                        title={`${r.label}: ${count}`}
                        className="inline-flex items-center gap-0.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs"
                      >
                        <span>{r.emoji}</span>
                        <span>{count}</span>
                      </span>
                    );
                  })}
                </div>
                <span className="text-xs text-gray-500">
                  {post.reactions.length}{" "}
                  {post.reactions.length === 1 ? "reaction" : "reactions"}
                </span>
              </div>
            )}

            {/* Reaction Button */}
            <ReactionButton
              postId={post._id}
              onReact={handleReaction}
              currentReaction={getCurrentUserReaction(post)}
            />

            {/* Comment Section */}
            <div className="mt-4 border-t border-gray-200 pt-4">
              <CommentSection
                postId={post._id}
                initialComments={post.comments}
                currentUser={user}
              />
            </div>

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
