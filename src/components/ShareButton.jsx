import { Share2, Copy, Check } from "lucide-react"
import { useState } from "react"

const ShareButton = ({ post }) => {
  const [copied, setCopied] = useState(false)

  const postUrl = `${window.location.origin}/post/${post._id}`

  // Native sharing
  const handleShare = async () => {
    const shareData = {
      title: "Check out this post",
      text: post.description || "Check out this post!",
      url: postUrl,
    }
    // try //
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await handleCopyLink()
      }
    } catch (error) {
      // Ignore when the user closes the native share menu
      if (error.name !== "AbortError") {
        console.error("Sharing failed:", error)
      }
    }
  }

  // Copy post link
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.error("Could not copy link:", error)
      alert("Unable to copy the link.")
    }
  }

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={handleShare}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition"
      >
        <Share2 size={20} />
        <span>Share</span>
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition"
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        <span>{copied ? "Copied!" : "Copy Link"}</span>
      </button>
    </div>
  )
}

export default ShareButton
