import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingForm } from "@/components/BookingForm";
import { Calendar, CheckCircle, Clock, Video } from "lucide-react";

const benefits = [
  {
    icon: Video,
    title: "Virtual or In-Person",
    description: "Choose your preferred meeting format"
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Select a time that works for you"
  },
  {
    icon: CheckCircle,
    title: "Confirmation Within 48hrs",
    description: "We'll confirm your session via email"
  },
];

export default function Book() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Calendar className="w-4 h-4" />
                Book Your Session
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Let's Transform Your Sales Together
              </h1>
              <p className="text-lg text-muted-foreground">
                Schedule a session with Paul Foh and take the first step toward 
                unlocking your sales potential. Whether you need strategy, training, 
                or ongoing coaching, we're here to help.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-8 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2 text-center">
                Request Your Session
              </h2>
              <p className="text-muted-foreground text-center mb-8">
                Fill out the form below and we'll get back to you within 24-48 hours
              </p>
              
              <BookingForm />
            </div>
          </div>
        </section>

        {/* Alternative Contact */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Prefer to Reach Out Directly?
            </h3>
            <p className="text-muted-foreground mb-4">
              Email us at{" "}
              <a 
                href="mailto:hello@example.com" 
                className="text-primary hover:underline font-medium"
              >
                hello@example.com
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              Or connect on{" "}
              <a 
                href="https://linkedin.com/in/paulfoh" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
