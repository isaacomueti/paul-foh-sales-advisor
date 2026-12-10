import { ArrowRight, Award, BookOpen, Mic, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import paulProfile from "@/assets/paul-profile.jpg";
import paulTraining from "@/assets/paul-training.jpeg";

const About = () => {
  const achievements = [
    {
      icon: Award,
      title: "Forbes Coaches Council",
      description: "Recognized member contributing expertise to Forbes",
    },
    {
      icon: BookOpen,
      title: "2 Published Books",
      description: "Bestselling guides on sales mastery and business growth",
    },
    {
      icon: Mic,
      title: "116+ Podcast Episodes",
      description: "Weekly insights on The Paul Foh Podcast",
    },
    {
      icon: Users,
      title: "12,000+ Subscribers",
      description: "The FOH Letters newsletter community",
    },
  ];

  const companies = [
    "VPay Bank",
    "GTBank",
    "FirstBank",
    "Real Estate Companies",
    "Fintech Companies",
    "Forex Companies",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-gradient-to-br from-background via-background to-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-secondary/80 rounded-full px-4 py-2 text-sm">
                <span className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-muted-foreground">About Paul Foh</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Africa's <span className="text-gradient-gold">#1 Sales Coach</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paul Foh is the CEO of Sales Factory Global, a prominent sales training 
                company with offices in London and Lagos. As a member of the Forbes 
                Coaches Council, he has authored two books on sales and contributed 
                extensively to sales and marketing through 276 articles in THE FOH LETTERS, 
                116 episodes of Paul Foh Podcast and two articles in Forbes.com.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl" />
              <img
                src={paulProfile}
                alt="Paul Foh - Professional Portrait"
                className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <img
                src={paulTraining}
                alt="Paul Foh training professionals"
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <SectionHeading
                eyebrow="My Story"
                title="From Sales Expert to Transformation Leader"
                centered={false}
              />
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paul Foh is the curator of the subscription-based WhatsApp learning channel 
                'Sales Factory Community' which he started in 2020 where he educates 
                entrepreneurs, sales representatives and professionals on sales, marketing 
                and consumer behavior.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paul has successfully led sales transformations and provided coaching 
                services to major real estate companies, banks, and Fintech banks in 
                Nigeria and the UK. He has served as the resident sales coach for VPAY BANK, 
                a fintech bank, sales advisor for two FOREX companies and 2 real estate companies. 
                His experience covers selling B2B, B2C and DTC.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paul's unique expertise lies not only in research knowledge but also in his 
                hands-on approach to sales, emphasizing <span className="text-primary font-semibold">
                marketing, spirituality, and mental toughness</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Achievements"
            title="Credentials & Accomplishments"
            description="A track record of excellence in sales coaching and business development."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Companies I've Worked With"
            description="Providing sales transformation and coaching to leading organizations."
          />
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {companies.map((company, index) => (
              <span
                key={index}
                className="bg-secondary border border-border rounded-full px-6 py-3 text-foreground font-medium"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Stay Connected"
            title="Join The FOH Letters"
            description="Get weekly sales, persuasion, and personal development strategies delivered to your inbox."
          />
          <Button
            asChild
            size="lg"
            className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow"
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
      </section>

      <Footer />
    </div>
  );
};

export default About;
