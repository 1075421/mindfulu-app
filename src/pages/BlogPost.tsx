import { Link, useParams } from "react-router-dom";
import { CalendarDays, Clock, ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { getPost, formatPostDate } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <PageLayout
        title="Article not found | MindfulU"
        description="This article could not be found. Browse all MindfulU mental health articles and tips."
        path="/blog"
        eyebrow="Blog"
        heading="Article not found"
        intro="That article doesn't exist — it may have been renamed."
      >
        <div className="container mx-auto px-4 pb-24 flex justify-center">
          <Button asChild>
            <Link to="/blog">Back to all articles</Link>
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title={`${post.title} | MindfulU Blog`}
      description={post.excerpt}
      path={`/blog/${post.slug}`}
    >
      <article className="container mx-auto px-4 pb-20 max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All articles
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-sage/10 text-sage-dark">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl font-serif font-semibold leading-tight">{post.title}</h1>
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
        </header>

        <div className="mt-8 space-y-5">
          {post.body.map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="text-xl sm:text-2xl font-serif font-semibold pt-3">
                {block.slice(3)}
              </h2>
            ) : (
              <p key={i} className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                {block}
              </p>
            )
          )}
        </div>

        {post.sources && post.sources.length > 0 && (
          <section aria-labelledby="sources-heading" className="mt-10 border-t border-border pt-6">
            <h2 id="sources-heading" className="text-base font-serif font-semibold">
              Sources and further reading
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Written by the MindfulU student team for general education, drawing on information from these organizations. Not reviewed by a clinician and not medical advice.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 p-6 rounded-xl bg-sage/10 border border-sage/20 text-center">
          <p className="text-foreground">
            Need something more than a read? Visit{" "}
            <Link to="/support" className="text-primary font-medium hover:underline">
              Support
            </Link>{" "}
            for crisis lines and campus help, or the{" "}
            <Link to="/resources" className="text-primary font-medium hover:underline">
              resource library
            </Link>{" "}
            for books, podcasts and apps.
          </p>
        </div>
      </article>
    </PageLayout>
  );
};

export default BlogPost;
