import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LogoCarousel from "@/components/LogoCarousel";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import SpotifyEmbed from "@/components/SpotifyEmbed";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeading from "@/components/SectionHeading";
import paulHeadshot from "@/assets/paul-headshot.jpg";
import paulSpeaking from "@/assets/paul-speaking.jpg";
import fohLetters from "@/assets/foh-letters.png";
const Index = () => {
  const testimonials = [{
    quote: "It was an amazing experience… you taught us how to market, how to sell. The strategies were practical and immediately applicable.",
    author: "Workshop Attendee",
    role: "Entrepreneur"
  }, {
    quote: "After implementing Paul's strategies, we saw our conversion rates increase significantly. His approach to sales is refreshingly practical.",
    author: "Corporate Client",
    role: "Sales Director"
  }];
  const featuredVideos = [{
    id: "vU4WS6KPlHs",
    title: "I Help business get leads and increase sales by over 30% in 90 days"
  }, {
    id: "QtE0iGwUGTk",
    title: "The Truth About Owning a Home Abroad: Paul Foh's Hard Lessons & Big Wins"
  }, {
    id: "ewp8SPiHB44",
    title: "Sales is spiritual"
  }];
  return <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/30" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-secondary/80 rounded-full px-4 py-2 text-sm">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-muted-foreground">Africa's #1 Sales Coach</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                Boost Your Sales.{" "}
                <span className="text-gradient-gold">Transform Your Business.</span>
              </h1>
              
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed">
                Paul Foh is the CEO of Sales Factory Global with offices in London and Lagos. 
                As a Forbes Coaches Council member, he has helped thousands of entrepreneurs 
                and businesses increase their sales.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow transition-all">
                  <a href="https://calendar.app.google/mdvCzYSyT" target="_blank" rel="noopener noreferrer">
                    Book a Call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <a href="#watch-paul">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Me Speak
                  </a>
                </Button>
              </div>
              
              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-primary">12K+</p>
                  <p className="text-muted-foreground text-sm">Newsletter Subscribers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">116+</p>
                  <p className="text-muted-foreground text-sm">Podcast Episodes</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">276+</p>
                  <p className="text-muted-foreground text-sm">Articles Published</p>
                </div>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl" />
              <img src={paulHeadshot} alt="Paul Foh - Africa's #1 Sales Coach" className="relative w-full max-w-lg mx-auto rounded-2xl shadow-2xl border border-border" />
            </div>
          </div>
        </div>
      </section>

      {/* Logo Carousel */}
      <LogoCarousel />

      {/* About Preview Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              
              <img src={paulSpeaking} alt="Paul Foh speaking at an event" className="relative w-full rounded-2xl shadow-xl" />
            </div>
            <div className="space-y-6">
              <SectionHeading eyebrow="About Paul Foh" title="Transforming Sales Across Africa & Beyond" centered={false} />
              <p className="text-muted-foreground text-lg leading-relaxed">
                Paul Foh is the curator of the subscription-based WhatsApp learning channel 
                'Sales Factory Community' which he started in 2020, educating entrepreneurs, 
                sales representatives, and professionals on sales, marketing, and consumer behavior.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                His unique expertise lies not only in research knowledge but also in his 
                hands-on approach to sales, emphasizing marketing, spirituality, and mental toughness.
              </p>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href="/about">
                  Read More About Me
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Book a Call Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-secondary/50 to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <SectionHeading eyebrow="Work With Paul" title="Ready to Transform Your Sales?" description="Schedule a 1-hour Sales Increase Strategy Session with Africa's #1 Sales Coach." centered={false} />
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">Get a personalized action plan tailored to your business</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">Increase conversion rates by 10% or more in 30 days</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">Master ChatGPT for irresistible content creation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="text-foreground">Learn proven strategies that have generated $2.5M+ for clients</span>
                </li>
              </ul>
              <Button asChild size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow transition-all">
                <a href="https://calendar.app.google/mdvCzYSyT" target="_blank" rel="noopener noreferrer">
                  Book Your Strategy Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl" />
              <img src={paulSpeaking} alt="Paul Foh speaking at an event" className="relative w-full rounded-2xl shadow-2xl border border-border" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading eyebrow="Success Stories" title="What People Are Saying" description="Real results from entrepreneurs and businesses who've worked with Paul." />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => <TestimonialCard key={index} {...testimonial} />)}
          </div>
        </div>
      </section>

      {/* Watch Paul Section */}
      <section id="watch-paul" className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading eyebrow="Watch & Learn" title="Watch Paul Speak" description="Get a taste of Paul's teaching style and insights from these featured videos." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVideos.map(video => <YouTubeEmbed key={video.id} videoId={video.id} title={video.title} />)}
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <SectionHeading eyebrow="The Paul Foh Podcast" title="Weekly Insights for Business Success" description="116+ episodes of actionable strategies for sales, marketing, and personal development." centered={false} />
              <p className="text-muted-foreground text-lg">
                A weekly podcast where we inspire, educate, and give you usable action 
                steps to be your best in life and business.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild className="bg-gradient-gold text-primary-foreground hover:opacity-90">
                  <a href="https://open.spotify.com/show/2MeWvCcxe5CySYr8c4Q5sF" target="_blank" rel="noopener noreferrer">
                    Listen on Spotify
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <a href="/podcast">
                    View All Episodes
                  </a>
                </Button>
              </div>
            </div>
            <SpotifyEmbed height={352} />
          </div>
        </div>
      </section>

      {/* Newsletter & Products Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Newsletter */}
            <div className="bg-card border border-border rounded-2xl p-8 lg:p-12">
              <div className="flex items-start gap-6">
                <img src={fohLetters} alt="The FOH Letters Newsletter" className="w-24 h-24 rounded-lg object-cover hidden sm:block" />
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    The FOH Letters
                  </h3>
                  <p className="text-muted-foreground">
                    Join 12,000+ subscribers for weekly sales, persuasion, and personal 
                    development strategies. Get my FREE list of favorite books on Sales, 
                    Spirituality, Marketing and Writing.
                  </p>
                  <Button asChild className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold">
                    <a href="https://paulfoh.substack.com/" target="_blank" rel="noopener noreferrer">
                      Subscribe Free
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Teaser */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12">
              <div className="space-y-4">
                <p className="text-primary text-sm uppercase tracking-widest font-medium">
                  Featured Bundle
                </p>
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  2 Books + 2 Webinars + 24 Book Summaries
                </h3>
                <p className="text-muted-foreground">
                  Get access to Paul's bestselling guides on sales success, exclusive 
                  webinar recordings, and 24 of his best business book breakdowns.
                </p>
                <Button asChild className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold">
                  <a href="https://selar.com/paulfohbookpromo" target="_blank" rel="noopener noreferrer">
                    Get the Bundle
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to <span className="text-gradient-gold">Transform Your Sales?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Let Paul help your company, personal brand, or organization increase sales in 30 days.
          </p>
          <Button asChild size="lg" className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow">
            <a href="https://calendar.app.google/mdvCzYSyT" target="_blank" rel="noopener noreferrer">
              Book Your Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>;
};
export default Index;