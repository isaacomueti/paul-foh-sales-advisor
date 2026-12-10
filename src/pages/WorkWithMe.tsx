import { ArrowRight, CheckCircle, Clock, Target, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import TestimonialCard from "@/components/TestimonialCard";

const WorkWithMe = () => {
  const services = [
    {
      icon: Clock,
      title: "1 Hour Sales Strategy Session",
      description:
        "Revolutionize your sales strategy with our exclusive opportunity: personalized action plans, 10% sales conversion boost, attention-grabbing tactics, and content mastery using ChatGPT.",
      features: [
        "Personalized action plans",
        "10% sales conversion boost",
        "Attention-grabbing tactics",
        "Content mastery with ChatGPT",
      ],
      cta: "Book Now",
      link: "https://calendar.app.google/mdvCzYSyT",
      featured: true,
    },
    {
      icon: Users,
      title: "Corporate Sales Training",
      description:
        "Transform your sales team with customized on-site or virtual training programs designed for maximum impact.",
      features: [
        "Team workshops",
        "Sales process optimization",
        "Performance metrics",
        "Follow-up coaching",
      ],
      cta: "Inquire",
      link: "mailto:hello@example.com?subject=Corporate Training Inquiry",
    },
    {
      icon: Target,
      title: "One-on-One Coaching",
      description:
        "Personalized coaching packages for entrepreneurs and sales professionals who want hands-on guidance.",
      features: [
        "Weekly coaching calls",
        "Strategy development",
        "Accountability check-ins",
        "Resource access",
      ],
      cta: "Schedule Call",
      link: "https://calendar.app.google/mdvCzYSyT",
    },
    {
      icon: Zap,
      title: "Sales Advisory Retainer",
      description:
        "Ongoing advisory services for businesses looking for continuous sales optimization and strategic guidance.",
      features: [
        "Monthly strategy sessions",
        "On-demand support",
        "Sales team audits",
        "Growth planning",
      ],
      cta: "Learn More",
      link: "mailto:hello@example.com?subject=Advisory Retainer Inquiry",
    },
  ];

  const results = [
    "Led sales transformations at major banks and fintech companies",
    "Served as resident sales coach for VPay Bank",
    "Advised two FOREX companies on sales strategy",
    "Trained teams at GTBank, FirstBank, and more",
    "Expertise in B2B, B2C, and DTC sales",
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
              <span className="text-muted-foreground">Coaching & Consulting</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Work <span className="text-gradient-gold">With Me</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
              Ready to boost your sales? Work directly with Paul Foh to implement 
              proven strategies that deliver results.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow"
            >
              <a
                href="https://calendar.app.google/mdvCzYSyT"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Service */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 rounded-2xl p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center">
                    <Clock className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <div className="flex-grow">
                  <span className="text-primary text-sm uppercase tracking-widest font-medium">
                    Most Popular
                  </span>
                  <h2 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mt-2 mb-4">
                    1 Hour Sales Increase Strategy Session
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Revolutionize your sales strategy with our exclusive opportunity: personalized 
                    action plans, 10% sales conversion boost, attention-grabbing tactics, and 
                    content mastery using ChatGPT.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                    {services[0].features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-foreground">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
                  >
                    <a
                      href="https://calendar.app.google/mdvCzYSyT"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book Your Session
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title="How I Can Help You"
            description="Choose the service that best fits your needs and goals."
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.slice(1).map((service, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-foreground text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a href={service.link} target="_blank" rel="noopener noreferrer">
                    {service.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <SectionHeading
                eyebrow="Track Record"
                title="Proven Results"
                centered={false}
              />
              <p className="text-muted-foreground text-lg mb-8">
                Paul has successfully led sales transformations and provided coaching 
                services to major companies in Nigeria and the UK.
              </p>
              <ul className="space-y-4">
                {results.map((result, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
            <TestimonialCard
              quote="It was an amazing experience… you taught us how to market, how to sell. The strategies were practical and immediately applicable to our business."
              author="Training Workshop Attendee"
              role="Entrepreneur"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Get Started"
            title="Ready to Transform Your Sales?"
            description="Book a free consultation to discuss your goals and how we can work together."
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow"
            >
              <a
                href="https://calendar.app.google/mdvCzYSyT"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule a Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <a href="mailto:hello@example.com">
                Email: hello@example.com
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WorkWithMe;
