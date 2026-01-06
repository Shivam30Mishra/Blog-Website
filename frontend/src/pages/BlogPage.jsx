import BlogNavbar from "../components/blog/BlogNavbar";
import BlogHeader from "../components/blog/BlogHeader";
import BlogContent from "../components/blog/BlogContent";
import BlogActions from "../components/blog/BlogActions";
import CommentsSection from "../components/blog/CommentsSection";
import { mockBlog } from "../data/mockBlog";

function BlogPage() {
  return (
    <>
      <BlogNavbar />

      <main className="blog-container" role="main">
        <BlogHeader
          title={mockBlog.title}
          author={mockBlog.author}
          date={mockBlog.date}
          readTime={mockBlog.readTime}
        />

        <BlogContent content={mockBlog.content} />

        <BlogActions />

        <CommentsSection />
      </main>
    </>
  );
}

export default BlogPage;
