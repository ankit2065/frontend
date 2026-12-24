
import { useState } from "react";
import { createPost } from "../services/postApi";

const CreatePost = ({ onPostCreated }) => {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description.trim() && !image) {
      alert("Add text or an image before posting.");
      return;
    }

    const formData = new FormData();

    formData.append("description", description);

    if (image) {
      formData.append("image", image);
    }

    try {
      await createPost(formData);

      setDescription("");
      setImage(null);

      onPostCreated();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">

      <h2 className="font-bold text-lg mb-4">
        Create Post
      </h2>

      <form onSubmit={handleSubmit}>

        <textarea  placeholder="What's on your mind?" value={description} onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none"/>

        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}
          className="mt-3" />

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded-lg mt-4 hover:bg-blue-700"  >
          Post</button>

      </form>

    </div>
  );
};

export default CreatePost;