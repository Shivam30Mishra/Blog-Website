function BlogHeader({ title, author, date, readTime }) {
  return (
    <header>
      <h1>{title}</h1>
      <div className="blog-meta">
        {author} · {date} · {readTime}
      </div>
    </header>
  );
}
export default BlogHeader;