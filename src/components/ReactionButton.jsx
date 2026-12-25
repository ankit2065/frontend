
import { useState } from "react";
import { ThumbsUp } from "lucide-react";

const reactions = [
  { type: "like", emoji: "👍", label: "Like" },
  { type: "love", emoji: "❤️", label: "Love" },
  { type: "haha", emoji: "😂", label: "Haha" },
  { type: "wow", emoji: "😮", label: "Wow" },
  { type: "sad", emoji: "😢", label: "Sad" },
  { type: "angry", emoji: "😡", label: "Angry" },
];

const ReactionButton = ({ postId, onReact }) => {
  const [showReactions, setShowReactions] = useState(false);

  return (
    <div
      className="relative inline-block mt-3"
      onMouseEnter={() => setShowReactions(true)}
      onMouseLeave={() => setShowReactions(false)}
    >

      {/* Reaction picker */}
      {showReactions && (
        <div className="absolute bottom-full left-0 pb-2 z-20">
          <div className="flex gap-3 bg-white shadow-lg rounded-full p-3 border">
            {reactions.map((reaction) => (
              <button
                key={reaction.type}
                type="button"
                title={reaction.label}
                onClick={() => {
                  onReact(postId, reaction.type);
                  setShowReactions(false);
                }}
                className="text-2xl hover:scale-125 transition-transform"
              >
                {reaction.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Normal Like button */}
      <button
        type="button"
        onClick={() => onReact(postId, "like")}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 border"
      >
        <ThumbsUp size={20} />
        <span>Like</span>
      </button>

    </div>
  );
};

export default ReactionButton;
