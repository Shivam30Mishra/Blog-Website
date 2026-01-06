export const blogs = [
  {
    slug: "react-rendering",
    title: "Understanding React Rendering",
    author: "Shivam Mishra",
    date: "Jan 6, 2026",
    readTime: "6 min read",
    content: `
React rendering is widely misunderstood.

## Why React Re-renders

React re-renders when state or props change.

## Key Principles

- State placement matters
- Memoization is not magic
- Architecture beats tricks

## Code Example

\`\`\`js
function Counter() {
  const [count, setCount] = React.useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

## Image Example

![React Flow](https://react.dev/images/og-home.png)

## Final Thoughts

React is fast when used correctly.
`
  }
];

export function fetchBlogBySlug(slug) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(blogs.find(b => b.slug === slug));
    }, 300);
  });
}
