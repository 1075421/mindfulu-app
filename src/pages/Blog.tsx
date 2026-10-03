import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { publishedPosts, scheduledTopics, publishingCadence, formatPostDate } from "@/data/blogPosts";

const Blog = () => {
  return (
    <PageLayout
      title="Blog — Mental Health Articles & Tips | MindfulU"
      description="Short, practical articles on student mental health: stress resets, sleep, asking for help on campus, and everyday wellbeing habits."
      path="/blog"
      eyebrow="Blog"
      heading="Articles & tips"
      intro="Short, practical reads on stress, sleep, focus and getting support — written for students."
    >
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedPosts.map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-elevated p-6 flex flex-col"
              >
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-sage/10 text-sage-dark">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 text-xl font-serif font-semibold leading-snug">
                  <Link to={`/blog/${post.slug}`} className="hover:text-sage-dark transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatPostDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.readingMinutes} min read
                  </span>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Read article <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 max-w-2xl mx-auto card-elevated p-6 sm:p-8"
            aria-labelledby="publishing-schedule"
          >
            <div className="text-center">
              <span className="section-badge">Schedule</span>
              <h2 id="publishing-schedule" className="mt-4 text-2xl font-serif font-semibold">
                Publishing schedule
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{publishingCadence}. Here's what's coming up:</p>
            </div>
            <ul className="mt-6 space-y-3">
              {scheduledTopics.map((topic) => (
                <li
                  key={topic.title}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-lg border border-border/60 p-4"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
                    <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatPostDate(topic.date)}
                  </span>
                  <span className="flex-1 text-sm font-medium">{topic.title}</span>
                  <span className="flex flex-wrap gap-1.5">
                    {topic.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-sage/10 text-sage-dark">
                        {tag}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </motion.section>

          <p className="mt-12 text-center text-sm text-muted-foreground">
            Looking for tools instead of reading?{" "}
            <Link to="/resources" className="text-primary hover:underline">
              Browse the resource library
            </Link>{" "}
            or{" "}
            <Link to="/support" className="text-primary hover:underline">
              find support now
            </Link>
            .
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
