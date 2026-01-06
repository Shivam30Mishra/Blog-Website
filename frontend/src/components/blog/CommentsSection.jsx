import { useState } from "react";
import CommentInput from "./CommentInput";
import CommentList from "./CommentList";

function CommentsSection() {
  const [comments, setComments] = useState([]);

  function addComment(text) {
    setComments(prev => [
      ...prev,
      { id: Date.now(), text }
    ]);
  }

  return (
    <section className="comments">
      <h3>Comments</h3>
      <CommentInput onAdd={addComment} />
      <CommentList comments={comments} />
    </section>
  );
}

export default CommentsSection;
