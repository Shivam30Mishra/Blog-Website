import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import BlogNavbar from "../components/blog/BlogNavbar";
import BlogHeader from "../components/blog/BlogHeader";
import BlogContent from "../components/blog/BlogContent";
import BlogActions from "../components/blog/BlogActions";
import CommentsSection from "../components/blog/CommentsSection";
import TableOfContents from "../components/blog/TableOfContents";
import ReadingProgress from "../components/blog/ReadingProgress";

import { fetchBlogBySlug } from "../data/mockBlog";

function BlogPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetchBlogBySlug(slug).then(setBlog);
  }, [slug]);

  if (!blog) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <>
      <BlogNavbar />
      <ReadingProgress />

      <main className="blog-container" role="main">
        <BlogHeader
          title={blog.title}
          author={blog.author}
          date={blog.date}
          readTime={blog.readTime}
        />

        <TableOfContents content={blog.content} />

        <BlogContent content={blog.content} />

        <BlogActions />
        <CommentsSection />
      </main>
    </>
  );
}

export default BlogPage;
