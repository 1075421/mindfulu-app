import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { publishedPosts, formatPostDate } from "@/data/blogPosts";

interface BlogTeaserSectionProps {
  /** Optional heading override */
  heading?: string;
  subheading?: string;
}

export const BlogTeaserSection = ({
  heading = "From the blog",
  subheading = "Short, practical reads on stress, sleep and getting support.",
}: BlogTeaserSectionProps) => {
  const posts = publishedPosts.slice(0, 3);

  return (
    <section id="blog-teaser" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="section-badge">Blog</span>
          <h2 className="mt-6 text-3xl md:text-4xl font-serif font-semibold">{heading}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">{subheading}</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-elevated p-6 flex flex-col"
            >
              <h3 className="text-lg font-serif font-semibold leading-snug">
                <Link to={`/blog/${post.slug}`} className="hover:text-sage-dark transition-colors">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{formatPostDate(post.date)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {post.readingMinutes} min
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" asChild>
            <Link to="/blog" className="inline-flex items-center gap-1">
              Read all articles <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
