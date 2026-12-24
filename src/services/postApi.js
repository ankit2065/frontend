import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

export const createPost = (formData) => {
  return API.post("/post", formData);
};

export const getPosts = () => {
  return API.get("/post");
};

export const deletePost = (postId) => {
  return API.delete(`/post/${postId}`);
};

export const createComment = (postId, text) => {
  return API.post(`/post/${postId}/comments`, { text });
};

export const updateComment = (commentId, text) => {
  return API.put(`/comment/${commentId}`, { text });
};

export const deleteComment = (commentId) => {
  return API.delete(`/comment/${commentId}`);
};
