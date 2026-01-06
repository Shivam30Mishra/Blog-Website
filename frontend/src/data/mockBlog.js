export const mockBlog = {
  id: "react-rendering",
  title: "Understanding React Rendering",
  author: "Shivam Mishra",
  date: "Jan 6, 2026",
  readTime: "6 min read",
  content: `
React rendering is widely misunderstood.  
Many developers blame React for performance issues when the real problem is **component architecture** and **state placement**.

In this article, we will break down how rendering actually works and how to design React apps that scale without unnecessary re-renders.

---

## Why React Re-renders Components

React re-renders a component when:
- Its **state changes**
- Its **props change**
- Its **parent re-renders**

This is not a bug. This is how React stays predictable.

---

## Key Principles You Must Understand

- **State placement matters**  
  Keep state as close as possible to where it’s used.

- **Memoization is not magic**  
  \`React.memo\`, \`useMemo\`, and \`useCallback\` help, but they cannot fix bad architecture.

- **Architecture beats tricks**  
  A well-designed component tree outperforms any micro-optimization.

---

## A Simple Example

Here’s a basic React component:

\`\`\`js
function Counter() {
  const [count, setCount] = React.useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
\`\`\`

Every time \`count\` changes, the component re-renders.  
That’s expected and correct.

---

## Common Performance Mistakes

1. Storing too much state at the top level
2. Using Context for frequently changing values
3. Creating inline functions unnecessarily
4. Rendering large components repeatedly

Avoid these, and most performance issues disappear.

---

## Final Thoughts

React is fast.  
What slows apps down is **poor component structure**, not the library itself.

If you understand rendering, React becomes simple and predictable.
`
};
