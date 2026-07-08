import Container from "../../components/shared/Container/Container";

import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";

import { blogs } from "../../data/blogs";

import FeaturedArticle from "./FeaturedArticle";
import BlogCard from "./BlogCard";


const Blog = () => {
  const featured =
    blogs.find(
      (blog) =>
        blog.featured
    );

  const regularBlogs =
    blogs.filter(
      (blog) =>
        !blog.featured
    );

  return (
    <section
      id="blog"
      className="
      section
      bg-radial
      "
    >
      <Container>
        <SectionTitle
          subtitle="Insights"
          title="Latest Articles & Thoughts"
        />

        <FeaturedArticle
          article={featured}
        />

        <div
          className="
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-3
          "
        >
          {regularBlogs.map(
            (blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
              />
            )
          )}
        </div>
      </Container>
    </section>
  );
};

export default Blog;