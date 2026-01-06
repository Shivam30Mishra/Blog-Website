import CommentItem from "./CommentItem";

function CommentList({ comments }) {
  return (
    <div>
      {comments.map(c => (
        <CommentItem key={c.id} text={c.text} />
      ))}
    </div>
  );
}

export default CommentList;
