import { useMemo } from "react";

function TableOfContents({ content }) {
  const headings = useMemo(() => {
    return content
      .split("\n")
      .filter(line => line.startsWith("## "))
      .map(line => line.replace("## ", ""));
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <aside style={{ margin: "2rem 0", fontSize: "0.9rem" }}>
      <strong>On this page</strong>
      <ul>
        {headings.map(h => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </aside>
  );
}

export default TableOfContents;
