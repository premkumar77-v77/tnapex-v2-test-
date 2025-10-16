import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

const PageLayout = ({ children, title, description }: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {(title || description) && (
          <section className="bg-government-light py-8">
            <div className="container mx-auto px-4">
              {title && (
                <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                  {title}
                </h1>
              )}
              {description && (
                <p className="text-lg text-muted-foreground max-w-3xl">
                  {description}
                </p>
              )}
            </div>
          </section>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PageLayout;