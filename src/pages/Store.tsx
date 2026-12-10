import { ArrowRight, BookOpen, FileText, MessageCircle, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const Store = () => {
  const products = [
    {
      icon: BookOpen,
      title: "2 Books + 2 Webinars + 24 Book Summaries",
      description:
        "The complete bundle: Paul's bestselling sales books, exclusive webinar recordings, and 24 of his best business book breakdowns.",
      price: "Bundle Deal",
      link: "https://selar.com/paulfohbookpromo",
      featured: true,
    },
    {
      icon: BookOpen,
      title: "Sales Mastery Books",
      description:
        "Paul's two bestselling guides covering everything from cold outreach to closing deals.",
      price: "Available Now",
      link: "https://selar.com/paulfohbookpromo",
    },
    {
      icon: Video,
      title: "Exclusive Webinar Recordings",
      description:
        "Access recorded masterclasses on sales strategy, consumer psychology, and business growth.",
      price: "Included in Bundle",
      link: "https://selar.com/paulfohbookpromo",
    },
    {
      icon: FileText,
      title: "24 Book Summary Collection",
      description:
        "Condensed insights from 24 of the best business and sales books, summarized by Paul.",
      price: "Included in Bundle",
      link: "https://selar.com/paulfohbookpromo",
    },
  ];

  const communities = [
    {
      icon: MessageCircle,
      title: "Sales Factory Telegram Community",
      description:
        "Join thousands of entrepreneurs and sales professionals. Get daily tips, exclusive content, and direct access to Paul's insights.",
      link: "https://selar.com/salesfactorytelegram",
      cta: "Join Telegram",
      free: true,
    },
    {
      icon: MessageCircle,
      title: "Sales Factory WhatsApp Community",
      description:
        "Premium subscription-based learning channel where Paul educates on sales, marketing, and consumer behavior.",
      link: "https://selar.com/salesfactorytelegram",
      cta: "Learn More",
      free: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-background via-background to-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-secondary/80 rounded-full px-4 py-2 text-sm mb-6">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-muted-foreground">Resources & Products</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gradient-gold">Store</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Access Paul's books, webinars, and exclusive resources to transform your sales game.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Bundle */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 rounded-2xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <div className="flex-grow text-center lg:text-left">
                  <span className="text-primary text-sm uppercase tracking-widest font-medium">
                    Best Value
                  </span>
                  <h2 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mt-2 mb-4">
                    2 Books + 2 Webinars + 24 Book Summaries
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Get everything you need to master sales: Paul's bestselling books, 
                    exclusive webinar recordings, and condensed insights from 24 top business books.
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow"
                  >
                    <a
                      href="https://selar.com/paulfohbookpromo"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get the Bundle
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Products"
            title="Books & Courses"
            description="Resources designed to help you master sales and grow your business."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {products.slice(1).map((product, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <product.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {product.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-medium text-sm">{product.price}</span>
                  <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <a href={product.link} target="_blank" rel="noopener noreferrer">
                      View
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Communities */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Communities"
            title="Join the Sales Factory"
            description="Connect with thousands of entrepreneurs and sales professionals."
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {communities.map((community, index) => (
              <div
                key={index}
                className={`border rounded-xl p-8 ${
                  community.free
                    ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20"
                    : "bg-card border-border"
                }`}
              >
                {community.free && (
                  <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
                    FREE
                  </span>
                )}
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <community.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {community.title}
                </h3>
                <p className="text-muted-foreground mb-6">{community.description}</p>
                <Button
                  asChild
                  className={
                    community.free
                      ? "bg-gradient-gold text-primary-foreground hover:opacity-90"
                      : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }
                  variant={community.free ? "default" : "outline"}
                >
                  <a href={community.link} target="_blank" rel="noopener noreferrer">
                    {community.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selar CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-muted-foreground mb-4">
            Want to sell your own digital products?
          </p>
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <a
              href="https://bit.ly/PFxSelar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Selar
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Store;
