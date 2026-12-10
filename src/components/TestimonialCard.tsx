import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  result?: string;
}

const TestimonialCard = ({ quote, author, role, result }: TestimonialCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-8 relative card-3d hover:border-primary/30 transition-all duration-300">
      <Quote className="absolute top-6 left-6 h-8 w-8 text-primary/30" />
      <div className="pt-8">
        <p className="text-foreground/90 text-lg leading-relaxed italic mb-6">
          "{quote}"
        </p>
        {result && (
          <p className="text-primary font-semibold mb-4">{result}</p>
        )}
        <div className="border-t border-border pt-4">
          <p className="font-semibold text-foreground">{author}</p>
          {role && <p className="text-muted-foreground text-sm">{role}</p>}
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
