import React from "react";

function CommentItem({ text }) {
  return <p>{text}</p>;
}

export default React.memo(CommentItem);
