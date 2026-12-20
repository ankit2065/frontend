import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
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
