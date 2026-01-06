import { useState } from "react";

function CommentInput({ onAdd }) {
  const [text, setText] = useState("");

  function submit() {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  }

  return (
    <div>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write a comment"
      />
      <button onClick={submit}>Post</button>
    </div>
  );
}

export default CommentInput;
