import { Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CalendarEmbedProps {
  showHeader?: boolean;
}

const CalendarEmbed = ({ showHeader = true }: CalendarEmbedProps) => {
  const calendarUrl = "https://calendar.app.google/mdvCzYSyT";
  
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
      {showHeader && (
        <div className="bg-gradient-gold p-6 text-primary-foreground">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6" />
            <h3 className="font-serif text-xl font-bold">Book a Session</h3>
          </div>
          <p className="mt-2 text-primary-foreground/90">
            Schedule your 1-hour Sales Increase Strategy Session
          </p>
        </div>
      )}
      
      <div className="p-6 space-y-6">
        <div className="bg-secondary/50 rounded-xl p-6 text-center">
          <Calendar className="h-16 w-16 mx-auto text-primary mb-4" />
          <h4 className="font-serif text-lg font-semibold text-foreground mb-2">
            1-Hour Strategy Call
          </h4>
          <p className="text-muted-foreground text-sm mb-4">
            Get personalized sales strategies tailored to your business
          </p>
          <ul className="text-left text-sm text-muted-foreground space-y-2 mb-6">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Personalized action plan
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Conversion optimization tips
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              ChatGPT content strategies
            </li>
          </ul>
        </div>

        <Button
          asChild
          className="w-full bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold hover-gold-glow transition-all"
          size="lg"
        >
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Your Call Now
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
};

export default CalendarEmbed;
