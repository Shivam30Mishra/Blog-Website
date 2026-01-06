import { useState } from "react";

function BlogActions() {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <div className="blog-actions">
      <button
        onClick={() => setLiked(l => !l)}
        aria-pressed={liked}
      >
        {liked ? "Liked ✓" : "Like"}
      </button>

      <button
        onClick={() => setBookmarked(b => !b)}
        aria-pressed={bookmarked}
      >
        {bookmarked ? "Bookmarked ✓" : "Bookmark"}
      </button>

      <button
        onClick={() => {
          navigator.clipboard.writeText(window.location.href);
          alert("Link copied!");
        }}
      >
        Share
      </button>
    </div>
  );
}

export default BlogActions;
