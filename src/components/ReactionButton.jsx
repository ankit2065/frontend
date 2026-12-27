
import { useState } from "react";
import { ThumbsUp } from "lucide-react";

export const REACTIONS = [
  { type: "like", emoji: "👍", label: "Like", color: "text-blue-600" },
  { type: "love", emoji: "❤️", label: "Love", color: "text-red-500" },
  { type: "haha", emoji: "😂", label: "Haha", color: "text-amber-500" },
  { type: "wow", emoji: "😮", label: "Wow", color: "text-amber-500" },
  { type: "sad", emoji: "😢", label: "Sad", color: "text-amber-500" },
  { type: "angry", emoji: "😡", label: "Angry", color: "text-orange-600" },
];

const ReactionButton = ({ postId, onReact, currentReaction }) => {
  const [showReactions, setShowReactions] = useState(false);

  const activeReaction = REACTIONS.find(
    (reaction) => reaction.type === currentReaction
  );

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
            {REACTIONS.map((reaction) => (
              <button
                key={reaction.type}
                type="button"
                title={reaction.label}
                onClick={() => {
                  onReact(postId, reaction.type);
                  setShowReactions(false);
                }}
                className={`text-2xl hover:scale-125 transition-transform ${
                  currentReaction === reaction.type
                    ? "scale-125 drop-shadow"
                    : ""
                }`}
              >
                {reaction.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main reaction button */}
      <button
        type="button"
        onClick={() => onReact(postId, currentReaction || "like")}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 border font-medium ${
          activeReaction
            ? `${activeReaction.color} border-current/30 bg-gray-50`
            : "text-gray-700"
        }`}
      >
        {activeReaction ? (
          <>
            <span className="text-lg leading-none">{activeReaction.emoji}</span>
            <span>{activeReaction.label}</span>
          </>
        ) : (
          <>
            <ThumbsUp size={20} />
            <span>Like</span>
          </>
        )}
      </button>

    </div>
  );
};

export default ReactionButton;
