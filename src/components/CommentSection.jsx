import { useState } from "react";
import {
  createComment,
  deleteComment,
  updateComment,
} from "../services/postApi";

const Avatar = ({ person, className = "h-9 w-9" }) => {
  const name = [person?.firstName, person?.lastName].filter(Boolean).join(" ");

  if (person?.image) {
    return (
      <img
        src={`http://localhost:8000/uploads/${person.image}`}
        alt=""
        className={`${className} shrink-0 rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-600`}
    >
      {name.charAt(0).toUpperCase() || "?"}
    </div>
  );
};

const CommentSection = ({ postId, initialComments = [], currentUser }) => {
  const [comments, setComments] = useState(initialComments ?? []);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddComment = async (event) => {
    event.preventDefault();
    const text = draft.trim();

    if (!text || busy) return;

    setBusy(true);
    setErrorMessage("");

    try {
      const { data } = await createComment(postId, text);
      setComments((current) => [
        ...current,
        { ...data.comment, userId: currentUser },
      ]);
      setDraft("");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not add your comment.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateComment = async (commentId) => {
    const text = editText.trim();

    if (!text || busy) return;

    setBusy(true);
    setErrorMessage("");

    try {
      const { data } = await updateComment(commentId, text);
      setComments((current) =>
        current.map((comment) =>
          comment._id === commentId
            ? { ...comment, text: data.comment.text }
            : comment,
        ),
      );
      setEditingId(null);
      setEditText("");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not update your comment.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (busy) return;

    setBusy(true);
    setErrorMessage("");

    try {
      await deleteComment(commentId);
      setComments((current) =>
        current.filter((comment) => comment._id !== commentId),
      );
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not delete your comment.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-label="Comments">
      <h3 className="mb-3 text-sm font-semibold text-gray-600">
        Comments {comments.length > 0 && `(${comments.length})`}
      </h3>

      <div className="space-y-3">
        {comments.map((comment) => {
          const author = comment.userId;
          const authorName =
            [author?.firstName, author?.lastName].filter(Boolean).join(" ") ||
            "User";
          const isOwner =
            String(author?._id ?? author) === String(currentUser?._id);

          return (
            <div key={comment._id} className="flex items-start gap-2">
              <Avatar person={author} />
              <div className="min-w-0 flex-1">
                <div className="inline-block max-w-full rounded-2xl bg-gray-100 px-3 py-2">
                  <p className="text-sm font-semibold text-gray-900">
                    {authorName}
                  </p>
                  {editingId === comment._id ? (
                    <div className="mt-1 flex gap-2">
                      <input
                        aria-label="Edit comment"
                        autoFocus
                        value={editText}
                        onChange={(event) => setEditText(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            handleUpdateComment(comment._id);
                          }
                        }}
                        className="min-w-0 flex-1 rounded-full border border-gray-300 bg-white px-3 py-1 text-sm outline-none focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => handleUpdateComment(comment._id)}
                        disabled={busy || !editText.trim()}
                        className="text-sm font-semibold text-blue-600 disabled:opacity-50"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditText("");
                        }}
                        className="text-sm text-gray-500"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <p className="break-words text-sm text-gray-800">
                      {comment.text}
                    </p>
                  )}
                </div>

                <div className="mt-1 flex items-center gap-3 pl-2 text-xs text-gray-500">
                  {comment.createdAt && (
                    <time dateTime={comment.createdAt}>
                      {new Date(comment.createdAt).toLocaleString()}
                    </time>
                  )}
                  {isOwner && editingId !== comment._id && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(comment._id);
                          setEditText(comment.text);
                        }}
                        className="font-semibold hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(comment._id)}
                        disabled={busy}
                        className="font-semibold hover:underline disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {errorMessage && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {currentUser ? (
        <form onSubmit={handleAddComment} className="mt-4 flex items-center gap-2">
          <Avatar person={currentUser} />
          <input
            aria-label="Write a comment"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Write a comment..."
            className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={busy || !draft.trim()}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 disabled:opacity-50"
          >
            {busy ? "Sending..." : "Comment"}
          </button>
        </form>
      ) : (
        <p className="mt-4 text-sm text-gray-500">Log in to comment.</p>
      )}
    </section>
  );
};

export default CommentSection;
