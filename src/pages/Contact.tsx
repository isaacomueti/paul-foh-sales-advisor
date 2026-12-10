import { ArrowRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com",
    },
    {
      icon: MapPin,
      label: "London Office",
      value: "London, United Kingdom",
    },
    {
      icon: MapPin,
      label: "Lagos Office",
      value: "Lagos, Nigeria",
    },
  ];

  const quickLinks = [
    {
      title: "Book a Session",
      description: "Schedule a 1-hour sales strategy session",
      href: "https://calendar.app.google/mdvCzYSyT",
      cta: "Schedule Now",
    },
    {
      title: "Join Telegram Community",
      description: "Connect with thousands of sales professionals",
      href: "https://selar.com/salesfactorytelegram",
      cta: "Join Free",
    },
    {
      title: "Subscribe to Newsletter",
      description: "Get weekly sales insights from The FOH Letters",
      href: "https://paulfoh.substack.com/",
      cta: "Subscribe",
    },
  ];

  const socialLinks = [
    { name: "Instagram", handle: "@paulfoh", href: "https://www.instagram.com/paulfoh/" },
    { name: "LinkedIn", handle: "paul-foh", href: "https://uk.linkedin.com/in/paul-foh-60a09720" },
    { name: "Twitter", handle: "@paulfoh", href: "https://twitter.com/paulfoh" },
    { name: "Facebook", handle: "paulfohinspires", href: "https://www.facebook.com/paulfohinspires/" },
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
              <span className="text-muted-foreground">Get in Touch</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gradient-gold">Contact</span> Paul
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Have a question or want to work together? I'd love to hear from you. 
              Reach out and let's start a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Quick Actions */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
            {/* Contact Information */}
            <div>
              <SectionHeading
                eyebrow="Contact Info"
                title="Reach Out Directly"
                centered={false}
              />
              <div className="space-y-6 mb-12">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-foreground font-medium hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                  Follow Paul
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-foreground">{social.name}</p>
                        <p className="text-muted-foreground text-sm">{social.handle}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <SectionHeading
                eyebrow="Quick Actions"
                title="Get Started Today"
                centered={false}
              />
              <div className="space-y-6">
                {quickLinks.map((link, index) => (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
                  >
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                      {link.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{link.description}</p>
                    <Button
                      asChild
                      className="bg-gradient-gold text-primary-foreground hover:opacity-90"
                    >
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Partnerships */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
            Brand Partnerships & Inquiries
          </h3>
          <p className="text-muted-foreground mb-6">
            For speaking engagements, partnerships, and business inquiries
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <a href="mailto:hello@example.com?subject=Partnership Inquiry">
              <Send className="mr-2 h-5 w-5" />
              hello@example.com
            </a>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Ready to Start?"
            title="Let's Transform Your Sales Together"
          />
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
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
