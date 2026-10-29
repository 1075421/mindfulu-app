import { ReactNode, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { CrisisBanner } from "@/components/layout/CrisisBanner";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";

interface PageLayoutProps {
  title: string;
  description: string;
  path: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  children: ReactNode;
  /** Set false for pages that render their own full-bleed hero at the top. */
  withSpacer?: boolean;
  /** Extra classes on the page's outer wrapper, e.g. the homepage cream canvas. */
  rootClassName?: string;
}


const SITE = "https://calm-inner-light.lovable.app";

export const PageLayout = ({
  title,
  description,
  path,
  eyebrow,
  heading,
  intro,
  children,
  withSpacer = true,
  rootClassName,
}: PageLayoutProps) => {

  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div className={`min-h-screen bg-background flex flex-col ${rootClassName ?? ""}`}>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE}${path}`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="og:url" content={`${SITE}${path}`} />
      </Helmet>
      <CrisisBanner />
      <Header />
      <main className="flex-1 outline-none" tabIndex={-1}>
        {withSpacer && <div className="page-spacer" />}
        {heading && (
          <header className="container mx-auto px-4 pt-4 pb-2 text-center max-w-3xl">
            {eyebrow && <span className="section-badge">{eyebrow}</span>}
            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-serif font-semibold">{heading}</h1>
            {intro && <p className="mt-4 text-base sm:text-lg text-muted-foreground">{intro}</p>}
          </header>
        )}
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};
