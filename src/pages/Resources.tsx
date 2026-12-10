import { Download, FileText, CheckSquare, Mail, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const resources = [
  {
    icon: BookOpen,
    title: "Free Book Chapters",
    description: "Get exclusive chapters from Paul's bestselling sales books. Learn the fundamentals of persuasion and closing.",
    link: "https://selar.com/paulfohbookpromo",
    buttonText: "Get Free Chapters",
    featured: true,
  },
  {
    icon: CheckSquare,
    title: "Sales Checklist PDF",
    description: "A comprehensive 10-point checklist to audit and improve your sales process immediately.",
    link: "https://paulfoh.substack.com/",
    buttonText: "Download Checklist",
  },
  {
    icon: Mail,
    title: "Cold Email Templates",
    description: "5 proven cold email templates that have generated over $500K in sales for clients.",
    link: "https://paulfoh.substack.com/",
    buttonText: "Get Templates",
  },
  {
    icon: FileText,
    title: "Top 10 Sales Mistakes",
    description: "Avoid the costly mistakes that 90% of salespeople make. Learn what to do instead.",
    link: "https://paulfoh.substack.com/",
    buttonText: "Read the Guide",
  },
];

const Resources = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary/10 via-background to-secondary/30">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 text-sm mb-6">
              <Download className="w-4 h-4 text-primary" />
              <span className="text-primary font-medium">Free Resources</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Free Resources to{" "}
              <span className="text-gradient-gold">Boost Your Sales</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl">
              Download free guides, templates, and checklists to improve your sales 
              skills and grow your business.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {resources.map((resource, index) => (
              <div
                key={index}
                className={`group relative bg-card border border-border rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 ${
                  resource.featured ? "md:col-span-2 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20" : ""
                }`}
              >
                {resource.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-gold text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors ${
                  resource.featured ? "w-16 h-16" : ""
                }`}>
                  <resource.icon className={`text-primary ${resource.featured ? "h-8 w-8" : "h-7 w-7"}`} />
                </div>
                
                <h3 className={`font-serif font-bold text-foreground mb-3 ${
                  resource.featured ? "text-2xl" : "text-xl"
                }`}>
                  {resource.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {resource.description}
                </p>
                
                <Button
                  asChild
                  className={`bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow transition-all ${
                    resource.featured ? "w-full md:w-auto" : ""
                  }`}
                >
                  <a href={resource.link} target="_blank" rel="noopener noreferrer">
                    {resource.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-secondary/50 to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              eyebrow="The FOH Letters"
              title="Get Weekly Sales Insights"
              description="Join 12,000+ subscribers for weekly strategies on sales, persuasion, and personal development."
            />
            <Button
              asChild
              size="lg"
              className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow mt-4"
            >
              <a
                href="https://paulfoh.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Subscribe Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;
