import axios from "axios"

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

// Create Post
export const createPost = (formData) => {
  return API.post("/post", formData)
}

// Get All Posts
export const getPosts = () => {
  return API.get("/post")
}

// Delete Post
export const deletePost = (postId) => {
  return API.delete(`/post/${postId}`)
}

// Create Comment
export const createComment = (postId, text) => {
  return API.post(`/post/${postId}/comments`, { text })
}

// Get Comments
export const getComments = (postId) => {
  return API.get(`/post/${postId}/comments`)
}

// Update Comment
export const updateComment = (commentId, text) => {
  return API.put(`/post/comment/${commentId}`, { text })
}

// Delete Comment
export const deleteComment = (commentId) => {
  return API.delete(`/post/comment/${commentId}`)
}
