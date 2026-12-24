
import { useState, useEffect, useRef, useCallback } from "react";
import { deletePost, getPosts } from "../services/postApi";
import CreatePost from "../components/CreatePost";
import CommentSection from "../components/CommentSection";
import { useAuth } from "../contex/Authcontex";
import { ThumbsUp } from 'lucide-react';
import axios from "axios";

const API_URL=import.meta.env.VITE_API_URL
const LIMIT=5;

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [deletingPostId, setDeletingPostId] = useState(null);
  const { user } = useAuth();
const[hasMore,setHasMore]=useState(true)
const[loading,setLoading]=useState(false)
const observerTarget=useRef(null)
const loadingRef=useRef(false)
const skipRef=useRef(0)
const hasMoreRef=useRef(true)

//fetch posts from server
  const fetchPosts = useCallback(
async () => {
if(loadingRef.current||!hasMoreRef.current)return;
loadingRef.current=true
setLoading(true)
    try {
      const res = await axios.get(`${API_URL}/post`,{
params:{
limit:LIMIT,
skip:skipRef.current
}
})
      console.log("Posts:", res.data);
const newPosts=res.data.posts 
      setPosts((prev)=>[...prev,...newPosts]);
skipRef.current+=newPosts.length;
const morePosts=skipRef.current<res.data.total;
hasMoreRef.current=morePosts
setHasMore(morePosts)
    } catch (error) {
      console.log("Error fetching posts:", error.response?.data || error.message);
    }finally{
loadingRef.current=false
setLoading(false)
}
  },[])
//handles likes
const handleLike=async(postId)=>{
try {
  const res=await axios.put(
  `${API_URL}/post/${postId}/like`,
  {}, // Request body (no data to send)
  { withCredentials: true } // Axios configuration
);
console.log(res.data.message)
setPosts((currentPosts)=>currentPosts.map((post)=>post._id===postId?res.data.post:post))
} catch (error) {
console.log(error||"couldnot fetch likes")
}
}

  useEffect(() => {
    fetchPosts();
  }, []);
useEffect(()=>{
const target=observerTarget.current
if(!target || !hasMore || loading)return;
const observer=new IntersectionObserver((entries)=>{
if(entries[0].isIntersecting){
fetchPosts();
}
},
{
root:null,
rootMargin:"200px",
threshold:0,
}
)
observer.observe(target);
return ()=>observer.disconnect();
},[fetchPosts,hasMore,loading])

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    setDeletingPostId(postId);
    try {
      await deletePost(postId);
      setPosts((currentPosts) =>
        currentPosts.filter((post) => post._id !== postId),
      );
    } catch (error) {
      window.alert(
        error.response?.data?.message || "Could not delete the post.",
      );
    } finally {
      setDeletingPostId(null);
    }
  };

  return (
  
  <div className="max-w-2xl mx-auto p-5">

    {/* Component used to create a new post.
        After creating a post, fetchPosts runs to refresh the posts. */}
    <CreatePost onPostCreated={fetchPosts} />

    <div className="mt-5 space-y-5">
      {posts.map((post) => (

      
        <div key={post._id} className="bg-white p-5 rounded-lg shadow">

         
          <h2 className="font-bold">
            {post.userId?.firstName} {post.userId?.lastName}
          </h2>

          {String(post.userId?._id) === String(user?._id) && (
            <button
              type="button"
              onClick={() => handleDeletePost(post._id)}
              disabled={deletingPostId === post._id}
              className="mt-2 text-red-600 hover:text-red-800 disabled:opacity-50"
            >
              {deletingPostId === post._id ? "Deleting..." : "Delete post"}
            </button>
          )}
          <p className="mt-3">{post.description}</p>

          {post.image && (
            <img src={`http://localhost:8000/uploads/${post.image}`} alt="Post"
              className="w-full mt-3 rounded-lg"  // Displays the image from the backend uploads folder
            />
          )}

          {/* Displays the total number of likes.
              If likes is empty or undefined, displays 0. */}
<button
  onClick={() => handleLike(post._id)}
  className=" cursor-pointer flex gap-2 px-3 py-2"
>
  <ThumbsUp
    fill={
      post.likes?.some(
        (id) => id.toString() === user?._id?.toString()
      )
        ? "#3B82F6"
        : "none"
    }
  />

  <p>{post.likes?.length || 0} Likes</p>
</button>

          <div className="mt-4 border-t pt-4">
            <CommentSection
              postId={post._id}
              initialComments={post.comments}
              currentUser={user}
            />
          </div>

        </div>
      ))}
    </div>
 {/* End of products */}
      {!hasMore && posts.length > 0 && (
        <p className="mt-8 text-center text-gray-500">
          You have reached the end!
        </p>
      )}
{/* Observer target */}
      <div ref={observerTarget} className="h-10" />
  </div>
);
};


export default Home;