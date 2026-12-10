import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import SpotifyEmbed from "@/components/SpotifyEmbed";
import SectionHeading from "@/components/SectionHeading";

const Podcast = () => {
  const featuredEpisodes = [
    { id: "vU4WS6KPlHs", title: "I Help business get leads and increase sales by over 30% in 90 days" },
    { id: "IOLN8_AO1LM", title: "57 Lessons from Ryan Serhant on Building a business and Real Estate Empire" },
    { id: "l9R3iIXXzkE", title: "Warning: This book can make you successful, healthy and rich" },
    { id: "w8C4lwlU0Fg", title: "10 Quotes from Charlie Munger (If applied) that will change your business" },
  ];

  const platforms = [
    {
      name: "Spotify",
      url: "https://open.spotify.com/show/2MeWvCcxe5CySYr8c4Q5sF",
      color: "bg-green-600",
    },
    {
      name: "Apple Podcasts",
      url: "https://podcasts.apple.com/podcast/paul-foh-podcast",
      color: "bg-purple-600",
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@paulfoh",
      color: "bg-red-600",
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
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-muted-foreground">116+ Episodes</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              The <span className="text-gradient-gold">Paul Foh Podcast</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8">
              A weekly podcast where we inspire, educate, and give you usable action 
              steps to be your best in life and business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {platforms.map((platform) => (
                <Button
                  key={platform.name}
                  asChild
                  className={`${platform.color} text-white hover:opacity-90`}
                >
                  <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    Listen on {platform.name}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spotify Embed Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              eyebrow="Listen Now"
              title="Latest Episodes on Spotify"
            />
            <SpotifyEmbed height={500} className="shadow-xl" />
          </div>
        </div>
      </section>

      {/* Featured Episodes */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Featured Episodes"
            title="Popular Video Episodes"
            description="Watch some of our most impactful episodes on YouTube."
          />
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {featuredEpisodes.map((episode) => (
              <div key={episode.id} className="space-y-4">
                <YouTubeEmbed videoId={episode.id} title={episode.title} />
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {episode.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-24 bg-gradient-to-br from-primary/20 via-background to-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Never Miss an Episode"
            title="Subscribe to The Paul Foh Podcast"
            description="Get notified when new episodes drop. Available on all major platforms."
          />
          <Button
            asChild
            size="lg"
            className="bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow"
          >
            <a
              href="https://open.spotify.com/show/2MeWvCcxe5CySYr8c4Q5sF"
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe on Spotify
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Podcast;
